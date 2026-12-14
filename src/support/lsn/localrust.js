import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

export const downloadFromLocalRustFs = async (meta, resolvedTarget) => {
  const endpoint =
    process.env.AWS_S3_DOMAIN_REPLACE ||
    process.env.LSN_RUSTFS_ENDPOINT ||
    "http://localhost:9000";
  const bucket =
    process.env.AWS_STORAGE_BUCKET_NAME || "drive-media-storage";
  const region = process.env.AWS_S3_REGION_NAME || "eu-east-1";
  const accessKeyId =
    process.env.AWS_S3_ACCESS_KEY_ID ||
    process.env.RUSTFS_ACCESS_KEY ||
    "drive";
  const secretAccessKey =
    process.env.AWS_S3_SECRET_ACCESS_KEY ||
    process.env.RUSTFS_SECRET_KEY ||
    "password";

  // Prefer meta.file_key; fallback to stripping leading /media/ from pathname if needed
  const parsed = new URL(resolvedTarget);
  const keyFromMeta =
    typeof meta.file_key === "string" && meta.file_key.length > 0
      ? decodeURIComponent(meta.file_key.replace(/^\/+/, ""))
      : null;
  const keyFromPath = decodeURIComponent(
    parsed.pathname.replace(/^\/media\//, ""),
  );
  const key = keyFromMeta || keyFromPath;

  const client = new S3Client({
    region,
    endpoint,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
  });

  const res = await client.send(
    new GetObjectCommand({ Bucket: bucket, Key: key }),
  );

  if (!res.Body) {
    return Buffer.alloc(0);
  }

  // AWS SDK v3 Body in Node is a stream with transformToByteArray()
  if (typeof res.Body.transformToByteArray === "function") {
    const bytes = await res.Body.transformToByteArray();
    return Buffer.from(bytes);
  }

  const chunks = [];
  for await (const chunk of res.Body) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}