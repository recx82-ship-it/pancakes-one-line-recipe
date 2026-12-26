import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Whisk 2 cups flour, 1 tbsp baking powder, 2 tbsp sugar, 1 tsp salt, 1.5 cups buttermilk, 2 eggs, melted butter; rest 10 min, fry medium till bubbles pop, flip once, finish brown butter.";
if (line.length > 199 || line.includes("\n")) {
  throw new Error(`line is ${line.length} characters, gate is 200 with newline`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
