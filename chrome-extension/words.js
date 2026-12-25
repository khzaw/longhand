const ONES = [
  "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty"];

function spell(n) {
  if (n < 20) return ONES[n];
  const one = ONES[n % 10];
  return one ? `${TENS[Math.floor(n / 10)]}-${one}` : TENS[n / 10];
}

/** 13:42 -> { hour: "thirteen", minute: "forty-two" }. On the hour, minute is "". */
export function timeInWords(hours, minutes, { hour24 = true } = {}) {
  let hour;
  if (hour24) hour = hours === 0 ? "midnight" : spell(hours);
  else hour = spell(hours % 12 || 12);

  let minute = "";
  if (minutes > 0) minute = minutes < 10 ? `oh ${spell(minutes)}` : spell(minutes);

  return { hour, minute };
}
