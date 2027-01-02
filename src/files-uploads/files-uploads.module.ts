import { Module } from '@nestjs/common';
import { FilesUploadsService } from './files-uploads.service.js';
import DeleteFileByUrlUseCase from './use-cases/delete-file-by-url.usecases.js';
import { UploadMultipleFileUseCase } from './use-cases/upload-multiple-file.usecase.js';
import { UploadSingleFileUseCase } from './use-cases/upload-single-file.usecase.js';
import { S3FileStorageService } from './storage/s3/s3-file-storage.service.js';

@Module({
  providers: [
    FilesUploadsService,
    UploadSingleFileUseCase,
    UploadMultipleFileUseCase,
    DeleteFileByUrlUseCase,
    S3FileStorageService,
  ],
  exports: [FilesUploadsService],
})
export class FilesUploadsModule {}
