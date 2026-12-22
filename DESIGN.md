# Design notes

## Idea

The site brings operad's desktop and iPhone design system straight to the web: **one calm sheet of paper (`sheet`, 20px radius, 1px `edge`) resting on a quiet `ground`**, with depth drawn by hairline rings and small tone steps instead of loud colour blocks or shadows. Colour appears only for what is happening now (`now` / `step` / `ok` / `err`).

- **Typography.** Self-hosted OFL `Newsreader` for editorial titles (and reading prose in the paper themes), `Geist` for interface and body text, and `JetBrains Mono` for task IDs (`261221-a4f2`), commands, and config — with PingFang SC / Songti SC / Noto fallbacks for Chinese and zero external requests.
- **Four built-in themes.** Follows system `prefers-color-scheme` automatically (`Light` and `Dark`) and offers a four-swatch theme switcher (`Light`, `Dark`, `Paper`, `Paper dark`) matching `Settings > Theme`, paired with theme-matched real native screenshots of the new macOS and iPhone apps.
- **Focused hero.** Short `Newsreader` title, one short line below it, two buttons (`Run from source`, `Read the manual`), and one theme-matched desktop Inbox screenshot directly beneath — nothing else crowding the fold.
- **Real product, exact words.** Every app label, state (`Queued`, `Working`, `Pending`, `Done`, `Closed`), step (`Code`, `Checks`, `Review`, `Merge`), filter (`Active`, `Done`, `Closed`, `Scheduled`), and action (`Done`, `Run checks again`, `Done anyway`) follows ADR 0002 D2 in both English and Simplified Chinese. Supported agents listed are Claude Code, Codex, pi, Grok and agy (Antigravity). The interactive Tasks well demonstrates both normal acceptance and the confirmation guard when checks fail.
- **New mark in the app palette.** Redesigned from the rooted 6-node operad composition tree (kept from the app icon and wordmark) with every old blue-violet colour (`#5672b3`, `#292d65`) removed. Built on grounded dark tiles from `desktop/design/system/tokens.json` so the mark holds crisp visual weight on both light and dark surfaces:
  - **Light**: `pri` charcoal tile (`#1A1A1E`), concentric ripples (`#222228` / `#282830`), `weak` upper leaves (`#9D9DA7`), `onpri` primary tree and root ring (`#FFFFFF`), and a single `now` root core (`#8FAEF0`), with no outer stroke.
  - **Dark**: elevated `lift` graphite tile (`#212126`), concentric ripples (`#282830` / `#32323C`), `weak` upper leaves (`#9D9DA7`), `ink` primary tree and root ring (`#EDEDF0`), and a single `now` root core (`#8FAEF0`), with no outer stroke.
  - **Live site themes**: `favicon.svg` switches Light/Dark via `prefers-color-scheme`, and the inline header/footer mark also adapts to Paper (`#2B2722` espresso tile / `#FBF8F2` tree / `#D08A63` root core) and Paper dark (`#28231D` tile / `#E8E0D4` tree / `#D08A63` root core).
- **Coming-soon manual pages.** Old v0.6 generated manual pages (`docs/*`, `zh/docs/*`) and `docs-zh/` sources are removed until the new manual exists. Every Docs link points to `docs/index.html` ("The manual is coming soon.") or `zh/docs/index.html` ("手册即将上线。"), rendered in the same sheet-on-ground design with theme switching.
- **Zero tracking, no build step.** Plain HTML, CSS, and one small progressive-enhancement script (`board.js`). Old 0.6.x DMG links and analytics beacons are removed.

## New mark at 16, 32, and 512 px

Light and dark renders of `favicon.svg` at 16×16, 32×32, and 512×512 px (in `screenshots/`, gitignored):

| Size | Light | Dark |
|---|---|---|
| 16 × 16 px | `screenshots/mark-light-16.png` | `screenshots/mark-dark-16.png` |
| 32 × 32 px | `screenshots/mark-light-32.png` | `screenshots/mark-dark-32.png` |
| 512 × 512 px | `screenshots/mark-light-512.png` | `screenshots/mark-dark-512.png` |
| Side-by-side specimen | `screenshots/mark-specimen-light.png` | `screenshots/mark-specimen-dark.png` |

![New operad mark in Light theme at 512, 32, and 16 px](screenshots/mark-specimen-light.png)
![New operad mark in Dark theme at 512, 32, and 16 px](screenshots/mark-specimen-dark.png)

### Paper and Paper dark edition (`favicon-paper.svg`)

Built from the `paper` and `paper-dark` tokens (`#2B2722` espresso / `#28231D` dark walnut tile, `#FBF8F2` / `#E8E0D4` warm cream tree, `#AC9E8B` upper leaves, `#D08A63` copper-russet root core, no outer stroke), plus a `paper` terracotta russet (`#9A4A2B` `pri` tile, `#FFFAF4` tree, `#E3B34F` ochre core) alternative:

| Size | Paper | Paper dark | Paper (russet) |
|---|---|---|---|
| 16 × 16 px | `screenshots/mark-paper-16.png` | `screenshots/mark-paper-dark-16.png` | `screenshots/mark-paper-russet-16.png` |
| 32 × 32 px | `screenshots/mark-paper-32.png` | `screenshots/mark-paper-dark-32.png` | `screenshots/mark-paper-russet-32.png` |
| 512 × 512 px | `screenshots/mark-paper-512.png` | `screenshots/mark-paper-dark-512.png` | `screenshots/mark-paper-russet-512.png` |
| Specimen | `screenshots/mark-specimen-paper.png` | `screenshots/mark-specimen-paper-dark.png` | `screenshots/mark-specimen-paper-russet.png` |

![New operad mark in Paper theme at 512, 32, and 16 px](screenshots/mark-specimen-paper.png)
![New operad mark in Paper dark theme at 512, 32, and 16 px](screenshots/mark-specimen-paper-dark.png)
![New operad mark in Paper russet at 512, 32, and 16 px](screenshots/mark-specimen-paper-russet.png)

## App icons in four looks (`app-icons/`)

Four selectable app icons matching the desktop and iPhone themes (`light`, `dark`, `paper`, `paper-dark`). Each folder contains the full-bleed vector source (`icon.svg`), the iPhone icon (`AppIcon-1024.png`: 1024×1024, full square, opaque RGB, no transparency), and the macOS icon (`AppIcon-macos-1024.png`: 1024×1024, Apple's continuous rounded square with 824×824 body, 100 px margin, and Apple drop shadow, generated with the same algorithm as `desktop/scripts/macos-icon.ts`):

| Look | Palette (`tokens.json`) | Source SVG | iPhone (1024 px opaque) | macOS (1024 px shaped) | 512 px preview |
|---|---|---|---|---|---|
| `light` | `#E7E7EC` stone · `#1A1A1E` ink · `#35569E` now | `app-icons/light/icon.svg` | `app-icons/light/AppIcon-1024.png` | `app-icons/light/AppIcon-macos-1024.png` | `screenshots/app-icon-light-512.png` |
| `dark` | `#1A1A1E` charcoal · `#EDEDF0` ink · `#8FAEF0` now | `app-icons/dark/icon.svg` | `app-icons/dark/AppIcon-1024.png` | `app-icons/dark/AppIcon-macos-1024.png` | `screenshots/app-icon-dark-512.png` |
| `paper` | `#E7DFD2` paper · `#2B2722` ink · `#9A4A2B` now | `app-icons/paper/icon.svg` | `app-icons/paper/AppIcon-1024.png` | `app-icons/paper/AppIcon-macos-1024.png` | `screenshots/app-icon-paper-512.png` |
| `paper-dark` | `#231E19` espresso · `#E8E0D4` ink · `#D08A63` now | `app-icons/paper-dark/icon.svg` | `app-icons/paper-dark/AppIcon-1024.png` | `app-icons/paper-dark/AppIcon-macos-1024.png` | `screenshots/app-icon-paper-dark-512.png` |

![All four operad app icons at 512 px: light, dark, paper, and paper-dark](screenshots/app-icons-four-512.png)

| Light (512 px) | Dark (512 px) | Paper (512 px) | Paper dark (512 px) |
|---|---|---|---|
| ![Light 512 px](screenshots/app-icon-light-512.png) | ![Dark 512 px](screenshots/app-icon-dark-512.png) | ![Paper 512 px](screenshots/app-icon-paper-512.png) | ![Paper dark 512 px](screenshots/app-icon-paper-dark-512.png) |

## Preview

```sh
bunx serve .
```

Then open the local URL printed by `serve` (e.g. `/` for English, `/zh/` for Chinese, `/docs/` or `/zh/docs/` for Docs).

## Verification screenshots

Captured in headless Chrome at desktop (1440px) and phone (390px) widths (in `screenshots/`, gitignored):

- `screenshots/en-hero-light.png` — English desktop above the fold (1440×900), Light theme
- `screenshots/en-hero-dark.png` — English desktop above the fold (1440×900), Dark theme
- `screenshots/en-hero-paper.png` — English desktop above the fold (1440×900), Paper theme
- `screenshots/zh-hero-light.png` — Chinese desktop above the fold (1440×900), Light theme
- `screenshots/zh-hero-dark.png` — Chinese desktop above the fold (1440×900), Dark theme
- `screenshots/en-desktop-light.png` — English desktop full page, Light theme
- `screenshots/en-desktop-dark.png` — English desktop full page, Dark theme
- `screenshots/en-desktop-paper.png` — English desktop full page, Paper theme
- `screenshots/en-phone-light.png` — English phone (390px) full page, Light theme
- `screenshots/en-phone-dark.png` — English phone (390px) full page, Dark theme
- `screenshots/zh-desktop-light.png` — Chinese desktop full page, Light theme
- `screenshots/zh-desktop-dark.png` — Chinese desktop full page, Dark theme
- `screenshots/zh-phone-light.png` — Chinese phone (390px) full page, Light theme
- `screenshots/docs-desktop-light.png` — English Docs coming-soon page, Light theme
- `screenshots/docs-desktop-dark.png` — English Docs coming-soon page, Dark theme
- `screenshots/docs-zh-desktop-light.png` — Chinese Docs coming-soon page, Light theme
- `screenshots/docs-phone-light.png` — English Docs coming-soon page (390px), Light theme

Real native app screenshots (committed in `media/`, captured from the new macOS and iOS Native Shell apps against a fake server):

- `media/desktop-inbox-light.png`, `media/desktop-inbox-dark.png`, `media/desktop-inbox-paper.png`, `media/desktop-inbox-paper-dark.png`
- `media/desktop-inbox-zh-light.png`, `media/desktop-inbox-zh-dark.png`
- `media/desktop-wiki-light.png`, `media/desktop-wiki-dark.png`, `media/desktop-wiki-zh-light.png`, `media/desktop-wiki-zh-dark.png`
- `media/phone-inbox-light.png`, `media/phone-inbox-dark.png`, `media/phone-inbox-paper.png`, `media/phone-inbox-zh-light.png`, `media/phone-inbox-zh-dark.png`

## Rebuilding the manual

Once the new `docs/user/` exists in the operad repository, check translations and rebuild the static manual pages by passing the source folder (or setting `OPERAD_DOCS`):

```sh
node scripts/check-docs-zh.mjs /path/to/operad/docs/user
node scripts/build-docs.mjs /path/to/operad/docs/user
```
