import { ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";
import { getLsnRustFsEnv } from "../src/support/lsn/lsnauth.js";

const { endpoint, bucket, region, accessKeyId, secretAccessKey } =
  getLsnRustFsEnv();

const client = new S3Client({
  region,
  endpoint,
  forcePathStyle: true,
  credentials: { accessKeyId, secretAccessKey },
});

const out = await client.send(
  new ListObjectsV2Command({ Bucket: bucket, MaxKeys: 50 }),
);

console.log(
  (out.Contents || []).map((obj) => ({
    key: obj.Key,
    size: obj.Size,
    lastModified: obj.LastModified,
  })),
);