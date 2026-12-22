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

Then open the address it prints. `index.html` and `zh/index.html` follow the
system's light or dark appearance and include a swatch switcher for all four
operad themes (`Light`, `Dark`, `Paper`, `Paper dark`).

## Files

- `index.html` — the English landing page
- `zh/index.html` — the Simplified Chinese landing page, served at `/zh/`
- `style.css` — design tokens from operad's `desktop/design/system/tokens.json` (four themes), self-hosted fonts, and landing layout
- `docs.css` — manual styles sharing `style.css`'s tokens and sheet layout
- `board.js` — theme switcher, desktop screenshot view tabs (Inbox / Wiki), and the interactive Tasks well
- `fonts/` — self-hosted `Geist`, `Newsreader`, and `JetBrains Mono` font files with their OFL licenses
- `media/` — real screenshots of the new macOS desktop app (Inbox and Wiki) and iPhone app taken against their view tests' fake server, in light, dark, paper, and Chinese variants
- `favicon.svg` — vector icon derived from the new operad app icon
- `og.png` — social preview image (1200×630)
- `docs/` and `zh/docs/` — generated user manual pages (kept from the earlier manual until the new `docs/user/` is ready; styled by `docs.css`)
- `docs-zh/` — Chinese manual Markdown sources (see `docs-zh/README.md`)
- `scripts/build-docs.mjs` — compiles a `docs/user/` folder (and `docs-zh/`) into `docs/` and `zh/docs/`, and rewrites `sitemap.xml` and `llms.txt`
- `scripts/check-docs-zh.mjs` — checks that `docs-zh/*.md` matches the structure of the English `docs/user/` pages
- `robots.txt`, `sitemap.xml`, `llms.txt` — crawler and agent metadata for `https://operad.io`

## Rebuilding the manual

Both docs scripts require the path to the English manual folder (either as an
argument or via `OPERAD_DOCS`; they do not hard-code `../operad/docs/user`):

```sh
node scripts/check-docs-zh.mjs /path/to/operad/docs/user
node scripts/build-docs.mjs /path/to/operad/docs/user
```
