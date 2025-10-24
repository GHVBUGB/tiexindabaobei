import OSS from 'ali-oss';

export class OssService {
  private readonly client: OSS | null;
  private readonly bucket: string | undefined;

  constructor() {
    const accessKeyId = process.env.OSS_ACCESS_KEY_ID;
    const accessKeySecret = process.env.OSS_ACCESS_KEY_SECRET;
    const endpoint = process.env.OSS_ENDPOINT;
    this.bucket = process.env.OSS_BUCKET;

    if (accessKeyId && accessKeySecret && endpoint && this.bucket) {
      this.client = new OSS({ accessKeyId, accessKeySecret, endpoint, bucket: this.bucket });
    } else {
      this.client = null;
    }
  }

  isConfigured(): boolean {
    return this.client !== null;
  }

  async putObject(key: string, content: Buffer | string): Promise<string> {
    if (!this.client) throw new Error('OSS is not configured');
    await this.client.put(key, content);
    return `oss://${this.bucket}/${key}`;
  }

  async getSignedUrl(key: string, expiresSeconds = 3600): Promise<string> {
    if (!this.client) throw new Error('OSS is not configured');
    return this.client.signatureUrl(key, { expires: expiresSeconds });
  }

  async deleteObject(key: string): Promise<void> {
    if (!this.client) throw new Error('OSS is not configured');
    await this.client.delete(key);
  }
}


