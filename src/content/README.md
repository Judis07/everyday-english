# Content

All learner-facing content lives in this folder as JSON. Components do not
contain phrases or words.

## Files

```text
content/
  types.ts              Level, Phrase, Word, Situation and PhraseSet types
  index.ts              typed loader used by the app
  phrases/daily-01.json 25 daily phrases (sample batch)
  words/words-01.json   20 words (sample batch)
```

The sample content covers all 10 situations so screens can be designed and
tested early. The full target is 100 daily phrases, 100 common phrases and 300
words.

## Levels need human review

Every CEFR level (`A1`, `A2`, `B1`, `B2`) in this folder is an **estimate** made
while writing. They are marked for review by an English teacher or level
specialist before publishing. Do not treat them as a formal CEFR assessment.

## Writing rules

- Write in natural, everyday spoken English. Avoid rare idioms and slang.
- Keep every meaning under 15 words and use easier words than the item.
- Never use the item itself in its own meaning.
- Give each phrase one short example exchange with two speakers.
- Give each word two example sentences.
- Use varied names and everyday situations.
- Keep the level mix mostly A1 and A2, with some B1 and a little B2.

## IDs and batches

- Phrase ids: `p-001` to `p-100` are daily phrases; `p-101` to `p-200` are
  common phrases. Ids are never reused or renumbered.
- Word ids: `w-001` to `w-300`.
- Add content in JSON batches of 25 (the Phase 2 word sample is 20, so it will
  be completed to 25 before new word batches are added).
- Write every entry in full. Do not use placeholders.
- After adding a batch, import it in `src/content/index.ts`, update
  `EXPECTED` in `scripts/check-content.mjs`, then run:

```bash
npm run check:content
```

The check fails on duplicate ids, duplicate text, missing or empty fields,
unknown fields, wrong counts, meanings over 15 words, meanings that repeat the
item, and examples that do not use the phrase or word.
