import { fillArray } from '#dilatorily/advent-of-code/utility/fill-array';

const isValidBarcode = (barcodes: string[], sequence: number) => {
  const instructions = fillArray(sequence);
  for (const [index, barcode] of barcodes.entries()) {
    if (barcode !== '?') {
      if (!instructions[index % sequence]) {
        instructions[index % sequence] = barcode;
      } else if (instructions[index % sequence] !== barcode) {
        return false;
      }
    }
  }
  return true;
};

export const solution = (lines: string[]) => {
  let solution = 0;

  lines.forEach((line) => {
    const barcodes = line.split('');
    for (let sequence = 1; sequence <= barcodes.length; sequence += 1) {
      if (isValidBarcode(barcodes, sequence)) {
        solution += sequence;
        break;
      }
    }
  });

  return solution;
};
