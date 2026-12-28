import type { Phrase, Word } from './types'
import dailyPhrases01 from './phrases/daily-01.json'
import words01 from './words/words-01.json'

export { LEVELS, SITUATIONS } from './types'
export type { Level, Phrase, PhraseSet, Situation, Word } from './types'

/**
 * Content is stored as JSON in batches. Every batch is checked by
 * `npm run check:content` before it is added below.
 *
 * To add a batch: write the JSON file, import it here, and pass it to the
 * matching loader. Loader order sets the display order.
 */
export const phrases: readonly Phrase[] = loadPhrases(dailyPhrases01)
export const words: readonly Word[] = loadWords(words01)

export const dailyPhrases: readonly Phrase[] = phrases.filter(
  (phrase) => phrase.set === 'daily',
)
export const commonPhrases: readonly Phrase[] = phrases.filter(
  (phrase) => phrase.set === 'common',
)

function loadPhrases(...files: unknown[]): Phrase[] {
  return files.flatMap((file) => file as Phrase[])
}

function loadWords(...files: unknown[]): Word[] {
  return files.flatMap((file) => file as Word[])
}
