export const hey = (message) => {
  const normalizedMessage = message.trim().toUpperCase();
  const isEmpty = !normalizedMessage;
  const isQuestion = normalizedMessage.endsWith('?');
  const isYell = normalizedMessage === message;
  const hasLetters = Boolean(normalizedMessage.match(/[A-Z]/i));
  if (isEmpty) {
    return 'Fine. Be that way!';
  } else if (isQuestion && isYell && hasLetters) {
    return "Calm down, I know what I'm doing!";
  } else if (isQuestion) {
    return 'Sure.';
  } else if (isYell && hasLetters) {
    return 'Whoa, chill out!';
  }
  return 'Whatever.';
};
