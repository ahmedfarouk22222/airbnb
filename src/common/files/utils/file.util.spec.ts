import { FileType } from '../types/file.types.js';
import { createFileTypeRegex } from './file.util.js';

describe('createFileTypeRegex', () => {
  it('matches only the requested media types', () => {
    const regex = createFileTypeRegex(['png', 'pdf']);

    expect(regex.test('image/png')).toBe(true);
    expect(regex.test('application/pdf')).toBe(true);
    expect(regex.test('image/jpeg')).toBe(false);
    expect(regex.test('image/pngx')).toBe(false);
  });

  it('throws instead of matching everything for unknown or missing types', () => {
    expect(() => createFileTypeRegex(['sss' as FileType])).toThrow(
      'Unknown file type: "sss"',
    );
    expect(() => createFileTypeRegex([])).toThrow();
  });
});
