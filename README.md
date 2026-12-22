# operad.io

The landing page and manual shell for operad. Plain HTML and CSS, one small
script (`board.js`), self-hosted OFL fonts (`Geist`, `Newsreader`, `JetBrains
Mono`), no build step, no tracking, and no external requests.

## Preview

```sh
bunx serve .
# or
python3 -m http.server 8000
```

Then open the address it prints. `index.html`, `zh/index.html`, `docs/`, and
`zh/docs/` follow the system's light or dark appearance and include a swatch
switcher for all four operad themes (`Light`, `Dark`, `Paper`, `Paper dark`).

## Files

- `index.html` — the English landing page
- `zh/index.html` — the Simplified Chinese landing page, served at `/zh/`
- `docs/index.html` and `zh/docs/index.html` — coming-soon manual pages until the new `docs/user/` manual is built
- `style.css` — design tokens from operad's `desktop/design/system/tokens.json` (four themes), self-hosted fonts, and landing layout
- `docs.css` — manual styles sharing `style.css`'s tokens and sheet layout, used when `scripts/build-docs.mjs` compiles the manual
- `board.js` — theme switcher and the interactive Tasks well
- `fonts/` — self-hosted `Geist`, `Newsreader`, and `JetBrains Mono` font files with their OFL licenses
- `media/` — real screenshots of the new macOS desktop app (Inbox and Wiki) and iPhone app taken against their view tests' fake server, in light, dark, paper, and Chinese variants
- `favicon.svg` — vector icon derived from the new operad app icon
- `og.png` — social preview image (1200×630)
- `scripts/build-docs.mjs` — compiles a `docs/user/` folder (and optional `docs-zh/`) into `docs/` and `zh/docs/`, and rewrites `sitemap.xml` and `llms.txt`
- `schemas/` — operad's JSON Schemas at the addresses they name (`https://operad.io/schemas/…`), written by `node scripts/copy-schemas.mjs /path/to/operad`; run it again when a schema changes
- `scripts/check-docs-zh.mjs` — checks that `docs-zh/*.md` matches the structure of the English `docs/user/` pages once Chinese translations exist
- `robots.txt`, `sitemap.xml`, `llms.txt` — crawler and agent metadata for `https://operad.io`

## Rebuilding the manual

Both docs scripts require the path to the English manual folder (either as an
argument or via `OPERAD_DOCS`; they do not hard-code `../operad/docs/user`):

```sh
node scripts/build-docs.mjs /path/to/operad/docs/user
# and once docs-zh/ exists:
node scripts/check-docs-zh.mjs /path/to/operad/docs/user
```
