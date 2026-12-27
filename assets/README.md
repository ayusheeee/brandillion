# Brandillion illustrated assets

This folder is where the real watercolour-storybook artwork goes. Nothing in the app draws fake buildings/characters in CSS or SVG — every file below is read by `js/assets.js` / `js/environment.js`, and until a file exists, that slot shows a labeled placeholder box (dashed border, filename, expected size) instead of broken art or a CSS stand-in.

Art direction: traditional hand-painted watercolour, visible paper grain, slightly imperfect pencil-ish outlines, muted/dusty palette (sky blue, teal, terracotta, dusty rose, sage, butter yellow, cream, soft brown, ochre). See the reference images this was briefed from for texture and composition — not for specific characters or scenes to copy.

Drop files in here with these **exact filenames** (case-sensitive) and the app will pick them up automatically on reload — no code changes needed.

## Backdrop (1 file)

| File | Size (px) | Format | Depicts |
|---|---|---|---|
| `backdrop-sky.jpg` | 1920×600 | JPG (opaque) | Watercolour sky with distant rooftops along the bottom edge. No clouds baked in — those are separate (below) so they can drift independently. No storefronts. |

## Clouds (2 files, transparent)

| File | Size | Depicts |
|---|---|---|
| `cloud-1.png` | 300×130 | One soft, irregular watercolour cloud. |
| `cloud-2.png` | 240×100 | A second, smaller cloud for variety. |

## Street (1 file)

| File | Size | Depicts |
|---|---|---|
| `street-ground.png` | 1920×260 | Cobblestone street + sidewalk, watercolour, sits in front of the storefronts' base. Rendered with `object-fit: cover` at full viewport width — it does NOT tile/repeat, so no need for seamless left/right edges. It does overlap the bottom ~6% of each storefront, so give its top edge a soft/irregular painted fade rather than a hard straight line. |

## Paper grain overlay (1 file, optional but recommended)

| File | Size | Depicts |
|---|---|---|
| `paper-grain.png` | 512×512 | Tileable, mostly-transparent paper/grain texture, laid over the whole scene at low opacity to unify everything with one consistent hand-painted feel. |

## Storefronts — one per round location, same canvas size (6 files, transparent)

All six share **820×640** so swapping which one is "active" never shifts layout. Each should feel like its own original shop on the same street — distinct awning colour, sign, window display — not a reskinned template.

| File | Location | Mood / details |
|---|---|---|
| `storefront-beauty.png` | Beauty Boulevard | Perfumery/cosmetics shop. Dusty-rose awning, hand-painted sign, bottles/jars in the window. |
| `storefront-gadget.png` | Gadget Corner | Small electronics/repair shop. Muted teal awning, devices and wires in the window, a bit more workshop-cluttered. |
| `storefront-fashion.png` | Fashion Avenue | Clothing boutique. Terracotta or ochre awning, a dressed mannequin or garments in the window. |
| `storefront-food.png` | The Food Court | Bakery/cafe. Butter-yellow striped awning, pastries/cups visible in the window. |
| `storefront-sports.png` | Sports Square | Sporting-goods shop. Sage-green awning, balls/rackets/shoes in the window. |
| `storefront-boutique.png` | The Grand Boutique | The grandest shop on the street. Dusty rose + ochre trim, tallest facade, a handbag or jewellery displayed. |

## Characters (6 files, transparent)

| File | Size | Depicts |
|---|---|---|
| `character-shopkeeper.png` | 160×220 | A shopkeeper standing near a doorway. Static is fine. |
| `character-walker-1.png` | 140×220 | A pedestrian, side profile, mid-stride (used in a slow walk loop). |
| `character-walker-2.png` | 140×220 | A second, distinct pedestrian for variety. |
| `character-cyclist.png` | 200×160 | A person riding a bicycle, side profile — appears occasionally, not continuously. |
| `bird-1.png` | 60×40 | A bird in flight, simple side silhouette. |
| `bird-2.png` | 54×36 | A second bird for variety. |

## Notes for whoever/whatever generates these

- Every file must have a **transparent background** except `backdrop-sky.jpg` and `street-ground.png`, which are full-bleed.
- Keep all six storefronts visually related (same linework weight, same light source/shadow direction, same palette family) so the street reads as one illustrated world, not six unrelated images.
- This manifest is the single source of truth (`js/assets.js`) — if you add or rename a file here, update that module too.
