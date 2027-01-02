import { FileValidator } from '@nestjs/common/pipes/file/file-validator.interface';
import { filetypeinfo } from 'magic-bytes.js';

export class FileSignatureValidator extends FileValidator {
  constructor() {
    super({});
  }
  buildErrorMessage(): string {
    return 'validation failed (file type does not match file signature)';
  }

  isValid(file: any): boolean {
    // validate file signature
    const filesSignatures = filetypeinfo(file.buffer).map((file) => file.mime);

    if (!filesSignatures.length) return false;

    const isMatch = filesSignatures.includes(file.mimetype);
    if (!isMatch) return false;

    return true;
  }
}
