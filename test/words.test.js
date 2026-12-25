import { test } from "node:test";
import assert from "node:assert/strict";
import { timeInWords } from "../chrome-extension/words.js";

const say = (h, m, hour24 = true) => {
  const { hour, minute } = timeInWords(h, m, { hour24 });
  return `${hour} ${minute}`.trim();
};

test("24-hour", () => {
  assert.equal(say(13, 0), "thirteen");
  assert.equal(say(13, 42), "thirteen forty-two");
  assert.equal(say(9, 5), "nine oh five");
  assert.equal(say(20, 20), "twenty twenty");
  assert.equal(say(23, 59), "twenty-three fifty-nine");
  assert.equal(say(0, 0), "midnight");
  assert.equal(say(0, 7), "midnight oh seven");
});

test("12-hour", () => {
  assert.equal(say(13, 0, false), "one");
  assert.equal(say(12, 30, false), "twelve thirty");
  assert.equal(say(0, 30, false), "twelve thirty");
  assert.equal(say(23, 59, false), "eleven fifty-nine");
});

test("every minute of the day is a distinct 24-hour reading", () => {
  const seen = new Set();
  for (let t = 0; t < 1440; t++) seen.add(say(Math.floor(t / 60), t % 60));
  assert.equal(seen.size, 1440);
  for (const text of seen) assert.match(text, /^[a-z]+(-[a-z]+)?( [a-z]+([ -][a-z]+)?)?$/);
});
