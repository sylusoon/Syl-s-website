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

## Always change Chinese and English together

Every change to the site's text is made in both languages, in the same change. The English
must be a translation that is 信、达、雅 (faithful, fluent, elegant):

- Faithful: keep the full meaning. Add no facts, drop none, and keep every number and name.
- Fluent: it reads as if written in English, not word for word from the Chinese.
- Elegant: match the tone and rhythm of the original, above all in titles and short lines.

Exceptions, by Sylvia's choice:

- The link home reads "Back to Syl’s Universe" on every page in both languages. Do not translate it.
- The Obscura artist statement (`#/lens/obscura`) shows its English text in both languages. The
  link to it, the page's subtitle and the way back are still translated.

If Sylvia gives only one language, write the other and show it to her to check.

## Shipping

- Changes go to a Vercel preview first. Merging into `live` deploys sylusoon.com, so only
  merge when Sylvia says to ship.

## Visit log

`src/analytics.js` posts one entry per browser tab to `api/visit.js`, which stores the IP address in a private
Vercel Blob store. Sylvia reads it at `/visits` with the password in the `VISITS_PASSWORD` variable on Vercel.
`api/purge.js` deletes entries after 90 days; the note on the Connect page says so, so change both together.
