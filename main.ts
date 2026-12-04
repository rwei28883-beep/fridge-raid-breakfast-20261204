import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original recipe, written for this entry: a 10-minute, high-protein
// student breakfast from a basic fridge, cooked in one pan on one hob.
const ENTRY = [
  "**The Egg-in-a-Hole Bean Melt \u2014 one pan, ten minutes**",
  "",
  "You need: 1 thick slice of bread, 2 eggs, 1/2 tin baked beans (200 g), 30 g grated cheddar, a handful of frozen spinach, 1 tsp butter, salt, pepper, hot sauce.",
  "Protein: about 33 g per serving.",
  "Cost: roughly $2.30 total from store brands — bread, eggs, beans, cheddar, spinach, butter — well under the $5 budget.",
  "",
  "1. Cut a hole in the bread with a mug; keep the round. Butter both sides.",
  "2. Fry the bread in a pan over medium heat for 1 minute until golden underneath.",
  "3. Crack 1 egg into the hole and the other egg beside it; cook 2 minutes until the whites set.",
  "4. Spoon the beans and spinach into the pan around the eggs; warm 2 minutes, stirring once. Season.",
  "5. Scatter the cheddar over everything, cover with a lid or plate for 1 minute until melted.",
  "6. Plate up with the toast round on the side for dipping and hot sauce on top. Eat while the cheese still pulls.",
  "",
  "Tip: medium heat only \u2014 high heat burns the bread before the egg sets. No beans? Any tinned beans, leftover chicken or tofu work the same way.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${outPath} (${ENTRY.length} characters)`);
