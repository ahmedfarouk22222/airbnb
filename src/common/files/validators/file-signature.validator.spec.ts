import { FileSignatureValidator } from './file-signature.validator.js';

describe('FileSignatureValidator', () => {
  const validator = new FileSignatureValidator();
  const pdf = Buffer.from('%PDF-1.4\n');

  it('accepts a file whose content matches its media type', () => {
    expect(
      validator.isValid({ buffer: pdf, mimetype: 'application/pdf' }),
    ).toBe(true);
  });

  it.each([
    ['mismatched', pdf],
    ['unrecognised', Buffer.from('hello world')],
    ['empty', Buffer.alloc(0)],
  ])('rejects %s content', (_, buffer) => {
    expect(validator.isValid({ buffer, mimetype: 'image/png' })).toBe(false);
  });
});
