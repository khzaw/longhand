import { test } from "node:test";
import assert from "node:assert/strict";
import { timeInWords } from "../chrome-extension/words.js";
import { COLUMNS, CELLS, layOut } from "../chrome-extension/grid.js";

const picture = (cells) => {
  const text = cells.map((c) => c || ".").join("");
  return text.match(new RegExp(`.{${COLUMNS}}`, "g"));
};

test("words sit on the second and fourth rows", () => {
  assert.deepEqual(picture(layOut(timeInWords(23, 28))), [
    "............",
    "TWENTY.THREE",
    "............",
    "TWENTY.EIGHT",
    "............",
  ]);
  assert.deepEqual(picture(layOut(timeInWords(13, 5))), [
    "............",
    "THIRTEEN....",
    "............",
    "OH.FIVE.....",
    "............",
  ]);
});

test("one cell per second, and every time of day fits its row", () => {
  assert.equal(CELLS, 60);
  for (const hour24 of [true, false]) {
    for (let t = 0; t < 1440; t++) {
      const words = timeInWords(Math.floor(t / 60), t % 60, { hour24 });
      assert.ok(words.hour.length <= COLUMNS && words.minute.length <= COLUMNS);
      assert.equal(layOut(words).length, CELLS);
    }
  }
});
