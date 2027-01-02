import { Injectable } from '@nestjs/common';
import { UploadSingleFileUseCase } from './use-cases/upload-single-file.usecase.js';
import DeleteFileByUrlUseCase from './use-cases/delete-file-by-url.usecases.js';
import { UploadMultipleFileUseCase } from './use-cases/upload-multiple-file.usecase.js';

@Injectable()
export class FilesUploadsService {
  constructor(
    private readonly uploadSingleFileUseCase: UploadSingleFileUseCase,
    private readonly uploadMultipleFileUseCase: UploadMultipleFileUseCase,
    private readonly deleteFileByUrlUseCase: DeleteFileByUrlUseCase,
  ) {}
  //   uploadSingleFile(file: Express.Multer.File): Promise<string> {
  //     return this.uploadSingleFileUseCase.execute(file);
  //   }

  //   uploadMultipleFiles(files: Express.Multer.File[]): Promise<string[]> {
  //     return this.uploadMultipleFileUseCase.execute(files);
  //   }

  //   deleteFileByUrl(url: string): Promise<void> {
  //     return this.deleteFileByUrlUseCase.execute(url);
  //   }
}
