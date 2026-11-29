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

// The words the film must not use (plan 22, "Tests"; todo V1.20 and V1.21).
// They make one of two claims the register cannot back (plan 6). Claim A: a
// lead is paid work; the product cannot know that (claim C9). Claim B: the
// product costs nothing or comes under an open licence; the repository has
// no licence file. Change the plan first, then these lists.
//
// Whole words, in any case, in the order of the plan's table. A word ends
// where the next character is not a letter, so each half of a compound is
// read by itself; a longer word ("unpaid", "payload") is another word.
const WHOLE = [
  // Claim A, the work; who pays, and what is held out.
  ...["gig", "gigs", "job", "jobs", "bounty", "bounties"],
  ...["client", "clients", "offer", "offers"],
  // Claim A, being taken on or paid.
  ...["hire", "hires", "hired", "hiring"],
  ...["earn", "earns", "earned", "earning", "earnings"],
  ...["income", "incomes"],
  // Claim A or B, money either way: a pay for the viewer, a price.
  ...["pay", "pays", "paid", "paying", "payment", "payments", "money"],
  ...["cash", "dollar", "dollars", "euro", "euros", "usd", "eur"],
  ...["cost", "costs", "costing", "fee", "fees"],
  ...["price", "prices", "priced", "pricing"],
  // Claim B, no price, and an open licence.
  ...["free", "freely", "freeware"],
  ...["oss", "foss", "mit", "apache", "bsd"],
];
// The exceptions. "free" fails after a hyphen like anywhere else, except in
// these compounds, where it means "without" and the register backs what they
// say (claims C3 and C2). They are taken out of the text before it is read.
const ALLOWED = ["duplicate-free", "hands-free"];
// Anywhere, also inside a longer word: every word built on them is about
// rights ("open-sourced", "unlicensed", "LGPL"). The two pairs count written
// as one word, with a hyphen, with a space, or broken over two rows at the
// hyphen ("open-" / "source" stands in the text as "open- source").
const GAP = "[- ]*";
const ANYWHERE = [
  ...[`open${GAP}source`, `public${GAP}domain`],
  ...["licenc", "licens", "gpl"],
];
// Any currency sign: a sum of money is a pay or a price.
const CURRENCY = "\\p{Sc}";
const SIGNS = ["$", "€", "£", "₹"];
const whole = (words) => `(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`;
const BANNED = new RegExp(
  [whole(WHOLE), ...ANYWHERE, CURRENCY].join("|"),
  "giu",
);
const EXCEPTIONS = new RegExp(whole(ALLOWED), "giu");
// A text nearer to what the viewer sees, for the characters plan 22 names
// and no others: the soft hyphen and five characters without width are
// taken out, the six dashes U+2010 to U+2015 and the minus sign become a
// plain hyphen, every run of white space becomes one space.
const clean = (text) =>
  text
    .replace(/[\u00ad\u200b-\u200d\u2060\ufeff]/g, "")
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/\s+/g, " ");
// The banned words of a text, in lower case, in the order they stand in it.
const banned = (text) =>
  [...clean(text).replace(EXCEPTIONS, " ").matchAll(BANNED)].map((match) =>
    match[0].toLowerCase(),
  );

// Lines that make one of the two claims, each with the words it trips on.
// Every whole word, every term and every sign above has a line here.
const MUST_FAIL = [
  // Claim A: a lead is paid work.
  ["Your next gig is already on GitHub.", ["gig"]], // the hook up to v0.4
  ["One dashboard of gigs.", ["gigs"]],
  ["Your next job is already on GitHub.", ["job"]],
  ["Jobs that fit your stack.", ["jobs"]],
  ["Every bounty in one dashboard.", ["bounty"]],
  ["Bounties, best first.", ["bounties"]],
  ["Your next client is on GitHub.", ["client"]],
  ["Clients, found every hour.", ["clients"]],
  ["An offer in every issue.", ["offer"]],
  ["Offers that fit your stack.", ["offers"]],
  ["Hire yourself out on GitHub.", ["hire"]],
  ["GitHub hires through issues.", ["hires"]],
  ["Get hired from an issue.", ["hired"]],
  ["They are hiring on GitHub.", ["hiring"]],
  ["Earn from open issues.", ["earn"]],
  ["Earns you a living.", ["earns"]],
  ["Earned from one issue.", ["earned"]],
  ["Start earning from issues.", ["earning"]],
  ["Track your earnings.", ["earnings"]],
  ["Income, found every hour.", ["income"]],
  ["Two incomes, one dashboard.", ["incomes"]],
  // Money, either way.
  ["Issues that pay.", ["pay"]],
  ["Every issue pays.", ["pays"]],
  ["Paid issues, found every hour.", ["paid"]],
  ["Finds the paying issues.", ["paying"]],
  ["Well-paid work, found.", ["paid"]],
  ["Payment on every lead.", ["payment"]],
  ["Payments, tracked in one place.", ["payments"]],
  ["Money is already on GitHub.", ["money"]],
  ["Cash for issues.", ["cash"]],
  ["Every dollar, tracked.", ["dollar"]],
  ["Issues worth 500 dollars.", ["dollars"]],
  ["Not one euro.", ["euro"]],
  ["500 euros an issue.", ["euros"]],
  ["Issues worth 500 USD.", ["usd"]],
  ["500 EUR an issue.", ["eur"]],
  ["Issues worth $500.", ["$"]],
  ["€0, forever.", ["€"]],
  ["£500 an issue.", ["£"]],
  ["₹500 an issue.", ["₹"]],
  ["¥500 an issue.", ["¥"]], // a sign that is not one of SIGNS
  ["No cost.", ["cost"]],
  ["It costs nothing.", ["costs"]],
  ["Costing you nothing.", ["costing"]],
  ["No sign-up fee.", ["fee"]],
  ["No fees.", ["fees"]],
  ["No price tag.", ["price"]],
  ["Prices on every lead.", ["prices"]],
  ["Priced at nothing.", ["priced"]],
  ["Simple pricing: none.", ["pricing"]],
  // Claim B: the product costs nothing.
  ["Free.", ["free"]],
  ["Use it for free.", ["free"]],
  ["Free to use.", ["free"]],
  ["Free-to-use, forever.", ["free"]],
  ["Freely available.", ["freely"]],
  ["Freeware for developers.", ["freeware"]],
  // "free" after a hyphen states a price or a right too (review of V1.20).
  ["Forever-free.", ["free"]],
  ["Always-free, on your machine.", ["free"]],
  ["100%-free.", ["free"]],
  ["Subscription-free.", ["free"]],
  ["Charge-free.", ["free"]],
  ["Royalty-free.", ["free"]],
  ["Yours--free.", ["free"]],
  ["Cost-free.", ["cost", "free"]],
  ["Duplicate-free and free.", ["free"]],
  // Claim B: the product comes under an open licence.
  ["Free and open source.", ["free", "open source"]],
  ["Open-source, on your machine.", ["open-source"]],
  ["Opensource and local.", ["opensource"]],
  ["We open-sourced it.", ["open-source"]],
  ["OSS, on your machine.", ["oss"]],
  ["FOSS, on your machine.", ["foss"]],
  ["MIT licensed.", ["mit", "licens"]],
  ["Under the MIT licence.", ["mit", "licenc"]],
  ["Unlicensed.", ["licens"]],
  ["Apache 2.0.", ["apache"]],
  ["GPLv3 or LGPL.", ["gpl", "gpl"]],
  ["BSD-3-Clause.", ["bsd"]],
  ["In the public domain.", ["public domain"]],
  ["Public-domain code.", ["public-domain"]],
  // Spellings the clean-up makes one: two spaces, a no-break space, a tab;
  // a no-break hyphen, an en dash, an em dash, a minus sign; a row that
  // ends on the hyphen; a soft hyphen or a character without width inside
  // a word.
  ["Open  source.", ["open source"]],
  ["Open\u00a0source.", ["open source"]],
  ["Open\tsource.", ["open source"]],
  ["Open\u2011source.", ["open-source"]],
  ["Open\u2013source.", ["open-source"]],
  ["Open\u2014source.", ["open-source"]],
  ["Open\u2212source.", ["open-source"]],
  ["Fully open- source work.", ["open- source"]],
  ["Pa\u00adid issues.", ["paid"]],
  ["Pa\u200bid issues.", ["paid"]],
  // The end of a word: an underscore, a digit or an apostrophe, before it
  // or after it, is not a letter.
  ["paid_work, found.", ["paid"]],
  ["is_paid, every hour.", ["paid"]],
  ["Job1 of 24.", ["job"]],
  ["2paid issues.", ["paid"]],
  ["The client's issue.", ["client"]],
  // Harmless, perhaps, but the viewer cannot tell: these fail by decision.
  ["Runs as a background job.", ["job"]],
  ["A tiny HTTP client.", ["client"]],
  ["Client-side only.", ["client"]],
  ["Free up your evenings.", ["free"]],
  ["Free of duplicates.", ["free"]],
  ["Searching costs you hours.", ["costs"]],
  ["Patience pays off.", ["pays"]],
  ["Runs on Linux, macOS and BSD.", ["bsd"]],
  ["$ git clone the repo.", ["$"]],
  ["Served by Apache.", ["apache"]],
  ["Built at MIT.", ["mit"]],
  ["Offers one dashboard for leads.", ["offers"]],
  ["Token-free, on your machine.", ["free"]],
];
// Lines that make neither claim and must go on passing.
const MUST_PASS = [
  // The third line up to cut v0.8. "Unpaid" is another word than "paid". It
  // left the script for what a reader heard in it (todo V1.24), which no
  // list of words sees.
  "Finding it is unpaid work.",
  "Work that fits your stack.",
  // The two compounds of ALLOWED, also typed with a no-break hyphen.
  "Duplicate-free.",
  "Hands-free, every hour.",
  "Duplicate-free, hands-free.",
  "Duplicate\u2011free.",
  // Naming the viewer (plan 2) is not a claim about the lead.
  "Built for freelance developers.",
  "Made for freelancers.",
  // "Open" and "source" each by itself.
  "Every open issue, scored.",
  "Open the repository.",
  "One source: GitHub.",
  // A longer word that holds a banned one: pay, gig, earn, mit, fee, oss,
  // euro; and a form of "free" that is not on the list.
  "Reads the whole payload.",
  "Gigabytes of issues, one list.",
  "Learn what fits your stack.",
  "Commits stay on your machine.",
  "Feeds one dashboard.",
  "Across every repository.",
  "Issues from across Europe.",
  "Frees up your evenings.",
  // From the drawer (plan 5).
  "You'd need hours to find it.",
  "Your best leads, in one place.",
];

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
  // repository has no licence file: no line holds a banned word (above).
  // Since todo V1.26 the hook also says what a lead is: an issue.
  const hook = LINES.find((l) => l.beat === 1 && l.role === "headline");
  assert.equal(hook.text, "Your next lead is a GitHub issue.");
  assert.deepEqual(hook.rows, ["Your next lead", "is a GitHub issue."]);
  // Plan 6, claim C13: the second headline of beat 2 names the cost of the
  // search and says nothing about pay. "Unpaid" was heard as a promise that
  // what is found is paid; "hours" gave a unit to hold the hourly check to.
  const third = LINES.filter((l) => l.beat === 2 && l.role === "headline")[1];
  assert.equal(third.text, "Finding it is slow work.");
  assert.deepEqual(third.rows, ["Finding it", "is slow work."]);
  for (const line of LINES) {
    assert.deepEqual(
      banned(line.text),
      [],
      `${name(line, "any frame")} says "${banned(line.text).join('", "')}"`,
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

test("the banned words catch both claims and let the rest pass", () => {
  for (const [text, words] of MUST_FAIL) {
    const found = banned(text).join(", ") || "nothing";
    assert.deepEqual(
      banned(text),
      words,
      `"${text}" must fail on ${words.join(", ")}; it trips on ${found}`,
    );
  }
  for (const text of MUST_PASS) {
    assert.deepEqual(
      banned(text),
      [],
      `"${text}" must pass; it trips on ${banned(text).join(", ")}`,
    );
  }
  // MUST_FAIL is the second copy of the words: each one has a line there
  // that trips on it, so a word taken out of the pattern fails that line.
  // The numbers are the ones in the plan's table.
  const tripped = new Set(MUST_FAIL.flatMap(([, words]) => words));
  const missing = (word) => `no line of MUST_FAIL trips on "${word}"`;
  const count = (list, n, what) =>
    assert.equal(
      list.length,
      n,
      `plan 22 has ${n} ${what}, not ${list.length}`,
    );
  count(WHOLE, 52, "whole words");
  count(ANYWHERE, 5, "terms that count anywhere");
  count(ALLOWED, 2, "exceptions");
  count(SIGNS, 4, "signs");
  for (const word of WHOLE) {
    assert.ok(tripped.has(word), missing(word));
    // It fails by itself; inside a longer word it passes.
    assert.deepEqual(banned(word), [word], word);
    assert.deepEqual(banned(`x${word}x`), [], `x${word}x`);
  }
  for (const term of ANYWHERE) {
    const spelling = new RegExp(`^${term}$`);
    assert.ok(
      [...tripped].some((word) => spelling.test(word)),
      missing(term),
    );
  }
  for (const sign of SIGNS) assert.ok(tripped.has(sign), missing(sign));
  // Each exception passes, and only as a whole compound.
  for (const compound of ALLOWED) {
    assert.deepEqual(banned(compound), [], compound);
    assert.deepEqual(banned(`x${compound}`), ["free"], `x${compound}`);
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
    // No word is broken over two rows (plan 5): the banned words are read
    // in `text`, where "li-" and "censed" would stand as "li- censed".
    for (const row of line.rows.slice(0, -1)) {
      assert.doesNotMatch(clean(row), /-\s*$/, `row "${row}" ends on a hyphen`);
    }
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
    ["It's buried.", "Finding it is slow work.", 22],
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
