import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The clock speaks for itself: a defence, a list of grievances, a verdict.
const defence = "I did ring at seven";
const grievances = [
  "you hit snooze twice",
  "called me a liar",
  "threw me across the room",
  "promoted your phone over me",
];
const verdict = "I have unionised with the curtains, and we are both staying closed";

const excuse = `${defence} — ${grievances.join(", ")}; ${verdict}.`;
if ([...excuse].length > 200) throw new Error("excuse exceeds 200 characters");

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text + "\n", "utf8");
    chmodSync("/output/entry.txt", 0o644);
  } catch {
    writeFileSync("entry.txt", text + "\n", "utf8");
    chmodSync("entry.txt", 0o644);
  }
}
writeEntry(excuse);
console.log(`${excuse} (${[...excuse].length}/200)`);
