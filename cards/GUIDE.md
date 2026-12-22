# How to write cards

Learner: German native speaker, English B2/C1, wants to use these words with confidence. Cards are read on a phone, so **short is a feature**. American spelling. Plain, natural, current English. No em dashes, no emojis.

## Word cards: `cards/<slug>-1.json`, `-2.json`, ... (JSON array, about 40-50 cards per file)
Take the words from `cards/words.json` where `slug` is yours. `hint` tells you which meaning to use. Keep `id` exactly.
```json
{"id":"scrutinize","w":"scrutinize","pos":"verb","us":"ˈskruːtənaɪz","uk":"ˈskruːtɪnaɪz","de":"genau prüfen, unter die Lupe nehmen","df":"to examine something very carefully to find problems","use":"More formal than “check”. Typical for contracts and budgets. Noun: scrutiny.","col":["closely scrutinize","scrutinize a contract","scrutinize every detail"],"ex":["Investors will *scrutinize* your numbers before they commit.","Her lawyer *scrutinized* every clause."]}
{"id":"eventually","w":"eventually","pos":"adverb","us":"ɪˈventʃuəli","de":"schließlich, irgendwann","df":"in the end, after a long time or a lot of effort","use":"For something that does happen, only later than expected.","col":["eventually realize","eventually lead to"],"ex":["We argued for an hour, but *eventually* we agreed.","It will *eventually* feel natural."],"wo":"False friend: not “eventuell”. For that, say “possibly” or “might”."}
```
- `us`: IPA without slashes. Symbols: iː ɪ e æ ɑː ɔː ʊ uː ʌ ə ɜːr ər eɪ aɪ ɔɪ aʊ oʊ, tʃ dʒ ʃ ʒ θ ð ŋ ɡ j r. Stress marks ˈ ˌ. Phrases: words separated by spaces. Say what a dictionary says for American English.
- `uk`: only if different (rhotic r, ɒ, əʊ, tj...). Leave out if identical.
- `pos`: noun, verb, adjective, adverb, phrase, idiom, phrasal verb, conjunction, preposition, linking word.
- `de`: 1-3 natural German equivalents for exactly this meaning, max 60 characters, with ä ö ü ß. Nouns capitalized, no articles. For idioms the German idiom if there is one.
- `df`: plain-English meaning, max 85 characters, no word that is harder than the target, never the target itself. Lower case start, no full stop. It must be specific enough to guess the word from it.
- `use`: max 120 characters: what a learner needs to use it right (how formal, which preposition, noun/verb form, how it differs from the basic word). Say something concrete, not "commonly used in business".
- `col`: 2-3 really frequent word partners containing the word.
- `ex`: exactly 2 sentences, max 90 characters each, target marked once with *asterisks* (inflected form is fine; for split phrasal verbs or idioms, mark one continuous stretch, so avoid splitting). **Sentence 1 is used as a gap exercise**: context must point clearly to the word. Different situations in 1 and 2. Believable, not textbook-like.
- `wo` (optional, only when there is a real trap for Germans, roughly 1 card in 5): false friend, wrong preposition, uncountable noun, tricky stress or silent letter. Max 120 characters.
- Everything must be factually right. If unsure of a pronunciation or a claim, use the safe version.
- Check with `python3 tools/check.py <slug>` until it shows 0 problems.

## Native phrases: `cards/phrases-1.json`, ... (slug `phrases`)
Same format and rules as word cards, with these differences:
```json
{"id":"were-all-in-the-same-boat","w":"We're all in the same boat","pos":"phrase","de":"Wir sitzen alle im selben Boot","df":"we all have the same problem, so nobody is alone with it","use":"Friendly and comforting. Neutral, fine at work too.","col":["We're in this together"],"ex":["Nobody understands the new software yet. *We're all in the same boat*.","Rents went up for everyone, so *we're all in the same boat*."]}
```
- No `us`/`uk`. `w` exactly as in words.json. `pos` is always "phrase".
- `de`: what a German would really say in that situation, not a word-for-word translation.
- `df`: what the speaker means. `use`: tone and situation (casual, polite, only with friends, slightly rude, US or UK...). This matters most.
- `col`: 1-2 other natural ways to say the same thing.
- `ex`: spoken, natural situations, mini dialogs are welcome ("I'm exhausted." "*Tell me about it*."). Mark the whole phrase as one stretch; small changes are fine (my/your, tense, lower case).

## Usage patterns: `cards/usage-<slug>-1.json`, ... (JSON array)
Take the patterns from `cards/patternwords.json` where `slug` is yours. `p` shows the pattern, the part in [brackets] is the answer `a`. Text in (round brackets) or the words around it tell you which meaning.
```json
{"id":"u-reason-for","de":"Grund für","no":"“reason for” + noun, “reason to” + verb.","q":[{"s":"What was the reason *for* the delay?","o":["of","about","to"]},{"s":"She gave no reason *for* her decision.","o":["to","about","from"]},{"s":"There is no reason *for* panic.","o":["of","about","at"]}]}
{"id":"u-enjoy-doing","de":"etwas gern tun","no":"Also: avoid, finish, miss, consider + -ing.","q":[{"s":"I enjoy *cooking* for friends.","o":["to cook","cook"]},{"s":"Did you enjoy *working* there?","o":["to work","work"]},{"s":"He enjoys *being* alone.","o":["to be","be"]}]}
{"id":"u-discuss-no-prep-a-topic","de":"etwas besprechen","no":"No “about” after discuss. But: talk about, a discussion about.","q":[{"s":"We need to discuss *–* the budget.","o":["about","on","over"]}, ...]}
```
- `de`: German equivalent, max 60 characters.
- `q`: exactly 3 different sentences, max 92 characters, the answer marked once with *asterisks*. `o`: 2-3 wrong options.
- **The wrong options must be really wrong in that sentence**, for American and British English. If a second option is also acceptable (agree on/about, protect from/against, surprised by/at, compare to/with, different from/than/to ...), do not offer it. Prefer the mistakes Germans make ("interested on", "married with", "since three years").
- For the group "forms", mark the actual verb form (*cooking*, *to cook*, *cook*) and give the same verb in the other forms.
- For the group "none" the answer is always *–*, wrong options are the prepositions people wrongly add.
- `no` (short tip, max 110 characters): the contrast that helps to remember it, e.g. "“result in” = Folge, “result from” = Ursache." Leave out if there is nothing useful to say.
- Check with `python3 tools/check_patterns.py <slug>` until it shows 0 problems.
