import { Injectable } from '@nestjs/common';
import { S3FileStorageService } from '../storage/s3/s3-file-storage.service.js';

@Injectable()
export default class DeleteFileByUrlUseCase {
  constructor(private readonly s3FileStorageService: S3FileStorageService) {}
  execute(url: string | string[]) {
    return this.s3FileStorageService.deleteFiles(url);
  }
}
