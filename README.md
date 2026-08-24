# Algo Adda — Sorting & Searching, step by step

Astro site where you type in your own array and press **Next** to walk an algorithm one
move at a time. **Hootie**, the bespectacled owl, stands over the array — she walks to
whichever index the algorithm is looking at and explains the reason for every move.

Available in **English** and **Hinglish**, in **light** and **dark**.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site → dist/  (also regenerates preview.html)
```

Nothing to install? Open **`preview.html`** in a browser — the whole app, both languages
included, is inlined into that one file.

## Languages

Astro's built-in i18n routing (`astro.config.mjs`) with `prefixDefaultLocale`, so every
page is served under a locale prefix:

```
/en/  /en/sorting  /en/sorting/bubble  /en/searching/binary
/hi/  /hi/sorting  /hi/sorting/bubble  /hi/searching/binary
```

`/` is a small forwarding page that honours the visitor's remembered choice, then their
browser language, then falls back to English.

Text lives in typed dictionaries under `src/i18n/`:

- `en.ts` is the **source of truth**. It exports `Dict = typeof en`.
- `hi.ts` is declared `const hi: Dict`, so a missing or misspelled key — or a parameter
  list that does not match — is a **compile error**, not a silent blank on the page.
- `npm run typecheck` verifies it.

Nothing in the algorithms knows about language. `engine.js` emits narration as
`{ k, p }` — a dictionary key plus its parameters — and the renderer resolves it:

```js
push({ say: S('bubble.compare', a[j], a[j + 1]), ... })
// en → "5 and 3 — compare the two."
// hi → "5 aur 3 — dono ko compare karo."
```

## Theme

Light/dark toggle in the top bar, remembered in `localStorage`. An inline script in
`BaseLayout.astro` sets the theme before first paint, so there is no flash. Every colour
in `global.css` is a custom property defined in the `:root` / `:root[data-theme="light"]`
blocks — a new theme only has to redefine that one block.

## Sound

Everything is synthesised with WebAudio (`sound.js`), so there are no audio files and the
offline `preview.html` keeps working. Two independent switches, **both off by default**
and remembered:

- 🔊 **effects** — a cue per frame: compare, swap, write, lock, found, and Hootie's hoot
- 🎵 **music** — a slow A-minor pentatonic wander

Nothing plays until the visitor has actually interacted with the page.

## Structure

```
src/i18n/en.ts          # English + the Dict type
src/i18n/hi.ts          # Hinglish, typed against Dict
src/i18n/index.ts       # locale registry, href()/swapLang() helpers
src/scripts/engine.js   # all 8 algorithms → frames. Zero DOM, zero language.
src/scripts/meta.js     # slug, kind, emoji, complexity (language-neutral)
src/scripts/ui.js       # renderer + player
src/scripts/pet.js      # Hootie's SVG, one face per mood
src/scripts/sound.js    # WebAudio cues + ambient music
src/scripts/theme.js    # light/dark preference
src/scripts/chrome.js   # top-bar wiring
src/pages/[lang]/...    # every route, generated for both locales
build-preview.mjs       # esbuild → single-file preview.html
```

## Adding an algorithm

1. Write a function in `engine.js` returning **frames**. One frame = one Next press:
   `{ array, compare, swap, write, sorted, active, pivot, cursor, pointers, found, hole,
   hold, temp, stale, say, tag, line, mood, stats }` — fill in only what you need.
   Narration goes through `S('yourAlgo.someKey', ...params)`.
2. Register it in `RUN`.
3. Add the language-neutral entry to `META` in `meta.js` (`kind`, `emoji`, complexity).
4. Add `algo.yourAlgo` and `say.yourAlgo` to **`en.ts`** — TypeScript will then tell you
   exactly what is missing from `hi.ts`.

The pages build themselves from `META`; you do not touch the UI.

## Hootie's moods

`idle · think · ok · alert · swap · happy · sad` — set `mood` on a frame and her face,
brows, beak and wings change. Click her (or press <kbd>P</kbd>) for a hoot and a tip.

## Input

Numbers, single letters, or whole words — up to 14 elements, comma or space separated.
Text sorts case-insensitively, so `Banana` and `apple` order the way a reader expects.
Bar heights come from each value's **rank**, which is why words chart as neatly as numbers.
