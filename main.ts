import { writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = `MISO BROWN-BUTTER FRIED RICE (serves 2)
RICE: 2 cups cold day-old jasmine rice.
SAUCE: 1 tbsp white miso, 1 tbsp light soy, 1 tsp mirin, 1 tsp sesame oil, 1/2 tsp sugar.
PROTEIN: 150g Spam, diced; 1 tbsp furikake.
VEG: 1/2 cup edamame, 2 spring onions; 1 sheet nori, torn.
EGG: 2 eggs, beaten.
AROMATICS: 4 garlic cloves; 1 tsp ginger; 2 tbsp butter, 1 tbsp oil.
1. Wok high, oil in, scramble eggs 30 sec, remove.
2. Butter in, melt till nutty, 1 min; garlic, ginger 30 sec.
3. Spam in, fry 2 min till crisp at the edges.
4. Rice in, high heat, press and flip 2 min.
5. Sauce around the wok edge, toss 1 min till glossy.
6. Edamame, egg in, toss 1 min. Furikake, onions, nori on top, serve.
VARIATIONS: Salmon — 150g leftover salmon, Kewpie drizzle. Mushroom — 150g shiitake, extra miso, no Spam.
TIPS: (1) Cold day-old rice only — fresh rice clumps. (2) Hottest wok, rest rice 20 sec between tosses for smoky char. (3) Sauce on the hot wok edge, never on rice — it caramelises, not soaks.`;

writeFileSync(join(dir, "entry.txt"), entry);
