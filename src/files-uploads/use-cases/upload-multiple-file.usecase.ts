import { Injectable } from '@nestjs/common';
import { MulterFile } from '../types/multer-file.type.js';
import { UploadSingleFileUseCase } from './upload-single-file.usecase.js';

@Injectable()
export class UploadMultipleFileUseCase {
  constructor(
    private readonly uploadSingleFileUseCase: UploadSingleFileUseCase,
  ) {}
  async execute(files: MulterFile[]): Promise<string[]> {
    const uploadPromises = files.map((file) =>
      this.uploadSingleFileUseCase.execute(file),
    );
    return Promise.all(uploadPromises);
  }
}
