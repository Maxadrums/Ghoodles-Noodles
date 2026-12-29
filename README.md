# Ghoodles Noodles

The sketchiest noodle shop in Spectralvania, run by Witty Worm. Outside and inside, made entirely by code.

Grandma Worm knits the noodles. The two big chopsticks on the roof are her knitting needles, and the newest piece already hangs down over the eaves. Grandpa has been in the bath up there since spring. The noodles are her grandchildren, and the soup is how they travel to their new homes. A visitor finds that out one floor at a time: side effects on the door, eyes in the pot, heads to let upstairs, and a departures hall in the attic.

![Street](previews/01_street.jpg)

| Witty Worm | Grandma |
|---|---|
| ![Witty](previews/04_witty_worm.jpg) | ![Grandma](previews/08_grandma.jpg) |

| The hatch | The kitchen |
|---|---|
| ![Hatch](previews/02_serving_hatch.jpg) | ![Kitchen](previews/03_kitchen.jpg) |

| It boiled over | The rest of Grandma |
|---|---|
| ![Left side](previews/side_left.jpg) | ![Back](previews/back.jpg) |

| Grandpa, in the steamer | The fire brigade |
|---|---|
| ![Grandpa](previews/grandpa.jpg) | ![Right side](previews/pipe.jpg) |

| Health and safety | The regulars |
|---|---|
| ![Inspector](previews/05_health_and_safety.jpg) | ![Regulars](previews/06_regulars.jpg) |

## New in 1.1.0

![Version 1 on the left, version 2 on the right](previews/version_1_and_2.jpg)

- Grandpa in the steamer, with shower cap, steamed-over spectacles, foam and a duck.
- The pipe is a real knot now, and the rats' fire brigade fights the fire with soup. A neighbour toasts a dumpling over it.
- The spilled noodles are a slide with a lifeguard. In the yard the table is laid for Grandma's tail. At the hatch somebody went head first into the family portion.
- First floor: a show home, with a queue. More guests, and number 900, who has been patient.
- Health and safety: a picket line, a dishwasher with a long tongue, and the hats of six inspectors.
- Attic: a bedtime story, sleeping noodles, a porter's trolley and goodbyes.
- Eight different grandchildren, a new face for Grandma, a crosser Witty, each floor its own colour, larger signs, and flames that move on the page.

## Look at it

Open `index.html` in a browser. It is one file and works without internet.

| Control | What it does |
|---|---|
| W A S D or arrow keys | walk |
| Shift | hurry |
| drag the mouse | look around |
| double-click | lock the mouse, Esc lets go |
| G | dog view, eye at 30 cm |
| 1 to 9 and 0 | jump to a view |
| H | hide the menu |
| phone or tablet | drag on the left to walk, on the right to look |

Doors open when you come close. The needles, the kitchen fan and the flames move by themselves.

## Rooms

- **Street and hatch**: neon name made of one long noodle, whose two o's have borrowed the owner's spare glasses. Two grandchildren lean out above it, one is eating the knitting. At the counter one toad's noodle looks back at him, one got his tongue stuck, one fell in. Below is a second hatch at dog height, and a ramp leads to the front door, because the owner needs one.
- **Kitchen**: the vat with a fire under it, a porthole at dog height, and noodles that have noticed you. Witty in his chair, stirring with his tail. A wok fire, tomorrow's rats (one is pretending), flypapers, a basin that is taken, and a fan with passengers.
- **Health and safety**: the inspector, still writing his report on a flypaper for bigger flies. The cockroaches' picket line, the washing up since the opening, a soap for display only, and lost property.
- **The regulars** (first floor): the show home, the glass chute, the pot that nobody turned down, heads to let, a table for two where one guest has already moved in, and two rats sharing a noodle.
- **Grandma's** (attic): Grandma, her wool, bunk beds with names, the bedtime story, departures, postcards home, and a map of who lives where now.

Left side: the noodles pour out of a window into a bowl on wheels, with a lifeguard. Right side: the extractor pipe, tied in a knot and on fire, and the brigade. Back: the rest of Grandma, and two gentlemen about to make a mistake.

## Files

| File | What |
|---|---|
| `SM_D_ghoodles.glb` | the model, in named parts |
| `ghoodles.json` | outer size, door leaves, lights, steam points, moving parts and credits, in Unreal centimetres |
| `index.html` | the walk-through |
| `previews/` | pictures, person height and dog height |
| `source/` | the code, textures and fonts |
| `LICENSES.txt` | licences of third-party material |

## Size

Real metres, origin on the ground in the middle of the front door, street side along +x.

- The house is 7.6 m deep and 6.2 m wide at the walls. The tips of the needles are at 15.0 m.
- With the flood bowl, tail, yard and fire brigade it takes x −12.7 to 2.4 m, z −5.0 to 7.8 m.
- Floors are level at 0.17, 3.30 and 6.20 m. The front door opening is 1.10 m wide and 2.28 m high, with a ramp.
- 1,372,032 triangles, 13 materials, 40 lights, 59.2 MB.

## For Unreal

- `SM_D_ghoodles` is fixed. `_door` and `_door2` have their origin on the hinge. `_sign` (neon) and `_fx` (glass) are separate parts. `_col` is the simple collision mesh, with ramps on the stairs.
- `open_degrees` in `ghoodles.json` is the yaw to use in Unreal. In glTF viewers the same turn has the opposite sign.
- **Steam is not in the model.** `steam` in `ghoodles.json` lists each source with place, direction, width, height and strength, ready for a particle system.
- **Fires** are listed under `flames` in `ghoodles.json` with place, height and radius. Each is two parts (`_fire_vat1`, `_fire_vat2` and so on) that look right standing still. Hide them if you use particles.
- **Moving parts** are listed under `moving` in `ghoodles.json`. `_needle1` and `_needle2` rock a little around their own origin. `_fan` turns around its own origin. Left alone they stand in a good still pose.
- No light is baked into the model, only soft corner shadows in the vertex colours. The browser page has its own baked light.
- The uneven stones close to the walls belong to the model. The rest of the street, street lamps, sky and steam exist only on the browser page.
- Import into Unreal has not been tried yet.

## Build it again

Needs Node 22.

```
cd source
npm install
node build.mjs          # everything, a few minutes
node build.mjs --fast   # rougher shadows, about a minute
node check.mjs          # size limits, walk routes, overlapping faces, flicker, views too dark or too bright. Needs Chromium (set CHROME=path)
node look.mjs list.mjs out.jpg      # draws single props on a plain background
node patch.mjs          # shows or changes single functions safely
node tri.mjs            # triangles per part of the building
node atlas.mjs          # redraws signs and pictures
npm run previews
```

`source/TOOLKIT.md` explains the tools and the pitfalls. The house is in `shell.mjs`, the rooms in `rooms.mjs`, everything outside in `street.mjs`, worms in `worm.mjs`, noodles in `noodles.mjs`, toads, rats and cockroaches in `critters.mjs`.

## Credits

See `source/credits.json`. Characters and artwork belong to Spectralvania. Craft was studied from davethegun's buildings; none of their geometry, code or drawings are used.
