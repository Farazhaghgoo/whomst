# Portrait prompts

One image per character. Drop the resulting JPG into `public/characters/<slug>.jpg` and the result page picks it up automatically. If a file is missing the page falls back to the generated SVG, so launching with even a few photos already in place is fine.

## Generation guidelines (read once, apply to every prompt)

- **Aspect ratio:** square (1:1). Used at ~256–600px on the result page.
- **Format:** JPG, ≤300KB after export. PNG only if the character genuinely needs transparency (none currently do).
- **Style consistency:** all 15 portraits should feel like they came from the same photographer / illustrator. Pick **one** of these stylistic anchors and use it across the whole set:
  - **A.** Editorial portrait photography, soft natural light, slight grain, muted color, warm shadows. Like a film still.
  - **B.** Modern hand-painted portrait illustration, painterly brushwork, restrained palette, ~40% canvas texture visible.
  - **C.** Polaroid-style snapshot, slightly faded, lived-in, slight blur on edges.
- **Faces are okay** but avoid celebrity likenesses, AI-typical "perfect symmetry" faces, and anything that reads as AI-generated stock. The objects (Roomba, Pringle, Knife, Library) should be photographed/illustrated as objects with personality, not anthropomorphized faces.
- **Backgrounds matter:** each character has an `ogImageStyle.bgColor` and `accentColor` in their TS file — use these as guidance, not law. Roughly: warm tones for the cozy characters (Witch Tea, Cool Aunt, Diner Stayer), cool/dim tones for the cynical/cursed ones (Detective, Roomba, Knife).

Replace `[STYLE]` with whichever anchor (A/B/C) you picked. Keep it consistent across the whole set.

---

## Common tier

### email-person
> [STYLE] portrait of a 30-something professional in a clean home office, photographed mid-morning, warm beige walls, a single houseplant in soft focus behind them. They are looking just past the camera at a screen, slight half-smile, glasses pushed onto forehead. A coffee in their hand has gone cold. Calm, competent, slightly tired. Color palette: cream, warm taupe, navy accents.

### plant-doing-fine
> [STYLE] still life of a single healthy houseplant (monstera or pothos) on a wooden side table, late-afternoon sun coming through a sheer curtain, soft long shadows, no people in frame. The image should feel like the plant is the subject — not a prop. Color palette: muted sage green, warm cream, terracotta.

### group-chat-anthropologist
> [STYLE] portrait of a quiet observer in a crowded café, photographed from a low angle, looking at something off-camera with a flat unreadable expression, phone face-down on the table next to a half-finished iced coffee. The crowd around them is slightly out of focus. They look like they are absorbing the room without participating. Color palette: dim cream, ink black, deep forest green.

## Uncommon tier

### witch-tea
> [STYLE] portrait of a person making tea in a small kitchen at dusk, surrounded by herbs hanging to dry, an old kettle on the stove, one black cat on the counter. Warm orange and dusty purple light. They are looking down at the tea, not at the camera. The image should feel like a Tuesday, not a photoshoot. Color palette: dusty mauve, warm cream, deep purple.

### cool-aunt
> [STYLE] portrait of a stylish woman in her late 40s laughing in a kitchen, holding a glass of red wine mid-gesture, multiple people just out of frame. Loud earrings, lived-in face, eyeliner that has been there all day. Open kitchen, evidence of a meal half-cooked. Color palette: terracotta, deep red, warm gold.

### 3am-goblin
> [STYLE] portrait of a person at a desk lit only by three monitors, taken from over their shoulder, the room dark, mug of cold tea, sticky notes covering the wall, bare feet, hoodie. The screens show colorful chaos — half-finished code, an open Figma file, a YouTube video paused. They are mid-thought, not posing. Color palette: deep navy, electric teal, monitor glow.

### stage-manager
> [STYLE] portrait of a person backstage at a theatre, holding a clipboard and wearing a headset, half-lit by the wash of a stage light beyond the curtain, calm expression, mid-call. They are not the show but they are the reason there is a show. Color palette: black, deep gold (stage light), warm shadow.

## Rare tier

### haunted-library
> [STYLE] interior shot of a small old library at dusk, sunbeam through tall windows lighting motes of dust, no people visible, one chair pulled out at an angle as if just vacated. The room itself is the subject. Slight uncanny stillness — not scary, just watched. Color palette: aged paper, deep teal, warm gold.

### bartender
> [STYLE] portrait of a bartender behind a quiet wooden bar after midnight, hands wiping down a glass, the bar mostly empty, one patron blurred in the foreground. Calm, weathered face, expression of someone who has heard the next sentence before it’s spoken. Warm low lighting, amber bottles on the back shelf. Color palette: deep brown, amber, smoke gray.

### detective
> [STYLE] portrait of an older person in a parked car at night, photographed from outside through a slightly rain-spotted window. They are alone, smoking, expression neutral, looking at something across the street that we don’t see. The car is not a movie car — it’s a regular sedan that has been driven a lot. Color palette: cool gray, sodium-vapor orange streetlight, ink black.

### diner-stayer
> [STYLE] portrait of a person in a vinyl booth at an empty diner late at night, one elbow on the table, listening, two coffee mugs in front of them (one their friend’s — the friend isn’t in frame), warm fluorescent overhead light, slight reflection in the window behind. They are giving someone full attention. Color palette: cream, warm yellow, deep brown.

## Legendary tier

### knight-forgot-quest
> [STYLE] portrait of a tired person in worn-in armor or armor-coded clothing (leather jacket, layered scarf, boots) standing on a long empty road at sunset, distant hills, a small dog at their feet that they have clearly adopted along the way. They look at the horizon, not the camera. Earnest, not performative. Color palette: warm gold, dusty blue, leather brown.

## Cursed tier

### sentient-roomba
> [STYLE] photograph of an actual Roomba (or Roomba-like robot vacuum) stopped at an angle in a dimly-lit hallway at night, one corner slightly dusty, single LED light blinking. The framing should make the Roomba feel like a small lonely creature, not a product. No human in shot. Color palette: deep charcoal, soft purple LED glow, scuffed beige floor.

### last-pringle
> [STYLE] still life inside a Pringles can, top-down view through the open lid, single broken Pringle resting at the bottom on a small bed of crumbs, the inside of the can lit dimly. Composition should feel like a tiny dramatic landscape. Color palette: kraft brown, pale yellow, cream.

### loved-knife
> [STYLE] still life of a single old kitchen knife resting on a worn wooden cutting board in a quiet kitchen, soft morning light, slight scratches on the blade, a wear-mark on the wooden handle where a thumb has rested for years. No food. No hands. Just the knife and the board. Color palette: deep walnut, brushed steel, warm cream.

---

## After generation

1. Save each as `public/characters/<slug>.jpg` (lowercase, exact slug from the character's TS file).
2. Open the result page for any character — the photo should appear automatically.
3. If a photo is missing, the page falls back to the generated SVG; no broken-image icon will show.
