import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getLsnRustFsEnv } from "./lsnauth.js";

const createRustFsClient = () => {
  const { endpoint, bucket, region, accessKeyId, secretAccessKey } =
    getLsnRustFsEnv();

  const client = new S3Client({
    region,
    endpoint,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
  });

  return { client, bucket };
};

const resolveObjectKey = (meta, resolvedTarget = null) => {
  const rawItem = meta?.__platformCustom || meta || {};
  const rawKey =
    (typeof meta?.file_key === "string" && meta.file_key) ||
    (typeof rawItem?.file_key === "string" && rawItem.file_key) ||
    (typeof rawItem?.key === "string" && rawItem.key) ||
    null;

  if (rawKey) {
    return decodeURIComponent(rawKey.replace(/^\/+/, ""));
  }

  const itemId = rawItem?.id || meta?.id;
  const filename =
    rawItem?.filename ||
    rawItem?.title ||
    meta?.name ||
    (resolvedTarget
      ? decodeURIComponent(new URL(resolvedTarget).pathname.split("/").pop() || "")
      : "");

  if (itemId && filename) {
    return `item/${itemId}/${filename}`;
  }

  if (resolvedTarget) {
    const parsed = new URL(resolvedTarget);
    if (parsed.pathname.startsWith("/media/item/")) {
      return decodeURIComponent(parsed.pathname.replace(/^\/media\//, ""));
    }
    if (parsed.pathname.startsWith("/media/")) {
      return decodeURIComponent(parsed.pathname.replace(/^\/media\//, ""));
    }
  }

  return null;
};

export const downloadFromLocalRustFs = async (meta, resolvedTarget) => {
  const { client, bucket } = createRustFsClient();
  const key = resolveObjectKey(meta, resolvedTarget);

  if (!key) {
    throw new Error(
      `Unable to resolve RustFS object key for item ${meta?.id || "unknown"}`,
    );
  }

  const res = await client.send(
    new GetObjectCommand({ Bucket: bucket, Key: key }),
  );

  if (!res.Body) {
    return Buffer.alloc(0);
  }

  if (typeof res.Body.transformToByteArray === "function") {
    const bytes = await res.Body.transformToByteArray();
    return Buffer.from(bytes);
  }

  const chunks = [];
  for await (const chunk of res.Body) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
};

export const uploadToLocalRustFs = async (
  meta,
  buffer,
  mimeType = "application/octet-stream",
) => {
  const key = resolveObjectKey(meta);
  if (!key) {
    return null;
  }

  const { client, bucket } = createRustFsClient();
  const payload = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer || "");

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: payload,
      ContentType: mimeType,
    }),
  );

  return { bucket, key, size: payload.length };
};
