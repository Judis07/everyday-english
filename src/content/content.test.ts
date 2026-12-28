import { describe, expect, it } from 'vitest'
import {
  LEVELS,
  SITUATIONS,
  commonPhrases,
  dailyPhrases,
  phrases,
  words,
} from './index'

describe('content loader', () => {
  it('exports the Phase 2 sample with stable ids', () => {
    expect(phrases).toHaveLength(25)
    expect(dailyPhrases).toHaveLength(25)
    expect(commonPhrases).toHaveLength(0)
    expect(words).toHaveLength(20)

    expect(new Set(phrases.map((phrase) => phrase.id)).size).toBe(25)
    expect(new Set(words.map((word) => word.id)).size).toBe(20)
    expect(phrases.every((phrase) => /^p-\d{3}$/.test(phrase.id))).toBe(true)
    expect(words.every((word) => /^w-\d{3}$/.test(word.id))).toBe(true)
  })

  it('covers every situation and the full level range', () => {
    expect(new Set(phrases.map((phrase) => phrase.situation))).toEqual(
      new Set(SITUATIONS.map((situation) => situation.id)),
    )
    expect(
      new Set([...phrases, ...words].map((item) => item.level)),
    ).toEqual(new Set(LEVELS))
  })

  it('keeps every meaning under 15 words', () => {
    for (const item of [...phrases, ...words]) {
      expect(item.meaning.trim().split(/\s+/).length).toBeLessThan(15)
    }
  })
})
