// Pitch the 1 kg High-Protein Pizza — make.fun entry ($2).
// The pitch: a kilo of pizza with 130 g of protein that still eats like
// Friday night. Greek-yogurt dough means no yeast and no rising time;
// the protein comes from the base and the toppings, not from powder.
// Amounts add up: the dough and toppings together make about a kilo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Gate: 1-600 characters, counted by code point.
const ENTRY = "One kilo, 130 grams of protein, and it still eats like Friday night. The base is 200g Greek yogurt kneaded with 150g flour — no yeast, no rising, straight into a 220°C oven. On top: 300g shredded chicken, 150g low-fat mozzarella, tomato sauce, chilli flakes. Fifteen minutes later the edges are crisp, the cheese pulls, and the kilo is gone before kick-off.";

const length = [...ENTRY].length;
if (length < 1 || length > 600 || ENTRY.trim().length === 0) {
  console.error(`Entry must be 1-600 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);
