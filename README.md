# Vocab Coach

English vocabulary for B2 to C1 and beyond, for German speakers. **Open the app: https://leanderwalter.github.io/vocab-coach/**

- 1,473 words, idioms and phrasal verbs in 10 topics, with plain-English meaning, German, usage, word partners and examples
- 200 phrases native speakers use ("We're all in the same boat"), mixed into the daily practice
- Practice the daily mix or tap one topic
- 435 usage patterns: which preposition or verb form comes next, with three practice sentences each
- Spaced repetition with FSRS-6, a daily limit and at most two repeats on the same day
- Pronunciation with the voices on your device, American or British
- Installs on the phone, works offline, syncs between devices through a private gist

## On the phone
Open the link. iPhone: Share → *Add to Home Screen*. Android: menu → *Install app*. Then open the installed app and connect sync under the icon at the top right. (On an iPhone the installed app keeps its own storage, so connect sync there and not in Safari.)

## Structure
```
cards/   word list, pattern list, finished cards (JSON), GUIDE.md for writing new ones
src/     core.js (scheduler, plan, streak, merge), app.js, phrases.js, style.css, page.html, sw.js
tools/   word list -> ids, card checks, icons
tests/   node --test tests/*.test.js
docs/    built site, served by GitHub Pages
```
After any change: `python3 build.py`. It refuses to build if a card is incomplete. For new words: add them to `cards/wordlist.txt`, run `python3 tools/words.py`, write the cards as described in `cards/GUIDE.md`, build. Keep existing ids, progress is stored under them.

The cards were written by Claude and checked by script; American pronunciations were compared with the CMU Pronouncing Dictionary. They can still contain mistakes: every card has a link to report one.
