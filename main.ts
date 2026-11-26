import * as fs from "node:fs";

const OUT = "/output/entry.txt";

const line =
  "My grandma beat me at chess in 12 moves, then said, 'Your generation blames the Wi-Fi for everything.'";

// Gate: a one-liner entry must be a single line, non-empty, at most 200 chars.
if (!line || line.length > 200 || line.includes("\n")) {
  throw new Error(`line fails gate: length=${line.length}`);
}

// Winner-pattern gates: the line must carry a concrete number and must end
// on new information — here a quoted punchline, so it ends with a quote.
if (!/\d/.test(line)) {
  throw new Error("line fails winner pattern: no concrete number");
}
if (!line.endsWith(".'")) {
  throw new Error("line fails winner pattern: punchline is not a closing quote");
}

fs.writeFileSync(OUT, line + "\n", "utf8");
fs.chmodSync(OUT, 0o644);
console.log(`wrote ${OUT} (${line.length} chars)`);
