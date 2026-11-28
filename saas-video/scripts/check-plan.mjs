// Checks that PRODUCTION_PLAN.md and TODO.md agree with themselves and with
// each other, and that src/design/tokens.ts equals the plan's tables.
// Run with: npm run check
import { existsSync, readFileSync } from "node:fs";
import { Easing } from "remotion";

const FPS = 30;
const plan = readFileSync("PRODUCTION_PLAN.md", "utf8");
const todo = readFileSync("TODO.md", "utf8");

const failures = [];
let passed = 0;
const check = (ok, message) => {
  if (ok) passed++;
  else failures.push(message);
};
const between = (text, start, end) => {
  const a = text.indexOf(start);
  if (a < 0) return "";
  const b = text.indexOf(end, a + start.length);
  return text.slice(a, b < 0 ? undefined : b);
};
const numbers = (text) => (text.match(/\d+/g) ?? []).map(Number);

// --- Beats: the table in section 9 -----------------------------------------
const beats = [
  ...plan.matchAll(
    /^\| (\d) \| ([^|]+) \| [^|]+ \| (\d+)–(\d+) \| (\d+) \| (?:ink|canvas) \|/gm,
  ),
].map((m) => ({
  n: Number(m[1]),
  name: m[2].trim(),
  first: Number(m[3]),
  last: Number(m[4]),
  length: Number(m[5]),
}));
check(
  beats.length === 7,
  `beat table: expected 7 beats, found ${beats.length}`,
);
let cursor = 0;
for (const b of beats) {
  check(
    b.first === cursor,
    `beat ${b.n}: starts at ${b.first}, expected ${cursor}`,
  );
  check(
    b.last - b.first + 1 === b.length,
    `beat ${b.n}: frames ${b.first}–${b.last} are not ${b.length} long`,
  );
  check(
    b.length % 15 === 0,
    `beat ${b.n}: ${b.length} is not a multiple of 15`,
  );
  cursor = b.last + 1;
}
const statedTotal = Number(plan.match(/Seven beats, (\d+) frames/)?.[1]);
const masterSeconds = Number(plan.match(/\| Master \| (\d+) seconds/)?.[1]);
check(
  cursor === statedTotal,
  `beats add up to ${cursor}, section 9 says ${statedTotal}`,
);
check(
  cursor === masterSeconds * FPS,
  `beats add up to ${cursor}, the master is ${masterSeconds} s = ${masterSeconds * FPS}`,
);
const lengthOf = (n) => beats.find((b) => b.n === n)?.length ?? 0;

// --- Storyboard: one frame table per beat -----------------------------------
const boards = new Map();
for (const m of plan.matchAll(/^### Beat (\d): (.+?) \((\d+) frames\)$/gm)) {
  const n = Number(m[1]);
  const rest = plan.slice(m.index + m[0].length);
  const body = rest.slice(0, rest.search(/^(### |---$)/m));
  boards.set(n, body);
  const beat = beats.find((b) => b.n === n);
  check(
    beat?.name === m[2],
    `beat ${n}: called "${m[2]}" in the storyboard, "${beat?.name}" in the table`,
  );
  check(
    beat?.length === Number(m[3]),
    `beat ${n}: storyboard says ${m[3]} frames, table says ${beat?.length}`,
  );
  let end = 0;
  for (const row of body.matchAll(/^\| (\d+)(?:–(\d+))? \|/gm)) {
    const from = Number(row[1]);
    const to = Number(row[2] ?? row[1]);
    check(from <= to, `beat ${n}: row ${from}–${to} runs backwards`);
    end = Math.max(end, to);
  }
  check(
    end === Number(m[3]),
    `beat ${n}: the last action ends at ${end}, the beat at ${m[3]}`,
  );
}
check(boards.size === 7, `storyboard: expected 7 beats, found ${boards.size}`);

// --- Reading rule: 2 frames per character, at least 45 ----------------------
const scriptTable = between(plan, "## 5. Script", "**Reading-time table.**");
const reading = [
  ...plan.matchAll(
    /^\| (\d) \| (.+?) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/gm,
  ),
].map((m) => ({
  beat: Number(m[1]),
  line: m[2],
  chars: Number(m[3]),
  from: Number(m[4]),
  until: Number(m[5]),
  frames: Number(m[6]),
  needed: Number(m[7]),
}));
check(reading.length > 0, "reading-time table not found");
for (const r of reading) {
  const tag = `reading, beat ${r.beat} "${r.line}"`;
  check(
    r.chars === r.line.length,
    `${tag}: has ${r.line.length} characters, table says ${r.chars}`,
  );
  check(
    r.frames === r.until - r.from,
    `${tag}: ${r.from} to ${r.until} is ${r.until - r.from} frames, table says ${r.frames}`,
  );
  const needed = Math.max(45, 2 * r.line.length);
  check(
    r.needed === needed,
    `${tag}: needs ${needed} frames, table says ${r.needed}`,
  );
  check(
    r.frames >= needed,
    `${tag}: on screen ${r.frames} frames, needs ${needed}`,
  );
  check(
    r.until <= lengthOf(r.beat),
    `${tag}: readable until ${r.until}, but the beat ends at ${lengthOf(r.beat)}`,
  );
  const board = boards.get(r.beat) ?? "";
  const known = new Set(numbers(board));
  check(
    known.has(r.from) && known.has(r.until),
    `${tag}: frames ${r.from} and ${r.until} do not both appear in the beat's storyboard`,
  );
  check(
    board.includes(r.line),
    `${tag}: wording not found in the beat's storyboard`,
  );
  check(
    scriptTable.includes(r.line),
    `${tag}: wording not found in the script table`,
  );
}
for (const row of scriptTable.matchAll(
  /^\| (\d) [A-Z][^|]*\| [^|]+ \| (.+) \| [^|]+ \|$/gm,
)) {
  for (const bold of row[2].matchAll(/\*\*(.+?)\*\*/g)) {
    check(
      reading.some((r) => r.beat === Number(row[1]) && r.line === bold[1]),
      `script line "${bold[1]}" (beat ${row[1]}) is missing from the reading-time table`,
    );
  }
}

// --- Sound cues fall inside their beat --------------------------------------
const cues = between(plan, "### Sound effects cue list", "### Mix");
for (const row of cues.matchAll(/^\| (\d) \| ([\d–, ]+) \|/gm)) {
  const last = Math.max(...numbers(row[2]));
  check(
    last < lengthOf(Number(row[1])),
    `sound cue at ${last} is outside beat ${row[1]}`,
  );
}

// --- Text contrast ----------------------------------------------------------
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrastRows = [
  ...plan.matchAll(
    /^\| `(#[0-9a-f]{6})` \| `(#[0-9a-f]{6})` \| ([\d.]+) \| (.+) \|$/gm,
  ),
];
check(contrastRows.length > 0, "text contrast table not found");
for (const [, text, background, stated, where] of contrastRows) {
  const [hi, lo] = [luminance(text), luminance(background)].sort(
    (a, b) => b - a,
  );
  const ratio = (hi + 0.05) / (lo + 0.05);
  check(
    Math.abs(ratio - Number(stated)) < 0.06,
    `contrast ${text} on ${background}: is ${ratio.toFixed(1)}, table says ${stated}`,
  );
  check(
    ratio >= 4.5 || where.includes("decorative"),
    `contrast ${text} on ${background} (${where}): ${ratio.toFixed(1)} is under 4.5`,
  );
}

// --- Design tokens: src/design/tokens.ts equals the plan's tables -----------
// Node imports the .ts file as it is (22.18 or newer); it holds no syntax that
// needs compiling.
const tokens = await import("../src/design/tokens.ts").catch((error) => {
  check(false, `src/design/tokens.ts could not be loaded: ${error.message}`);
  return null;
});
const tableRows = (start, end) =>
  [...between(plan, start, end).matchAll(/^\|.+\|$/gm)].slice(2).map((m) =>
    m[0]
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim()),
  );
const camel = (name) =>
  name
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((word, i) => (i ? word[0].toUpperCase() + word.slice(1) : word))
    .join("");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sameKeys = (what, object, names) =>
  check(
    same(Object.keys(object).sort(), [...names].sort()),
    `tokens ${what}: the file has ${Object.keys(object).join(", ")}; the plan has ${names.join(", ")}`,
  );

if (tokens) {
  // Colours (7.2). A row "x on y" is a score pill.
  const colourRows = tableRows("### 7.2 Colour", "**Text contrast.**");
  check(colourRows.length > 0, "colour table not found");
  const colourNames = [];
  const pillNames = [];
  for (const [name, value] of colourRows) {
    const key = camel(name);
    const hexes = value.match(/#[0-9a-f]{6}/g) ?? [];
    if (hexes.length === 2) {
      pillNames.push(key);
      check(
        same(tokens.PILL[key], { text: hexes[0], background: hexes[1] }),
        `tokens PILL.${key}: is ${JSON.stringify(tokens.PILL[key])}, the plan says ${hexes[0]} on ${hexes[1]}`,
      );
    } else {
      colourNames.push(key);
      check(
        tokens.COLOR[key] === hexes[0],
        `tokens COLOR.${key}: is ${tokens.COLOR[key]}, the plan says ${hexes[0]}`,
      );
    }
  }
  sameKeys("COLOR", tokens.COLOR, colourNames);
  sameKeys("PILL", tokens.PILL, pillNames);

  // Type (7.3). "Tagline, address" is two roles with the same values.
  const typeRows = tableRows("### 7.3 Type", "### 7.4");
  check(typeRows.length > 0, "type table not found");
  const typeNames = [];
  const weightsUsed = new Map();
  const use = (face, weights) =>
    weightsUsed.set(face, [...(weightsUsed.get(face) ?? []), ...weights]);
  for (const [role, face, size] of typeRows) {
    const px = Number(size.match(/(\d+) px/)?.[1]);
    if (role.startsWith("Interface")) {
      const [text, figures] = face.split(", ");
      const forNumbers = figures.match(/^(.+) (\d+) for numbers$/);
      const expected = {
        face: text.replace(/ [\d/]+$/, ""),
        weights: numbers(text),
        numbers: { face: forNumbers?.[1], weight: Number(forNumbers?.[2]) },
        minSize: px,
      };
      typeNames.push("interfaceText");
      use(expected.face, expected.weights);
      use(expected.numbers.face, [expected.numbers.weight]);
      check(
        same(tokens.TYPE.interfaceText, expected),
        `tokens TYPE.interfaceText: is ${JSON.stringify(tokens.TYPE.interfaceText)}, the plan says ${JSON.stringify(expected)}`,
      );
      continue;
    }
    const expected = {
      face: face.replace(/ \d+$/, ""),
      weight: Number(face.match(/\d+$/)?.[0]),
      size: px,
    };
    const lineHeight = size.match(/line height ([\d.]+)/)?.[1];
    const tracking = size.match(/tracking ([−-]?[\d.]+)em/)?.[1];
    if (lineHeight) expected.lineHeight = Number(lineHeight);
    if (tracking) expected.tracking = Number(tracking.replace("−", "-"));
    use(expected.face, [expected.weight]);
    for (const name of role.replace(/\(.*\)/, "").split(",")) {
      const key = camel(name);
      typeNames.push(key);
      check(
        same(tokens.TYPE[key], expected),
        `tokens TYPE.${key}: is ${JSON.stringify(tokens.TYPE[key])}, the plan says ${JSON.stringify(expected)}`,
      );
    }
  }
  sameKeys("TYPE", tokens.TYPE, typeNames);

  // The weights the type table names are the weights src/fonts.ts loads.
  const fonts = readFileSync("src/fonts.ts", "utf8");
  for (const [face, weights] of weightsUsed) {
    const loaded = fonts.match(
      new RegExp(
        `load${face.replace(/ /g, "")}\\("normal", \\{\\s*weights: \\[([^\\]]*)\\]`,
        "i",
      ),
    );
    const wanted = [...new Set(weights)].sort();
    check(
      same(numbers(loaded?.[1] ?? "").sort(), wanted),
      `src/fonts.ts loads ${face} in weights ${loaded?.[1] ?? "none"}; the type table needs ${wanted.join(", ")}`,
    );
  }

  // Timing (8.2): the numbers of the "Frames" cell, in the order written.
  const flat = (value) =>
    typeof value === "number" ? [value] : Object.values(value).flatMap(flat);
  const timingRows = tableRows("### 8.2 Timing tokens", "### 8.3");
  check(timingRows.length > 0, "timing table not found");
  for (const [name, frames] of timingRows) {
    const key = camel(name);
    const actual =
      tokens.TIMING[key] === undefined ? [] : flat(tokens.TIMING[key]);
    check(
      same(actual, numbers(frames)),
      `tokens TIMING.${key}: is ${actual.join(", ") || "missing"}, the plan says ${frames}`,
    );
  }
  sameKeys(
    "TIMING",
    tokens.TIMING,
    timingRows.map(([name]) => camel(name)),
  );

  // Easing (8.3), twice. The numbers: `CURVE` holds what the plan's cell says.
  // The function: the curve is built again from the plan's text and compared
  // with `EASING` at nineteen points. The numbers are checked on their own
  // because a spring with damping 100 and one with 200 are the same curve.
  const easingRows = tableRows("### 8.3 Easing tokens", "### 8.4");
  check(easingRows.length > 0, "easing table not found");
  for (const [name, curve] of easingRows) {
    const bezier = curve.match(/Easing\.bezier\(([^)]+)\)/);
    const spring = curve.match(/Easing\.spring\(\{damping: (\d+)\}\)/);
    const [data, expected] = bezier
      ? [
          { bezier: bezier[1].split(",").map(Number) },
          Easing.bezier(...bezier[1].split(",").map(Number)),
        ]
      : spring
        ? [
            { spring: { damping: Number(spring[1]) } },
            Easing.spring({ damping: Number(spring[1]) }),
          ]
        : curve === "none"
          ? ["none", (t) => t]
          : [null, null];
    const actual = tokens.EASING[name];
    check(expected !== null, `easing ${name}: cannot read the curve ${curve}`);
    check(
      same(tokens.CURVE[name], data),
      `tokens CURVE.${name}: is ${JSON.stringify(tokens.CURVE[name])}, the plan says ${curve}`,
    );
    check(
      typeof actual === "function" &&
        expected !== null &&
        Array.from({ length: 19 }, (_, i) => (i + 1) / 20).every(
          (t) => Math.abs(actual(t) - expected(t)) < 1e-9,
        ),
      `tokens EASING.${name}: is not the curve the plan gives, ${curve}`,
    );
  }
  const easingNames = easingRows.map(([name]) => name);
  sameKeys("CURVE", tokens.CURVE, easingNames);
  sameKeys("EASING", tokens.EASING, easingNames);
}

// --- Owner decisions: same set in both files --------------------------------
const planDecisions = [...plan.matchAll(/^\| (O\d+) \|/gm)].map((m) => m[1]);
const todoDecisions = [...todo.matchAll(/^- \[[ x]\] (O\d+) /gm)].map(
  (m) => m[1],
);
check(
  planDecisions.join() === todoDecisions.join(),
  `owner decisions differ: plan has ${planDecisions.join(" ")}, todo has ${todoDecisions.join(" ")}`,
);

// --- Todo list: counts, order, references -----------------------------------
const items = [];
let phase = null;
for (const line of todo.split("\n")) {
  const heading = line.match(/^## (V\d+) /);
  if (heading) phase = heading[1];
  const item = line.match(/^- \[( |x)\] (V\d+)\.(\d+) /);
  if (item) {
    items.push({
      id: `${item[2]}.${item[3]}`,
      phase: item[2],
      done: item[1] === "x",
      line,
    });
    check(
      item[2] === phase,
      `todo ${item[2]}.${item[3]} is listed under ${phase}`,
    );
  }
}
check(
  new Set(items.map((i) => i.id)).size === items.length,
  "todo: an item id is used twice",
);
const doneCount = items.filter((i) => i.done).length;
const progress = todo.match(/\*\*Progress: (\d+) of (\d+) done\.\*\*/);
check(
  Number(progress?.[1]) === doneCount && Number(progress?.[2]) === items.length,
  `todo progress line says ${progress?.[1]} of ${progress?.[2]}, the list has ${doneCount} of ${items.length}`,
);
for (const row of todo.matchAll(/^\| (V\d+) [^|]*\| (\d+) \| (\d+) \|/gm)) {
  const inPhase = items.filter((i) => i.phase === row[1]);
  check(
    Number(row[2]) === inPhase.filter((i) => i.done).length &&
      Number(row[3]) === inPhase.length,
    `todo phase table ${row[1]}: says ${row[2]} of ${row[3]}, the list has ${inPhase.filter((i) => i.done).length} of ${inPhase.length}`,
  );
}
const next = todo.match(/Next item in order: (V\d+\.\d+)/)?.[1];
const firstOpen = items.find((i) => !i.done)?.id;
check(
  next === firstOpen,
  `todo says the next item is ${next}, the first open item is ${firstOpen}`,
);
for (const i of items.filter((i) => i.done)) {
  check(
    /\(\d{4}-\d{2}-\d{2}\)/.test(i.line),
    `todo ${i.id} is ticked without a date`,
  );
}
const sections = [...plan.matchAll(/^## (\d+)\. /gm)].map((m) => Number(m[1]));
check(
  sections.every((n, i) => n === i + 1),
  "plan sections are not numbered 1, 2, 3, …",
);
for (const ref of todo.matchAll(/[Pp]lan (?:sections? )?(\d+)/g)) {
  check(
    Number(ref[1]) <= sections.length,
    `todo refers to plan section ${ref[1]}, the plan has ${sections.length}`,
  );
}

// --- The pointer in the repository's main checklist -------------------------
if (existsSync("../TODO_CHECKLIST.md")) {
  const root = readFileSync("../TODO_CHECKLIST.md", "utf8");
  const pointer = root.match(
    /(\d+) items in phases V0 to V12, (\d+) done; (\d+) owner decisions/,
  );
  check(
    Number(pointer?.[1]) === items.length &&
      Number(pointer?.[2]) === doneCount &&
      Number(pointer?.[3]) === todoDecisions.length,
    `../TODO_CHECKLIST.md says ${pointer?.[1]} items, ${pointer?.[2]} done, ${pointer?.[3]} decisions; the list has ${items.length}, ${doneCount}, ${todoDecisions.length}`,
  );
  const counts = root.match(/Video \(Phase V\): (\d+) done, (\d+) open/);
  check(
    Number(counts?.[1]) === doneCount &&
      Number(counts?.[2]) === items.length - doneCount,
    `../TODO_CHECKLIST.md counts line says ${counts?.[1]} done, ${counts?.[2]} open; the list has ${doneCount}, ${items.length - doneCount}`,
  );
}

if (failures.length) {
  console.error(
    `Plan check FAILED: ${failures.length} problem(s), ${passed} checks passed.`,
  );
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `Plan check passed: ${passed} checks (beats, storyboard, reading rule, sound cues, contrast, design tokens, decisions, todo counts).`,
);
