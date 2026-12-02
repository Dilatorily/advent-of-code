import crypto from 'node:crypto';

export const solution = (lines: string[]) => {
  const key = lines[0];

  let index = 1;
  while (index < Number.MAX_SAFE_INTEGER) {
    if (crypto.hash('md5', `${key}${index}`).startsWith('00000')) {
      break;
    }

    index += 1;
  }

  return index;
};
