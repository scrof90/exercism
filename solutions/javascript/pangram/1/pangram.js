export const NUM_OF_ALPHABET_LETTERS = 26;

export const isPangram = (sentence) => {
  if (sentence.length < NUM_OF_ALPHABET_LETTERS) return false;
  const letters = sentence.toLowerCase().match(/[a-z]/g);
  const uniqueLetters = letters.reduce((obj, key) => {
    if (!obj[key]) obj[key] = null;
    return obj;
  }, {});
  const numOfUniqueLetters = Object.keys(uniqueLetters).length;
  return numOfUniqueLetters === NUM_OF_ALPHABET_LETTERS;
};
