import { Injectable } from '@nestjs/common';
import { UploadSingleFileUseCase } from './use-cases/upload-single-file.usecase.js';
import DeleteFileByUrlUseCase from './use-cases/delete-file-by-url.usecases.js';
import { UploadMultipleFileUseCase } from './use-cases/upload-multiple-file.usecase.js';
import { MulterFile } from './types/multer-file.type.js';

@Injectable()
export class FilesUploadsService {
  constructor(
    private readonly uploadSingleFileUseCase: UploadSingleFileUseCase,
    private readonly uploadMultipleFileUseCase: UploadMultipleFileUseCase,
    private readonly deleteFileByUrlUseCase: DeleteFileByUrlUseCase,
  ) {}
  async uploadSingleFile(file: Express.Multer.File): Promise<string> {
    return this.uploadSingleFileUseCase.execute(file);
  }

  async uploadMultipleFiles(files: MulterFile[]): Promise<string[]> {
    return this.uploadMultipleFileUseCase.execute(files);
  }

  //   deleteFileByUrl(url: string): Promise<void> {
  //     return this.deleteFileByUrlUseCase.execute(url);
  //   }
}
