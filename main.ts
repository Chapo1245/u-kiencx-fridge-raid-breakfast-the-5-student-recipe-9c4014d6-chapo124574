import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast — winning recipe text, written deterministically to /output/entry.txt.
// Node 22, standard library only, no network, no randomness.
const ENTRY = `Smoky Paprika Egg & Bean Toast — ~30 g protein, 10 minutes, one pan.

You need: 2 eggs, 2 slices bread, 100 g canned baked beans, 30 g grated cheddar, 1 tsp smoked paprika, 1 tsp butter, salt, pepper, hot sauce (optional).

1. Toast the bread. Melt the butter in a pan over medium heat.
2. Crack in the eggs and fry for 2 minutes, until the whites set and the yolks stay runny.
3. Slide the eggs out. Tip the beans into the same pan with the paprika and stir for 1 minute until bubbling.
4. Spoon the beans over the toast, top with the eggs and cheddar, season, and add hot sauce if you like.

Protein per serving: ~30 g (eggs 12 g, beans 5 g, bread 8 g, cheddar 7 g — rough estimate). Smoky, saucy, runny yolk over crisp toast: the breakfast that turns a grey morning into a small win.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

