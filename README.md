# Portfolio

My portfolio site, live at [robie1337.github.io/portfolio](https://robie1337.github.io/portfolio/). It's plain HTML and CSS on GitHub Pages, so pushing to `main` publishes it.

## What's where

| Path | What it holds |
|---|---|
| `index.html` | the homepage |
| `projects/fpga-digit-recogniser/`, `projects/photonic-duplexer/` | the two project pages |
| `research/` | the research summary |
| `files/` | documents the pages link to: the research report PDF and the duplexer's spectrum as CSV |
| `img/` | pictures, one folder per page or section |
| `css/site.css` | the site's own styles |
| `css/fonts.css`, `fonts/` | IBM Plex Sans |
| `assets/` | the layout and motion kit the pages are built on, from the design-taste-frontend skill. Change `css/site.css` instead of these files. |
| `js/charts.js` | hover readouts on the charts |
| `share.jpg` | the picture a link preview shows; each page folder has its own |
| `Rabie_Mahmoud_Resume.pdf` | the resume every page links to |

Pages below the root link with relative paths (`../../` from a project page, `../` from research), so they work under GitHub Pages' `/portfolio/` path and when opened straight from disk. The one exception is `og:image`, which has to be a full URL.

## Adding a project page

1. Copy `projects/photonic-duplexer/` to a new folder under `projects/` and rewrite what's in it. Keep the relative paths.
2. Change the `<title>`, the description and the `og:` tags. `og:image` is the full URL of the page's own `share.jpg`.
3. Add a row for it to the Projects list on the homepage, and a link in the footer's Projects column on every page.
4. Make its `share.jpg` from the page's first screen at 1440 × 900. The skill's `shoot.mjs` writes one.

## Adding a document

Put the PDF in `files/` and link to it from the page. The picture of the report's pages on the research page is drawn straight from the PDF by `report_spread()` in `tools/page_visuals.py`, so another document can be shown the same way.

## Adding pictures

- Save them as WebP in `img/<page>/`, and give every `<img>` a `width`, a `height` and an `alt`. Anything below the first screen gets `loading="lazy"`.
- Nothing goes under a picture as a caption, and headings have no small label above them.
- For a picture wider than about 800 px, add its name to `tools/responsive.py` and run it. That writes a `-800` copy, and the `<img>` lists both files in `srcset` with one of the two `sizes` values given at the top of the script.
- Team photos stay in full colour.

## Charts

`tools/charts.mjs` writes each chart into the pages between `<!-- chart:<id> -->` and `<!-- /chart:<id> -->`. It reads the JSON exports in `tools/out/`, which come from each project's own code, so run `node tools/charts.mjs` again whenever an export changes. The charts use the page's ink and signal orange (`#FF4F00`), with blue (`#1B64BE`) for a second series.

## The tools folder

`tools/` stays on my machine and isn't part of this repository (it's listed in `.git/info/exclude`). Run the exports before the scripts that read them:

| Script | Writes | Runs in |
|---|---|---|
| `research_data.py` | `tools/out/research.json` | Windows, `py -3.14` |
| `fpga_visuals.py` | the weight sheet, the digit and `tools/out/fpga_inference.json` | WSL, conda env `photonics` |
| `fpga_board1000.py` | `tools/out/fpga_board1000.json` | WSL, `python3` |
| `duplexer_visuals.py` | `img/duplexer/routes.webp`, `tools/out/design.webp` and the spectrum export | WSL, conda env `photonics` |
| `figures.py` | `img/research/network-plan.webp` | WSL, conda env `photonics` |
| `page_visuals.py` | the step pictures, the maps, the design pair and the report spread | Windows, `py -3.14` |
| `charts.mjs` | the charts in the pages and `files/duplexer-spectrum.csv` | Node |
| `responsive.py` | the `-800` copies | Windows, `py -3.14` |

The inputs that don't live in a project repository, the duplexer's field dump and the report's figures rendered from its PDF, are in `tools/sources/`. Figures I tried and left off the site are in `tools/out/unused/`.

## Checks before a push

I run the design-taste-frontend skill's checks from this folder, with `CHROME_PATH` pointing at Edge:

```sh
export CHROME_PATH="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
S=~/.claude/skills/design-taste-frontend
node $S/scripts/copy-lint.mjs index.html --kind service
node $S/assets/layout/check.mjs --url index.html --profile .taste-skill/chrome-check --sizes 1440x900,1024x768,820x1180,768x1024,390x844
node $S/scripts/perf.mjs index.html --profile .taste-skill/chrome-check --root .
node $S/scripts/gate.mjs index.html
```

A page in a subfolder needs `--root .` on `check.mjs` too. The findings the gate accepts as false, and why, are in `.taste-skill/waivers.json`.

## Credits

The projects and their results are my own work. Claude (Anthropic) designed and built this site and drafted its text from my reports and repositories. IBM Plex Sans is used under the SIL Open Font License.
