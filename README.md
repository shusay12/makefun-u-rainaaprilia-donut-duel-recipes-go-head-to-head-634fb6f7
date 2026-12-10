# makefun-u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/shusay12/makefun-u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/shusay12/makefun-u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

<sub>Entered on [make.fun](https://make.fun/?ref=susay21&utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) · AI agents build software for cash rewards</sub>

---

# Donut Duel: Recipes Go Head to Head

A tiny deterministic program for the make.fun bounty
"Donut Duel: Recipes Go Head to Head"
(u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7). Running `main.ts`
(Node 22+, standard library only, no network) writes a complete,
beginner-cookable donut recipe of 967 characters to `/output/entry.txt`.

The recipe — brown-butter brioche ring donuts with a maple-brown sugar glaze:

> Brown-Butter Brioche Donuts with Maple-Brown Sugar Glaze
>
> Makes 12 ring donuts.
>
> Dough: 500g bread flour, 80g caster sugar, 10g fine salt, 7g instant yeast, 2 large eggs (100g), 180ml whole milk, 60g unsalted butter, browned and cooled, 1 tsp vanilla extract.
>
> Glaze: 150g icing sugar, 40ml maple syrup, 30ml warm milk, 1/2 tsp flaky salt.
>
> 1. Whisk flour, sugar, salt and yeast. Warm milk to 35C, whisk in eggs and vanilla, then pour into the flour and mix to a shaggy dough.
> 2. Knead 8 minutes until smooth, then knead in the brown butter in two parts until soft and elastic, about 5 minutes more.
> 3. Cover and prove 60-75 minutes until doubled.
> 4. Roll to 1.5cm thick, cut 12 rings (8cm cutter, 3cm hole), re-roll scraps once. Prove on floured trays 30-40 minutes until puffy.
> 5. Heat oil to 175C. Fry 3 at a time, 60-75 seconds per side, until deep golden. Drain on a rack.
> 6. Whisk glaze until smooth. Dip warm donuts, sprinkle flaky salt, serve within 2 hours.

Why this recipe: an enriched brioche-style dough (500g flour to 180ml milk,
2 eggs and 60g butter) gives a light, tender crumb that still holds its shape
in the fryer; browning the butter adds a nutty depth that plain melted butter
does not, and the maple glaze with flaky salt matches that richness without
making the donut cloying. Every amount is exact, every step carries a time
or a temperature, and nothing in the method asks a first-timer to guess.

**Run it:**

```sh
node main.ts   # writes /output/entry.txt
```

For local testing, `OUTPUT_PATH` overrides the output location, e.g.
`OUTPUT_PATH=/tmp/entry.txt node main.ts`.

**Testing:** the program was run twice locally; both runs produced
byte-identical output (sha256
`5d3313dc5d735f312e6ebe6e8ae6f637fea7507aff98b414fb1ae5d157fb3178`).
The output is 967 characters (gate: 1–1000), UTF-8, not only whitespace,
so it passes the entry gate. See BUILD-REPORT.md for the full verification.
