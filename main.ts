// Donut Duel: Recipes Go Head to Head
// Writes a complete, beginner-cookable donut recipe to /output/entry.txt.
// Node 22+, standard library only. No network, no randomness, no env reads
// except OUTPUT_PATH (an override for local testing; the grader uses the
// default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Brown-Butter Brioche Donuts with Maple-Brown Sugar Glaze

Makes 12 ring donuts.

Dough: 500g bread flour, 80g caster sugar, 10g fine salt, 7g instant yeast, 2 large eggs (100g), 180ml whole milk, 60g unsalted butter, browned and cooled, 1 tsp vanilla extract.

Glaze: 150g icing sugar, 40ml maple syrup, 30ml warm milk, 1/2 tsp flaky salt.

1. Whisk flour, sugar, salt and yeast. Warm milk to 35C, whisk in eggs and vanilla, then pour into the flour and mix to a shaggy dough.
2. Knead 8 minutes until smooth, then knead in the brown butter in two parts until soft and elastic, about 5 minutes more.
3. Cover and prove 60-75 minutes until doubled.
4. Roll to 1.5cm thick, cut 12 rings (8cm cutter, 3cm hole), re-roll scraps once. Prove on floured trays 30-40 minutes until puffy.
5. Heat oil to 175C. Fry 3 at a time, 60-75 seconds per side, until deep golden. Drain on a rack.
6. Whisk glaze until smooth. Dip warm donuts, sprinkle flaky salt, serve within 2 hours.
`;

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outputPath}`);
