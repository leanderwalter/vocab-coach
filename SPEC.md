# Vocab Coach: how it is meant to work

## Tabs
Coach, Usage, **Practice** (middle), Phrases, Dashboard. The search icon at the top right opens all words. Settings and sync are behind the icon at the top right.

- **Practice**: today's words and phrases, one at a time. About three in ten new cards are phrases. The row of topics on top starts a session with only that topic (what is due there plus today's new cards, five more once the daily goal is reached). It counts for the day; "Mix" goes back, and a new day starts with the mix.
- **Usage**: what comes after the word (reason *for*, enjoy *doing*, discuss *nothing*). Multiple choice, plus a list to look things up.
- **Coach**: streak, today's plan, new words per day, limits, topics, one tip from your own numbers.
- **Dashboard**: week / month / 12 weeks with axis and numbers, comparison with the period before, coming reviews, status, topics.
- **Phrases**: 200 things native speakers say, grouped by situation, with search and a phrases-only session (what is due plus five new ones; counts for the day like normal practice).
- **Words** (search icon): all cards with search and filters.

Look: same visual language as the chess coach, in blue. Little text on screen; details only on tap. No CEFR levels in the app.

## Cards
Each card has: word, part of speech, topic, phonetics US + UK, meaning in plain English, German, **how to use it** (register, grammar, difference to the basic word), 2-3 typical word partners, 2 example sentences, and a **Watch out** note where German speakers go wrong (false friends such as *eventually*, prepositions, stress).

- 1,473 words in 10 topics, about 150 each: Business, Money & economy, Science, Technology, Everyday life, Entertainment & culture, Society & politics, People & feelings, Speaking & arguing, Idioms & phrasal verbs.
- 200 phrases in 8 situations, 25 each. No phonetics; similar phrases instead of word partners.
- Chosen for usefulness: words that educated speakers really use, no dictionary curiosities.
- Checks: script for duplicates, missing fields, every example marks its target; one rereading pass; American phonetics compared with the CMU dictionary. The cards are written by Claude, not taken from a dictionary, so every card has a link to report a mistake.

## Practice
- **Step 1, recognise:** English word → recall the meaning → flip → rate.
- **Step 2, produce:** once a word has held for a week or more: meaning + sentence with a gap → type the word or just think it → reveal → rate.
- Ratings: Again, Hard, Good, Easy. Each button shows when the card comes back.
- "I know this already" on new cards: skipped, with one check after about 3 weeks.
- Speaker on the word and on every example. Uses the voices on the device (free, works offline); the app picks the best one installed.
- Laptop keys: Space = flip, 1-4 = rate, P = pronounce, Z = undo.

## Spaced repetition
- FSRS, the scheduler current Anki versions offer, set to 90 % expected recall.
- Not too often: a card comes back at most twice more on the same day, there is a daily review limit (default 60), the rest waits for the next days. The longest gap is 180 days.
- Usage questions rate themselves: right = Good, wrong = Again.
- New words are mixed between reviews; the topic mix follows the coach.

## Streak
A day counts once the new words and due reviews of that day are finished. Usage is part of the daily plan but does not break the streak.

## Sync
- Same method as the chess coach: one private Gist in your GitHub account, access token with only the `gist` permission, entered once per device.
- Only progress and settings are synced; the cards are part of the app.
- Merging without losing anything: per card the latest review wins; daily counts are kept per device and added up.
- Works offline, syncs when opened, when the connection returns, after a session and via button. Without a token the app still works on one device.
- On the device, every answer is saved twice: localStorage and an IndexedDB copy that is flushed to disk at once (survives a crash). Both are merged at the start.
- The token is stored only on the device, never in the public repo.

## Technology
Plain HTML/CSS/JS without a framework. `src/` + `cards/*.json` → `build.py` → `docs/`. Service worker for offline use, manifest and icons for the home screen. Tests for scheduler, sync merge, streak and card data.

## Not in version 1
Own cards, AI conversation, push reminders, recording your own pronunciation.
