# Keenwiix Lab

[Русский](readme.md) | English

**A separate client-facing site for color and type: browse by mood, check it in a real interface, leave with ready-to-use CSS.**

Live demo: https://keenwiix.github.io/keenwiix-lab/

## The problem

When a client asks to see palettes or typefaces, the answer is usually a moodboard of images: pleasant, but not usable. You cannot copy the code, there is no contrast context, and nobody knows how the colours behave in a real interface. At the same time, putting every experiment into the design system makes the system stop being strict.

## The solution

Keenwiix Lab is a separate client showroom, deliberately kept apart from the core system. The design system keeps order; the lab keeps taste and choice. The site is in Russian, uses the same quiet monochrome shell, and stays connected to the system.

## What it does

- **30 palettes with five colours each.** Eight mood filters: calm, earthy, bold, retro, digital, pastel, dark, editorial.
- **Search by name, tag and hex.** Find the right shade in a couple of keystrokes.
- **Live preview.** Click a card to apply the palette to buttons, a badge, an input and a card.
- **Copyable output.** One hex, the palette name, or the whole palette as CSS variables: `--bg`, `--surface`, `--border`, `--accent`, `--text`.
- **33 typefaces.** Sans, serif, display, mono, handwritten and accessible families — all free on Google Fonts.
- **Live input.** Type your own line and see it in every specimen; it survives filtering.
- **12 pairings.** Ready display + body combinations with a short reason for each.
- **Copy `font-family`.** Ready CSS for the chosen family.

## What is inside

| Page | Sections |
| --- | --- |
| Home | Intro, two libraries, three steps, contact |
| Palettes | Preview, filters, search, 30 palettes |
| Type | Live input, filters, search, 33 specimens, pairings |
| Contact | Direct line to Telegram |

Files: `index.html`, `palettes.html`, `type.html`, `contact.html`, `ds.css`, `lab.css`, `ds.js`, `lab.js`, `avatar.jpeg`.

## How to run

Static site, no build step. Open `index.html` locally or push the folder to a `keenwiix-lab` repository and enable GitHub Pages from `main`.

URLs after deployment:

- https://keenwiix.github.io/keenwiix-lab/
- https://keenwiix.github.io/keenwiix-lab/palettes.html
- https://keenwiix.github.io/keenwiix-lab/type.html

## Connection to the system

The design-system homepage has a `Lab` item and arrows from Tokens and Typography. Here every menu has a «Система» item and a “Back to the design system” link. The two products do not compete: one holds the canon, the other helps you choose.

## About the demo

Keenwiix Lab is a concept project. Palettes, typefaces, pairings and copy are sample content, ready to be replaced for a real client. Palette and family names stay in English as working terms.

## Contact

Telegram: [@keenwiix](https://t.me/keenwiix)

---

Built with HTML, CSS and JavaScript. No build step.
