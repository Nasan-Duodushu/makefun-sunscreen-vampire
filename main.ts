// Sell Sunscreen to a Vampire — u-azazex-sell-sunscreen-to-a-vampire-77171bae
// One line that sells sunscreen to a vampire: the sun has been trying to
// kill him for centuries, and SPF 100 is the first thing that ever said no
// back. No coffin, no mirror, no garlic — the pitch is protection as
// defiance, and the vampire buys it to take the day back.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 199;

// The entry: the sun as an aggressor, the sunscreen as the one thing that
// talks back. Ends on the sale — the vampire finally gets a daytime.
const ENTRY =
  "The sun has spent centuries trying to kill you. SPF 100 is the first thing that ever said no back.";

const RULES: Array<[string, (t: string) => boolean]> = [
  ["singleLine", (t) => !/[\r\n]/.test(t)],
  ["withinChars", (t) => t.length >= 1 && t.length <= MAX_CHARS],
  ["namesProduct", (t) => /SPF 100/.test(t)],
  ["namesBuyer", (t) => /you/.test(t)],
  ["noBannedJokes", (t) => !/coffin|mirror|garlic/i.test(t)],
];

async function main(): Promise<void> {
  const failed = RULES.filter(([, fn]) => !fn(ENTRY)).map(([n]) => n);
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.join(", ")}`);
  }
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  for (const [name, fn] of RULES) {
    console.log(`  ${name}: ${fn(ENTRY) ? "ok" : "FAIL"}`);
  }
  console.log(`wrote ${OUT_PATH}`);
}

await main();
