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
  typedCharacters,
  wordProgress,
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

// How strongly a line can be seen at a local frame, 0 to 1: its opacity, if
// it is inside its window and has a word or a character to show.
const strength = (line, frame) => {
  const state = lineState(line, frame);
  if (!state || !seen(line, frame)) return 0;
  const words = line.text
    .split(" ")
    .map((_, i) => wordProgress(line, i, frame));
  const typed = typedCharacters(line, frame) > 0 ? 1 : 0;
  return state.opacity * Math.max(...words) * typed;
};
// "Something to see": a tenth of full strength. On ink that is 23 of 255
// levels between the background and the white, plain on a still frame.
const VISIBLE = 0.1;
// The biggest step a fade may take: an even fade over the shortest exit, 8
// frames (plan 8.2). A smaller last step would need a bigger one before it.
const STEP = 1 / 8;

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

test("the words promise only what the product does", () => {
  // Plan 6, claim C9: the hook says "lead", the product's word for an issue
  // it has found. The product cannot know whether an issue is paid, and the
  // repository has no licence file.
  const hook = LINES.find((l) => l.beat === 1 && l.role === "headline");
  assert.equal(hook.text, "Your next lead is already on GitHub.");
  assert.deepEqual(hook.rows, ["Your next lead", "is already on GitHub."]);
  for (const line of LINES) {
    assert.doesNotMatch(
      line.text,
      /\b(gigs?|paid|free|open[- ]source)\b/i,
      name(line, "any frame"),
    );
    // Plan 5: seven words or fewer in a line.
    assert.ok(line.text.split(" ").length <= 7, line.text);
  }
  // Plan 6, claim C10: the first caption of beat 6 says where the leads are.
  // "Pipeline" reads as CI/CD to a developer; the film does not use the word.
  const [first] = LINES.filter((l) => l.beat === 6 && l.role === "caption");
  assert.equal(first.text, "Every lead in one dashboard.");
  for (const line of LINES) {
    assert.doesNotMatch(line.text, /\bpipelines?\b/i, name(line, "any frame"));
  }
  // Plan 6, claim C21: the last headline says where the product runs. It is
  // the film's last statement, so it is a fact and not the tagline.
  const headlines = LINES.filter((l) => l.role === "headline");
  assert.equal(headlines.at(-1).beat, 7);
  assert.equal(headlines.at(-1).text, "It runs on your own machine.");
  // Plan 6, claim C7: the tagline is the brand's line. It is shown twice,
  // each time with the wordmark, and no other line repeats its words.
  const tagline = "Keep your opportunity radar on.";
  const showings = LINES.filter((l) => l.text === tagline);
  assert.deepEqual(
    showings.map((l) => [l.beat, l.role]),
    [
      [3, "tagline"],
      [7, "tagline"],
    ],
  );
  for (const line of showings) {
    const mark = LINES.find(
      (l) => l.beat === line.beat && l.role === "wordmark",
    );
    assert.equal(mark.text, "LeadSense");
    assert.ok(line.enter >= mark.enter, name(line, line.enter));
    assert.equal(line.until, mark.until, name(line, line.until));
  }
  for (const line of LINES.filter((l) => l.role !== "tagline")) {
    assert.doesNotMatch(line.text, /radar/i, name(line, "any frame"));
  }
});

test("the end card: three things that stay, and an address with time", () => {
  const card = LINES.filter((l) => l.beat === 7 && l.role !== "headline");
  assert.deepEqual(
    card.map((l) => l.role),
    ["wordmark", "tagline", "address"],
  );
  // A clean last frame: nothing on the card leaves before the film ends.
  for (const line of card) {
    assert.equal(line.until, BEATS[6].length, line.text);
    assert.equal(line.gone, BEATS[6].length, line.text);
  }
  // The card arrives on the frame the headline is gone, not before.
  const headline = LINES.find((l) => l.beat === 7 && l.role === "headline");
  assert.equal(Math.min(...card.map((l) => l.enter)), headline.gone);
  // Plan 9, beat 7: the address is typed one character a frame, after the
  // lock-up has settled, and then stands for 80 frames or more. It is the
  // one thing to act on; the reading rule alone would give it 62.
  const [mark, , address] = card;
  assert.equal(address.entrance, "type");
  assert.equal(address.readable - address.enter, address.text.length);
  assert.ok(address.enter > mark.readable, "typed before the lock-up rests");
  assert.ok(
    address.until - address.readable >= 80,
    `the address stands ${address.until - address.readable} frames, 80 wanted`,
  );
});

test("rows spell the line, and a headline has two rows at most", () => {
  for (const line of LINES) {
    assert.equal(line.rows.join(" "), line.text);
    if (line.role === "headline") assert.ok(line.rows.length <= 2, line.text);
    // A caption swap is a window one row high (plan 8.4).
    if (line.role === "caption") assert.equal(line.rows.length, 1, line.text);
  }
  // The headline of beat 7 breaks before its preposition (plan 5), is set at
  // headline size like the other two and hangs from 540.
  const last = LINES.find((l) => l.beat === 7 && l.role === "headline");
  assert.deepEqual(last.rows, ["It runs", "on your own machine."]);
  assert.equal(last.size, undefined);
  const { top, height } = lineBox(last);
  assert.equal(height, 2 * 150 * 1.05);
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

test("a line can be seen on its first frame and is whole on `readable`", () => {
  for (const line of LINES) {
    assert.equal(strength(line, line.enter - 1), 0, name(line, "before"));
    assert.equal(strength(line, line.readable), 1, name(line, line.readable));
    assert.equal(typedCharacters(line, line.readable), line.text.length);
    if (line.entrance === "type") {
      // The last character arrives on `readable`, not before.
      assert.equal(
        typedCharacters(line, line.readable - 1),
        line.text.length - 1,
      );
    }
    line.text.split(" ").forEach((_, i) => {
      assert.equal(wordProgress(line, i, line.readable), 1, name(line, i));
    });
    // Plan 8.5, the one exception: a line that arrives in a swap is out of
    // sight on its `enter`, the other line's last frame at rest.
    if (line.entrance === "push") {
      assert.equal(strength(line, line.enter), 0, name(line, line.enter));
      continue;
    }
    const first = strength(line, line.enter);
    assert.ok(
      first > VISIBLE,
      `${name(line, line.enter)}: strength ${first.toFixed(3)} on its first frame`,
    );
  }
});

test("a line that leaves fades in even steps, with no pop at the end", () => {
  const leaving = LINES.filter((l) => l.gone > l.until && l.exit !== "push");
  // Three headlines, three captions and the label leave by themselves.
  assert.equal(leaving.length, 7);
  for (const line of leaving) {
    assert.equal(strength(line, line.until), 1, name(line, line.until));
    for (let frame = line.until; frame < line.gone; frame++) {
      const step = strength(line, frame) - strength(line, frame + 1);
      assert.ok(
        step > 0 && step <= STEP + 1e-9,
        `${name(line, frame)}: loses ${step.toFixed(3)} to the next frame, more than ${STEP}`,
      );
    }
    // The last frame drawn holds one step at most; then there is nothing.
    const last = strength(line, line.gone - 1);
    assert.ok(last > 0 && last <= STEP + 1e-9, name(line, line.gone - 1));
    assert.equal(lineState(line, line.gone), null, name(line, line.gone));
  }
});

test("beat 7 has no frame without words", () => {
  const lines = LINES.filter((line) => line.beat === 7);
  const from = Math.min(...lines.map((line) => line.enter));
  const to = Math.max(...lines.map((line) => line.gone));
  assert.equal(to, BEATS[6].length);
  for (let frame = from; frame < to; frame++) {
    assert.ok(
      lines.some((line) => strength(line, frame) > VISIBLE),
      `beat 7, frame ${frame}: nothing above ${VISIBLE} to see`,
    );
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
    ["Every lead in one dashboard.", "Best matches first.", 14],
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
