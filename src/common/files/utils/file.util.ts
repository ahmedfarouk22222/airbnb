import { FileType } from '../types/file.types.js';
import { lookup } from 'mime-types';

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const createFileTypeRegex = (fileTypes: FileType[]): RegExp => {
  const mediaTypes = fileTypes.map((type) => {
    const mediaType = lookup(type);
    // an unresolved type must fail loudly: an empty regex would match any file
    if (!mediaType) throw new Error(`Unknown file type: "${type}"`);
    return escapeRegex(mediaType);
  });

  if (!mediaTypes.length) throw new Error('At least one file type is required');

  return new RegExp(`^(${mediaTypes.join('|')})$`);
};
