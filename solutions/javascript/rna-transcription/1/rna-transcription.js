//
// This is only a SKELETON file for the 'RNA Transcription' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const toRna = (dnaStrand) =>
  dnaStrand
    .split('')
    .map((nucleotide) => RNA_COMPLEMENTS[nucleotide])
    .join('');

export const RNA_COMPLEMENTS = {
  G: 'C',
  C: 'G',
  T: 'A',
  A: 'U',
};
