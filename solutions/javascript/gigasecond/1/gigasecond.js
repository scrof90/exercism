//
// This is only a SKELETON file for the 'Gigasecond' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const gigasecond = (date) => {
  const GS_IN_MS = 10 ** (9 + 3);
  const presentMomentInMs = date.getTime();
  const momentAfterGsInMs = presentMomentInMs + GS_IN_MS;
  return new Date(momentAfterGsInMs);
};
