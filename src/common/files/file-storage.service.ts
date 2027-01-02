import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { mkdir, rm, writeFile } from 'fs/promises';
import { extension } from 'mime-types';
import path from 'path';
import {
  UPLOADS_DIR,
  UPLOADS_URL_PREFIX,
} from './constants/uploads.constants.js';

/** Stores files on the local disk and returns the URL path of each one. */
@Injectable()
export class FileStorageService {
  async saveMany(
    files: Express.Multer.File[],
    folder: string,
  ): Promise<string[]> {
    const directory = path.join(UPLOADS_DIR, folder);
    await mkdir(directory, { recursive: true });
    // never use the client's file name: it could overwrite files or escape the folder
    const uploads = files.map((file) => ({
      buffer: file.buffer,
      name: `${randomUUID()}.${extension(file.mimetype) || 'bin'}`,
    }));
    const urls = uploads.map(
      ({ name }) => `${UPLOADS_URL_PREFIX}/${folder}/${name}`,
    );
    try {
      await Promise.all(
        uploads.map(({ name, buffer }) =>
          writeFile(path.join(directory, name), buffer),
        ),
      );
    } catch (error) {
      await this.removeMany(urls);
      throw error;
    }
    return urls;
  }

  async removeMany(urls: string[]): Promise<void> {
    await Promise.all(
      urls.map((url) =>
        rm(path.join(UPLOADS_DIR, url.slice(UPLOADS_URL_PREFIX.length)), {
          force: true,
        }),
      ),
    );
  }
}
