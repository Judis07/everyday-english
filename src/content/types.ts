export const LEVELS = ['A1', 'A2', 'B1', 'B2'] as const

export type Level = (typeof LEVELS)[number]

export const SITUATIONS = [
  { id: 'greetings', label: 'Greetings' },
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'travel', label: 'Travel' },
  { id: 'food', label: 'Food' },
  { id: 'phone', label: 'Phone' },
  { id: 'health', label: 'Health' },
  { id: 'asking for help', label: 'Asking for help' },
  { id: 'feelings', label: 'Feelings' },
] as const

export type Situation = (typeof SITUATIONS)[number]['id']

export type PhraseSet = 'daily' | 'common'

export interface Phrase {
  id: string
  set: PhraseSet
  text: string
  meaning: string
  whenToUse: string
  example: { a: string; b: string }
  situation: Situation
  level: Level
}

export interface Word {
  id: string
  word: string
  partOfSpeech: string
  meaning: string
  examples: [string, string]
  level: Level
}
