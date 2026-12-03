// The Seriously Upgraded Fried Rice Recipe.
// Writes one complete recipe (1-1000 UTF-8 chars) to
// process.env.MAKEFUN_OUTPUT_DIR || "/output" as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN WOK FRIED RICE (serves 2)
Rice: 400g day-old jasmine rice, fridge-cold.
Sauce: 1 tbsp light soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp sesame oil, 1/2 tsp sugar, 1/2 tsp white pepper.
Also: 2 eggs, 80g lap cheong diced, 3 garlic cloves, 2 shallots, 80g peas, 2 spring onions.
1. Toss cold rice with 1 yolk + 1 tsp soy until every grain turns gold.
2. Wok on max heat, 1 tbsp oil till smoking. Fry lap cheong 90 sec till crisp; lift out.
3. Garlic + shallot 30 sec, peas 30 sec.
4. Rice in, press flat, leave 90 sec for a smoky crust, then toss 2 min.
5. Push aside, scramble the other egg 30 sec, fold in. Sauce around the wok edge, toss 1 min. Lap cheong + spring onion back in.
Variations: prawns + chilli crisp instead of lap cheong; or kimchi + gochujang for a spicy kick.
Tips: cold day-old rice only - warm rice steams and clumps. Hottest wok, small batches - crowding kills the smoke. Sauce on the hot wok edge, never on the rice - it caramelises instead of soaking.`;

const text = RECIPE.trim();
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (!text.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt: ${chars} characters, ${Buffer.byteLength(text, "utf8")} bytes`);
