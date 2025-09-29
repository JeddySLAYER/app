import { Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';

@Injectable()
export class FilesService {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION,
      endpoint: process.env.AWS_S3_ENDPOINT,
      s3ForcePathStyle: true, // For MinIO compatibility
    });
  }

  async uploadFile(file: Express.Multer.File, folder: string = 'uploads') {
    const key = `${folder}/${Date.now()}-${file.originalname}`;

    const params = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: 'public-read',
    };

    const result = await this.s3.upload(params).promise();

    return {
      url: result.Location,
      key: result.Key,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  async deleteFile(key: string) {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    };

    await this.s3.deleteObject(params).promise();
    return { success: true };
  }

  async getSignedUrl(key: string, expiresIn: number = 3600) {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      Expires: expiresIn,
    };

    return this.s3.getSignedUrl('getObject', params);
  }
}

