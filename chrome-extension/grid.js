// Twelve columns, because the longest numbers ("twenty-three") are twelve
// characters. Five rows of twelve make sixty cells: one for every second.
export const COLUMNS = 12;
export const ROWS = 5;
export const CELLS = COLUMNS * ROWS;

const HOUR_ROW = 1;
const MINUTE_ROW = 3;

/** Places the words on the grid. Cells without a letter are "" and show a dot. */
export function layOut({ hour, minute }) {
  const cells = Array(CELLS).fill("");
  const place = (words, row) =>
    [...words].forEach((char, i) => {
      if (/[a-z]/.test(char)) cells[row * COLUMNS + i] = char.toUpperCase();
    });
  place(hour, HOUR_ROW);
  place(minute, MINUTE_ROW);
  return cells;
}
