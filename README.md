# SKADIS 3.0 Planner

Interactive layout calculator for the **IKEA SKADIS Modular Pegboard 3.0** — a 3D-printable modular pegboard system by [AdamKozakGrafika](https://makerworld.com/ru/models/2572477-ikea-skadis-modular-pegboard-3-0).

🔗 **[Open Planner →](https://havan.github.io/SKADIS.3.0-planer/)**

> This fork of [deart2k/SKADIS.3.0-planer](https://github.com/deart2k/SKADIS.3.0-planer) combines features from several other forks, kept as a single offline HTML file:
> [sergey12313](https://github.com/sergey12313/SKADIS.3.0-planer) (filament colours, symmetric layouts, config export/import, RU),
> [Ttawannn](https://github.com/Ttawannn/SKADIS.3.0-planer) (manual mount points, connector modes, tooltips),
> [aproxis](https://github.com/aproxis/SKADIS.3.0-planer) (connector test fixtures),
> [marchershey](https://github.com/marchershey/SKADIS.3.0-planer) (keyboard resizing, sidebar scrolling),
> [nerdherder03](https://github.com/nerdherder03/SKADIS.3.0-planer) (printer bed naming, max part size) and
> [lekogm](https://github.com/lekogm/SKADIS.3.0-planer) (mm/inch input, wall sections, print tracking, filament estimate, Bambu presets).
> `main` tracks upstream; this branch (`havan-main`) is the published version.

---

## What it does

- **Board layout** — visual front view of your board with all module types color-coded, mirror-symmetric around the board centre
- **Wall mounting** — rear view showing bracket placement
- **Parts catalog** — every part with exact Bambu Studio plate number
- **Print list** — complete bill of materials, auto-calculated for your board size
- **Interactive highlights** — hover a part in the list to highlight it on the board, and vice versa
- 🆕 **Panel size exclusions & priorities** *(added 2026-11-15)* — exclude sizes your printer can't handle, or star sizes you already have so the layout tries to use them
- 🆕 **Filament colors** *(added 2026-11-15)* — paint every panel with a filament color, build a palette, use symmetric colour presets; saved in the config
- 🆕 **Config export / import** *(added 2026-11-15)* — save the whole plan (variant, board size, mount spacing and row count, all exclusions, colours) to a JSON file and load it back later or on another device
- 🆕 **Mount exclusions** *(added 2026-04-11)* — skip individual mount points, whole rows, or whole columns (e.g. when a wire runs behind that part of the wall)
- 🆕 **Manual mount points** — click any grid intersection to add a mount point, or remove an automatic one
- 🆕 **Keyboard resizing** *(added 2026-09-20)* — resize the board with the arrow keys from anywhere on the page; the `⌨` button in the header shows the mapping
- 🆕 **Brick pattern** — stagger the panel rows like a brick wall so vertical seams don't line up
- 🆕 **Drag to resize** — drag the right edge, bottom edge or corner of the board; mount point changes are kept where they still fit, with Undo if any are dropped
- 🆕 **Typed values** — every slider has a text field next to it; type a value, or use `↑` `↓` in the field
- 🆕 **Three-column layout** — setup on the left (collapsible groups), the board in the middle sized to fit the screen, totals and the print list on the right
- 🆕 **Imperial / metric input** — type the board size in millimetres or inches; it is rounded to the nearest 40mm cell and the difference is shown
- 🆕 **Wall sections** — plan several wall areas in one project; totals, print list and catalog combine them
- 🆕 **Filament estimate** — grams and spools per painted colour; Bambu Lab filament presets for the palette
- 🆕 **Print tracking** — mark each plate as sent to the printer or printed; progress shows in the print list and on the board
- 🆕 **Connector modes & tooltips** — connectors are placed only where the model has sockets; choose *Corners only* or *All points*; hover mount points and connectors on the board for details

## How to use

1. Choose your **printer bed size** — Mini, Standard, or XL (see below), and optionally lower the **max part size** width/height
2. Set board **width** and **height**: type a size in **mm** or **in** (toggle next to *Board size*), drag the sliders or the board's edges, or use the arrow keys — `←` `→` for width, `↑` `↓` for height, one 40mm cell per step
3. Add **wall sections** if your project spans several wall areas
4. In **Panel sizes**, click any size your printer can't handle to exclude it (see below)
5. Set **horizontal mount spacing** and choose the **number of interior vertical mount rows**; top and bottom rows stay fixed
6. Switch between **Board layout**, **Wall mounting**, **Parts catalog** and **Filament colors** tabs
7. Paint panels with filament colours in **Filament colors** (or apply a preset)
8. Use the **Print list** in the right column as your shopping/printing checklist; **Export / Import** in the header save or load the whole plan
9. Use **Configuration → Export / Import** to save or restore the whole plan
10. Toggle **RU / EN** in the top-right corner to switch language (the first visit follows the browser locale)
11. Toggle **☀ / ☾** to switch between dark and light themes

## Printer bed size

The 3D model comes in three package variants for different printer build plate sizes. The planner supports all three — switch via the **Printer bed size** selector in the *Printer* group at the top of the left column.

| Variant | Max module size | Build plate | Module file | Plates |
|---|---|---|---|---|
| **Mini** | 160×160mm (4×4 cells) | ~180×180mm | `mini_comp.3mf` | 27 plates |
| **Standard** | 240×240mm (6×6 cells) | ~260×260mm | `standard_comp.3mf` | 27 plates |
| **XL** | 320×320mm (8×8 cells) | ~350×350mm | `XL_comp.3mf` | 35 plates |

Standard includes all mini plates (for modules ≤160mm) plus larger sizes. XL includes mini + standard + extra-large sizes.

### Panel pattern: grid or brick 🆕

**Grid** (default) uses the same rows and columns across the whole board: every vertical seam runs straight from top to bottom, and the layout is mirror-symmetric both ways.

**Brick** (*Board → Panel pattern*) staggers the rows. Rows without brackets are tiled on their own so that their vertical seams avoid the seams of the rows (or border modules) above and below, like a brick wall. Long straight seams act as hinges held only by connectors; staggering them should make the board stiffer. Rows that hold brackets keep their bracket positions, and the border modules are unchanged. Panels can now span the mount columns between bracket rows, so brick layouts often need *fewer* panels than grid, but more connectors (every T-junction is a module corner). Brick layouts are symmetric left–right only.

**Largest parts (may break symmetry)** — checkbox under the pattern, works with both patterns. By default each stretch between brackets is tiled as a mirror image (e.g. 80 + 200 + 80). With this option the planner uses the fewest, largest panels even if the board is no longer symmetric (e.g. 240 + 120), for widths and heights. In brick mode equal rows alternate sides (240 + 120, then 120 + 240). The 40 mm edge strip always stays: the model's edge modules (side 40 × N, top/bottom N × 40) are the only parts with a closed outer edge.

### Units & wall sections 🆕

The layout always works in 40mm SKADIS cells. Use the **mm / in** toggle next to *Board size* to type sizes in millimetres or inches: the typed size is rounded to the nearest cell, and the hint below shows the printable size and how far it is from what you typed. Lengths and areas across the planner follow the selected unit; module sizes and plate data stay in mm. On first visit the unit follows the browser locale (inches for `en-US`).

**Wall sections** let one project cover several wall areas (e.g. two sides of a corner). Each wall has its own size, interior mount rows, mount point changes and filament paint; the printer bed, max part size, mount spacing, connector mode and panel size rules are shared. The front, rear and colour views show the selected wall; **Total**, the **Print list** and the **Parts catalog** add up all walls.

### Print tracking 🆕

Every row in the **Print list** has one numbered chip per plate (per part, or per connector sheet). Click a chip to mark plates 1…n as **sent to the printer**, click again to mark them **printed**; clicking a printed chip sets the printed count back to it. **Shift-click** changes only that plate. The bar above the list sums up all plates, and the board marks the matching panels green (printed ✓) or orange (sent →). Plates map to panels in board order across all wall sections. **reset** clears all progress. Progress is saved in the browser and in the exported config.

### Filament estimate & Bambu presets 🆕

**Total** shows a rough filament weight and spool count for all walls: about 4.8 g per 40×40 mm module cell, 1.5 g per connector and 11 g per bracket + distance connector, plus 10% waste. In **Filament colors**, the breakdown under the canvas lists grams, part count and 1 kg spools per painted colour. Unpainted panels and all connectors are listed together as *not painted*. Type in the **Bambu Lab filament…** box to add a named Bambu preset (PLA Basic, PLA Matte, PETG HF, ABS) to the palette.

### Max part size 🆕

**Max part size** sets the largest module the layout may use, separately for width and height (in 40mm steps, up to the set's maximum). Lower it when your bed is smaller than the set is made for — for example a bed that fits 240mm left-to-right but only 200mm front-to-back — or when you prefer more, smaller parts. Width also limits top/bottom modules, height limits side modules. When you switch bed size, a slider that was at the old maximum follows to the new one. For finer control (e.g. allow 200×240 but not 240×240) combine it with **Panel sizes** exclusions.

### Panel sizes: exclusions & priorities 🆕

> **New in 2026-11-15** — drop individual panel sizes your printer can't produce, without reducing everything else.

The **Panel sizes** panel lists every module size currently used by the layout, grouped into *Center*, *Top & bottom* and *Side*. Click a size to exclude exactly that panel — it is struck through and the planner re-tiles the board using the remaining sizes. Click it again to allow it back.

Use the **star** next to a size to make it a priority: the planner will try to adjust the mount grid and size sets so that this panel is actually used (useful when you already have some panels printed). Priorities may widen a mount span or make the layout asymmetric when that is the only way to include them; symmetry is still preferred whenever a symmetric grid can contain all priorities. A warning appears only if a priority size cannot fit at all. Excluding and prioritising the same size are mutually exclusive; **clear** resets both.

For example: a 240×200mm print bed can handle 240×200mm and 200×240mm panels, but not 240×240mm. Exclude **240×240** and the planner will re-tile that area from other sizes (for example 200×240 and 120×240) while 240×40mm top/bottom modules stay available.

Exclusions are stored in `localStorage` (`skadis-excl-sizes`) and survive board-size and variant changes. If a size becomes impossible in a smaller module set it is simply hidden until you switch back.

Technically, the layout picks per-axis module sizes whose cross-product avoids every excluded `width×height` pair. Top/bottom and side borders share the same column/row sets as the center, so seams stay aligned across the whole board.

The mount grid is built so that the spans between mounts form a palindrome around the board centre. The same vertical and horizontal cuts are used across the whole board, including rows with brackets, so panel edges and connector positions stay aligned in continuous lines. Horizontal mount spacing is set in millimetres; vertical mounting is controlled directly by the number of interior rows. **Preferred panel sizes** influence panel tiling but do not add or remove vertical mount rows. The layout does not merge neighboring panels, because each panel boundary is part of the continuous grid.

### Config export / import 🆕

> **New in 2026-11-15** — save a plan and restore it later, or move it between browsers/devices.

**Configuration → Export** downloads a `skadis-config-<width>x<height>.json` file containing:

- printer bed size (Mini / Standard / XL) and max part width/height
- printing progress
- panel pattern (grid / brick) and the largest-parts option
- display unit and every wall section (size, requested size, mount rows, mount changes, paint); the top-level size fields describe the selected wall so older versions can still read the file
- board width and height
- horizontal mount spacing and number of vertical mount rows
- mount exclusions (columns, rows, points)
- excluded panel sizes
- preferred panel sizes (★)
- filament palette, selected colour and per-panel paint assignments

**Configuration → Import** loads such a file, validates it, clamps board dimensions to the slider range and rebuilds the layout. Invalid or non-JSON files are rejected with an error message instead of changing the current plan.

### Filament colours 🆕

> **New in 2026-11-15** — plan which filament each printed panel uses.

The **Filament colors** tab shows the front view with paintable panels:

- the palette starts with eight common filament colours; use the colour picker + **Add color** to add your own and `×` on a swatch to remove it (removing a colour also clears its painted panels);
- select a colour and **click or drag** over panels to paint them; **Erase** removes paint, **Clear paint** resets everything;
- panel assignments are stored as `role|x,y,width×height`, so a repaint only applies to a panel that still exists in the current layout;
- presets paint a whole symmetric scheme in one click: **Gradient**, **Rings**, **Frame**, **Checker**, **Stripes**, **Solid**. Brackets stay unpainted so the mounting points remain visible.

Colours are saved in `localStorage` (`skadis-colors`) and included in the exported config. Like all other plan data, they survive reloads.

### Plate mapping per variant

**Mini** (`mini_comp.3mf`):

| Role | Plates | Sizes |
|---|---|---|
| Standard module | 01–16 | 40–160mm combinations |
| Top & bottom | 17–20 | 40–160mm wide |
| Side | 21–24 | 40–160mm tall |
| Corner TL+BL / TR+BR | 25 / 27 | 40×40mm |
| Connector | 26 | 20×20mm, 25 per sheet |

**Standard** (`standard_comp.3mf`) — adds:

| Role | Plates | Sizes |
|---|---|---|
| Standard module | 01–20 | 200–240mm combinations |
| Top & bottom | 21–22 | 200–240mm wide |
| Side | 23–24 | 200–240mm tall |
| Corner TL+BL / TR+BR | 26 / 27 | 40×40mm |
| Connector | 25 | 20×20mm, 25 per sheet |

**XL** (`XL_comp.3mf`) — adds:

| Role | Plates | Sizes |
|---|---|---|
| Standard module | 01–28 | 280–320mm combinations |
| Top & bottom | 31–32 | 280–320mm wide |
| Side | 29–30 | 280–320mm tall |
| Corner TL+BL / TR+BR | 34 / 35 | 40×40mm |
| Connector | 33 | 20×20mm, 50 per sheet |

## Module types

The system uses four different border module types — they are not interchangeable:

| Color | Type | Description |
|---|---|---|
| 🟡 Gold | Corner module | 4 corners only, 40×40mm |
| 🟢 Green | Top & bottom module | Top and bottom borders |
| 🔵 Blue | Side module | Left and right borders |
| ⬛ Dark | Standard module | Center fill |
| 🟠 Amber hatch | Wall bracket | Replaces module at mount point |

## Wall mounting

### Mount points: exclusions & manual placement 🆕

Mount points are placed automatically from the mount spacing and row count. Pick a mode in the **Mount points** panel and click on the front view to change them:

- **Manual** — click any grid intersection to add a mount point (orange `+` on hover), or click an existing one — automatic or yours — to remove it (red `×`). User-placed points get an accent ring and are listed as chips.
- **Column** / **Row** / **Point** — skip a whole column, a whole row, or a single automatic point (e.g. where a wire or pipe runs in the wall). Click an excluded point again to bring it back.

Manual points override exclusions. Everything is persisted in `localStorage`. Changing the board size keeps these changes where they still fit (positions count from the top-left corner); if a resize removes any, a message offers **Undo**. Press *clear* to reset them yourself.

### Connectors

Connector sockets were checked against the model STLs: every module has a socket at each 40mm grid point of its edges that face other modules, and none on the board's outer edge. So connectors are only placed on **interior** grid points where two or more modules meet:

- **Corners only** (default) — only where module corners meet. Fewest parts to print.
- **All points** — every socket, also every 40mm along shared edges and at T-junctions. Stiffer board, several times more connectors.

Around brackets no separate connectors are needed: each distance connector (mounting.3mf pl. 05–07) has connector blocks built in. They are drawn as teal dots and are not counted in the print list.

Hover a mount point or connector on the front view to see its plates and which modules it joins.

### Mount parts

Each mount point uses **2 parts** from `SKADIS_modular_board_3.0_mounting.3mf`:

| Part | Plates |
|---|---|
| Corner mounts | pl. 01 |
| Side mounts | pl. 02 |
| Top & bottom mounts | pl. 03 |
| Mid board mount | pl. 04 |
| Corner module distance connector | pl. 05 |
| Side, top & bottom module distance connector | pl. 06 |
| Mid board module distance connector | pl. 07 |

## Repository layout

The planner is a **single self-contained HTML file** — no dependencies, no build step, works offline.

| File | Description |
|---|---|
| `index.html` | The planner app |
| `README.md` | This file |
| `AGENTS.md` | Developer/agent notes: architecture, invariants, testing checklist |
| `docs/edge-inset-future.md` | Postponed edge-inset feature notes |
| `tests/connector-engine.test.js` | Connector placement tests (Node, no dependencies) |
| `tests/brick-course.test.js` | Brick row tiler tests (Node, no dependencies) |
| `tests/fixtures/` | 3MF geometry sampling used to verify connector positions |

## Testing

```bash
node tests/connector-engine.test.js
node tests/brick-course.test.js
```

The test extracts `connectorNodes()` / `computeConnectors()` from `index.html` and checks them against an independent pairwise shared-edge oracle on 2,000 deterministic random tilings, plus fixed cases (single module, long seam, cross and T-junctions, bracket nodes).

`tests/fixtures/mini_connector_geometry_checks.csv` — per-plate connector footprint sampling from the Mini 3MF (224 perimeter nodes checked, 190 accept; the seam node grid steps every 40 mm). `tests/fixtures/mini_verified_plate_catalog.csv` — measured Mini plate inventory (26 module meshes plus 25 connectors on plate 26).

## 3D model

**IKEA SKADIS Modular Pegboard 3.0** by AdamKozakGrafika
→ [MakerWorld](https://makerworld.com/ru/models/2572477-ikea-skadis-modular-pegboard-3-0)

The planner references these `.3mf` files by name, but they are **not** shipped in this repository — download them from MakerWorld:

| File | Contents |
|---|---|
| `SKADIS_modular_board_3.0_mini_comp.3mf` | Mini variant modules (≤160mm) |
| `SKADIS_modular_board_3.0_standard_comp.3mf` | Standard variant modules (200–240mm) |
| `SKADIS_modular_board_3.0_XL_comp.3mf` | XL variant modules (280–320mm) |
| `SKADIS_modular_board_3.0_mounting.3mf` | Wall mounting brackets (shared across variants) |

---

*This planner is an unofficial fan-made tool and is not affiliated with IKEA or AdamKozakGrafika.*
