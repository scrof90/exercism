//
// This is only a SKELETON file for the 'RNA Transcription' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const rnaMap = {
  G: 'C',
  C: 'G',
  T: 'A',
  A: 'U',
};

export const toRna = (dnaStrand) =>
  dnaStrand
    .split('')
    .map((nucleotide) => rnaMap[nucleotide])
    .join('');
