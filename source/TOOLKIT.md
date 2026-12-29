# Toolkit

How the code is used, for whoever builds the next house. Copy `source/`, run `npm install`, rename `ghoodles` in `plan.mjs`, `props.mjs`, `build.mjs`, `facecheck.mjs`, `walktest.mjs`, `page.html` and the package files.

## Tools

| Command | What it does |
|---|---|
| `node look.mjs list.mjs out.jpg` | draws single props on a plain background, no build needed |
| `node build.mjs --fast` | rough shadows, about 90 s |
| `node check.mjs` | limits, walk routes, overlapping faces, flicker, views too dark or burnt out, prints only problems |
| `node shots.mjs outdir views` or `extra` or `name:px,py,pz:lx,ly,lz[:fov]` | pictures, three pages at once, views live in `views.mjs` |
| `node sheet.mjs out.jpg cols width files` | many pictures in one |
| `node compare.mjs oldDir newDir out` | version 1 beside version 2 |
| `node patch.mjs show name` | prints one function, so nobody reads a whole file to change one prop |
| `node patch.mjs changes.json` | many replacements at once. Each old text must occur exactly once, otherwise nothing is written. Keeps a copy in `.bak/` |
| `node tri.mjs` | triangles per part |
| `TRI=1 node -e "import('./house.mjs').then(h=>h.make())"` | only the geometry, 3 s: triangles per building step, and where faces point the wrong way |
| `N=45 node facecheck.mjs` | the 45 largest overlaps with place and materials |

## Making things

- `sculpt.mjs`: `Sculpt` with `cap`, `ell`, `box` and `fn` (any distance function). Mesh options `cav` (darker hollows), `hot` (warm hollows), `keep` (drop triangles nobody sees). `S.hit(from, dir, reach)` finds point and normal on the form. A change in this file remakes every cached sculpt.
- `stamp(key, make, mat)`: a sculpt in any textured material, for example real wood grain or tarnished metal.
- `worm.mjs`: any worm from a line of points (`kid`, `tailBody`, `addBody`), Witty, Grandma, fez, round glasses, teeth, dumpling. A `kid` costs about 1,500 triangles on top of its `tris`, a fez 700.
- `noodles.mjs`: `strand`, `tangle` (a mound), `drape` (over a rail), `cascade` (falls along a path), `knit` (real loops on any surface), `bowl`, `stick`.
- `critters.mjs`: toad with poses and hats, rat, roach. `chair.mjs`: Witty's chair. `mort.mjs`: skull and bone hands. `bones()` in `rooms.mjs`: a whole skeleton from joint positions.
- `shell.mjs`: `tiled()` makes a curved tile roof over any rectangle, with horns at the corners. `moon()` is a round lattice window.
- `cloth.mjs`: sewn cloth. Earlier buildings have clothes, machines and robes in their own source folders.
- Steam: `puff(place, direction, width, height, strength, name)` adds a source for the web page and the json. Nothing of it is in the glb.
- `lite(share, fn, err)` thins a part. Boards and floors need err .003.
- `jit()` grows boxes 0 to 2.4 mm so beams do not share a plane.
- This house stands straight.

- `kid(key, points, r, {who})`: eight characters in `WHO` (kevin, doris, steve, little, ramona, udolf, mabel, pearl), each with own colours, belly, eyes, mouth and accessories. `sleep:true` closes the eyes. One table of looks makes a whole crowd readable.
- `fire(name, place, [[offset, height], ...])` in `props.mjs`: a fire of loose flames in two parts that breathe out of step on the page. Listed under `flames` in the json, to be replaced by particles in Unreal.
- `grandpa()`, `grandma()`: big heads with lids, wrinkles, lips. `foam()`: a pile of suds.

## Pitfalls

- Borrowed sculpts: draw them once with coloured balls at known coordinates and note where eyes, mouth and jaw are. The skull has its sockets at (±.0365, -.004, .07) and its jaw at y -.131, all times the scale. For a whole version its spectacles sat on the forehead and its jaws went through the shelf.
- `shade` returning an array is the colour itself, not a factor.
- A sheet wrapped round a box: one closed outline (`rr` in `street.mjs`), not four separate sides, and table legs 15 cm inside it.
- A light behind a sign lights its back. Put it on the side people come from.
- A door leaf is in the room when `open` has the wrong sign. Look at every door from both sides.

- `surf`: a wrong `flip` looks fine in `look.mjs` and black on the page. Floors need `flip:true`, discs (u angle, v inwards) `flip:false`. Give it a `uv` in metres. `shade` is called (u, v, p).
- Prints partly under a frame turn black: use `frame:true`. Thin things go inside `noCast`.
- Two extruded shapes on top of each other: shift the upper one 2 cm.
- A light colour missing from `LC` crashes the bake; a wrong glow name gives NaN.
- Lamps: 3 to 4 candela at 1 m is enough inside, 1.7 for door lanterns.
- See-through lace shimmers from a distance. Use `scallops()`.
- Anything that touches a leaning wall is checked in a picture taken along the wall.
- Seeing the room below through floor gaps: a dark plate under the floor.
- Walk routes: waypoints 30 cm from walls. Test the stairs all the way up early.
- Do not change files while a full build runs.
- `glowGeo(...translate(world position))` inside an `at(...)` moves the thing twice. It then lies 12 m away and nobody notices, except as green ticks in the dark.
- A light under hanging clothes burns them white. Keep lamps 80 cm away from cloth.
- Hanging things block the view: nothing longer than 75 cm on an overhead rail near a door.
- The ground that throws shadow in the bake (`build.mjs`) stops at the quay. If a building has water or a pit lower than the street, move that edge, or everything down there is black.
- A sculpt that is carved hollow: look at it once from behind and once from above. The hood had holes for a whole version.
- Something meant to be seen from the street must not lie behind a bracket or sign. Draw the line from the eye at 9 m, or shoot from there before adding detail.
- `light(..., true)` exists only on the web page. For Unreal it must be false. Compare the light count in the json with what you wrote.
- Slats side by side must not overlap, or their corners sit inside the neighbour and bake black.
- A stair hole ends where the ramp ends, not 10 cm later. The walking test falls through the gap.
- A wall below a stair must stop below the treads, in the picture and in the collision.
- `a && b` or `f() && 0` in a drawing line still draws. Delete, do not switch off.
- Never write a file back from a script without checking its length first. A whole module was lost that way.
- Folds that depend on an angle pinch to a star at the pole. Fade them out there.

## Moving parts

- `A.inPart(name, origin, 'spin' | 'swing', draw).move = {...}` makes a part of its own. It is left out of the baked shadows, gets a line under `moving` in the json, and moves in the browser. Spin: `{kind, axis, speed}` with speed in degrees per second. Swing: `{kind, axis, amp, speed, phase}`.
- `T=30 node shots.mjs ...` shows the building after 30 seconds. Check two moments, so nothing goes through a wall.
- `A.artShape(name, flat geometry, w, h)` cuts a picture to any outline: mirror, watch face, badge.
- `node compare.mjs old new prefix` prints how much of every view changed since the last version.
