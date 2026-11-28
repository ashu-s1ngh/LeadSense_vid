// Tests of the timing file (plan 22, "Tests"). No render, no network.
// Run with: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BEATS,
  LINES,
  TOTAL_FRAMES,
  beatStart,
  lineBox,
  lineState,
  pushedOutBy,
  pushesOut,
} from "../src/timeline.ts";

const find = (text) => LINES.find((line) => line.text === text);
const name = (line, frame) => `beat ${line.beat} "${line.text}" at ${frame}`;

// The rows of the frame a line can be seen in at a local frame, or null.
const seen = (line, frame) => {
  const state = lineState(line, frame);
  if (!state || state.opacity === 0) return null;
  const box = lineBox(line);
  let top = box.top + state.y;
  let bottom = top + box.height;
  if (state.window) {
    top = Math.max(top, state.window.top);
    bottom = Math.min(bottom, state.window.top + state.window.height);
  }
  return bottom > top ? { top, bottom } : null;
};

test("seven beats of 15-frame steps add up to 45 seconds", () => {
  assert.equal(BEATS.length, 7);
  assert.equal(TOTAL_FRAMES, 1350);
  assert.equal(beatStart(1), 0);
  assert.equal(beatStart(7) + BEATS[6].length, TOTAL_FRAMES);
  for (const beat of BEATS) assert.equal(beat.length % 15, 0, beat.name);
});

test("every line enters, is readable, leaves and is gone in that order", () => {
  for (const line of LINES) {
    const frames = [0, line.enter, line.readable, line.until, line.gone];
    assert.deepEqual(
      frames,
      [...frames].sort((a, b) => a - b),
      name(line, 0),
    );
    assert.ok(line.enter < line.readable, name(line, line.enter));
    assert.ok(line.gone <= BEATS[line.beat - 1].length, name(line, line.gone));
  }
});

test("every text a viewer has to read is held for its reading time", () => {
  // Twelve script lines, the label on the gauge, the lock-up of the end card.
  assert.equal(LINES.length, 15);
  assert.ok(LINES.some((line) => line.text === "Comfort score 4 / 5"));
  for (const line of LINES) {
    const needed = Math.max(45, 2 * line.text.length);
    assert.ok(
      line.until - line.readable >= needed,
      `${name(line, line.readable)}: held ${line.until - line.readable}, needs ${needed}`,
    );
  }
});

test("rows spell the line, and a headline has two rows at most", () => {
  for (const line of LINES) {
    assert.equal(line.rows.join(" "), line.text);
    if (line.role === "headline") assert.ok(line.rows.length <= 2, line.text);
  }
  // The one-row headline of beat 7 is set smaller and still hangs from 540.
  const last = LINES.find((l) => l.beat === 7 && l.role === "headline");
  assert.equal(last.rows.length, 1);
  const { top, height } = lineBox(last);
  assert.equal(height, 104 * 1.05);
  assert.equal(top + height / 2, 540);
});

test("a line is on screen from its entrance until it is gone", () => {
  for (const line of LINES) {
    assert.equal(lineState(line, line.enter - 1), null, name(line, "before"));
    assert.ok(lineState(line, line.enter), name(line, line.enter));
    const last = BEATS[line.beat - 1].length - 1;
    // A line with no exit of its own stays until the cut takes it away.
    const cut = line.gone === line.until;
    assert.equal(lineState(line, line.gone) === null, !cut, name(line, "gone"));
    assert.equal(lineState(line, last) !== null, cut || line.gone > last);
  }
});

test("no two lines are ever seen in the same place", () => {
  let together = 0;
  BEATS.forEach((beat, index) => {
    const lines = LINES.filter((line) => line.beat === index + 1);
    for (let frame = 0; frame < beat.length; frame++) {
      const boxes = lines
        .map((line) => ({ line, box: seen(line, frame) }))
        .filter(({ box }) => box);
      boxes.forEach((a, i) => {
        for (const b of boxes.slice(i + 1)) {
          together++;
          const gap =
            Math.max(a.box.top, b.box.top) -
            Math.min(a.box.bottom, b.box.bottom);
          assert.ok(
            gap >= 0,
            `${name(a.line, frame)} lies over "${b.line.text}" by ${-gap} px`,
          );
        }
      });
    }
  });
  // Guards the test itself: lines do share the screen (beats 3 and 7, swaps).
  assert.ok(together > 0);
});

test("the three swaps are one push each", () => {
  const swaps = [
    ["It's buried.", "Finding it is unpaid work.", 22],
    ["Checks GitHub every hour.", "Skips what you've already seen.", 14],
    ["One focused pipeline.", "Best matches first.", 14],
  ];
  for (const [oldText, newText, frames] of swaps) {
    const leaving = find(oldText);
    const arriving = find(newText);
    assert.equal(pushedOutBy(leaving), arriving, oldText);
    assert.equal(pushesOut(arriving), leaving, newText);
    assert.equal(arriving.enter, leaving.until, newText);
    assert.equal(arriving.readable, leaving.gone, newText);
    assert.equal(arriving.readable - arriving.enter, frames, newText);

    // First frame: the old line rests, the new one is still out of sight.
    assert.equal(lineState(leaving, leaving.until).y, 0, oldText);
    assert.equal(seen(arriving, arriving.enter), null, newText);
    // Halfway both ride the same move through the same window.
    const middle = arriving.enter + frames / 2;
    const [out, into] = [leaving, arriving].map((l) => lineState(l, middle));
    assert.deepEqual(out.window, into.window, newText);
    assert.equal(into.y - out.y, out.window.height, newText);
    assert.equal(out.opacity, 1);
    assert.equal(into.opacity, 1);
    // Last frame: the old line is gone, the new one rests outside any window.
    assert.equal(lineState(leaving, leaving.gone), null, oldText);
    assert.deepEqual(
      { ...lineState(arriving, arriving.readable) },
      { x: 0, y: 0, opacity: 1, window: null },
      newText,
    );
  }
  // No line is marked as part of a swap without its other half.
  const pushes = LINES.filter(
    (l) => l.exit === "push" || l.entrance === "push",
  );
  assert.equal(pushes.length, 2 * swaps.length);
});
