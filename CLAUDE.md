# Project rules for sylusoon.com

## Never break a word across lines (Chinese and English)

Every piece of text on the site must wrap only between whole words. A word is never
split across two lines, in Chinese or in English. This applies to every page, title,
caption, list and button, now and in all future changes.

- English: keep `hyphens:none` (never `auto`), and never use `overflow-wrap:anywhere`,
  `word-break:break-all` or `word-break:break-word`. Use `&nbsp;` to keep short
  units together (numbers with their unit, names).
- Chinese: run text through `seg()` in `src/app.js`, which wraps each multi-character
  word in `<span class="nw">` so the browser cannot split it. For words the segmenter
  gets wrong, join the characters with U+2060 (word joiner), as the `KEEP` list in
  `src/music.js` does. Do not use `word-break:keep-all` on justified text (it causes
  huge gaps); left-align instead.
- Check every text change with screenshots at 1280px and 390px wide, in both EN and 中.

## Always update both languages

Every change to the site's text is made in English and in Chinese at the same time; never
ship one language without the other. English translations must meet the standard of 信达雅:
faithful to the meaning, clear to read, and elegant in style. Translate the sense and the
voice, not word by word.

## Shipping

- Changes go to a Vercel preview first. Merging into `live` deploys sylusoon.com, so only
  merge when Sylvia says to ship.
