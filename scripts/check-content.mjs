#!/usr/bin/env node
/**
 * Content check for src/content.
 *
 * Fails on:
 *  - missing or empty fields, or unknown fields
 *  - duplicate ids and duplicate text
 *  - wrong item counts
 *  - meanings over 15 words, or meanings that repeat the item
 *  - examples that do not use the phrase or word
 *  - unknown levels, sets or situations
 *
 * Usage: npm run check:content
 * Set CONTENT_DIR to check another content folder (used for testing).
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const CONTENT_DIR = process.env.CONTENT_DIR
  ? resolve(process.env.CONTENT_DIR)
  : join(ROOT, 'src/content')

// Update these targets when a new phase adds content.
const EXPECTED = {
  phrases: { daily: 25, common: 0 },
  words: 20,
}

const LEVELS = ['A1', 'A2', 'B1', 'B2']
const PHRASE_SETS = ['daily', 'common']
const SITUATIONS = [
  'greetings',
  'home',
  'work',
  'shopping',
  'travel',
  'food',
  'phone',
  'health',
  'asking for help',
  'feelings',
]
const MAX_MEANING_WORDS = 15

const PHRASE_FIELDS = [
  'id',
  'set',
  'text',
  'meaning',
  'whenToUse',
  'example',
  'situation',
  'level',
]
const WORD_FIELDS = [
  'id',
  'word',
  'partOfSpeech',
  'meaning',
  'examples',
  'level',
]

const errors = []
let fileCount = 0
let longestMeaning = 0
const seenIds = new Map()
const seenPhraseTexts = new Map()
const seenWordTexts = new Map()

const isObject = (value) =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isText = (value) => typeof value === 'string' && value.trim().length > 0
const normalize = (value) => value.trim().toLowerCase().replace(/\s+/g, ' ')
const countWords = (value) => value.trim().split(/\s+/).filter(Boolean).length
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function includesWholeWord(text, word) {
  const pattern = new RegExp(`(^|[^a-z])${escapeRegExp(normalize(word))}([^a-z]|$)`, 'i')
  return pattern.test(text)
}

function checkFields(entry, label, requiredFields) {
  for (const field of requiredFields) {
    if (!(field in entry)) {
      errors.push(`${label}: missing field "${field}"`)
    }
  }

  const allowed = new Set(requiredFields)
  for (const key of Object.keys(entry)) {
    if (!allowed.has(key)) {
      errors.push(`${label}: unknown field "${key}"`)
    }
  }
}

function checkTextFields(entry, label, fields) {
  for (const field of fields) {
    if (field in entry && !isText(entry[field])) {
      errors.push(`${label}: field "${field}" must be a non-empty string`)
    }
  }
}

function checkId(entry, label, kind) {
  const pattern = kind === 'phrase' ? /^p-\d{3}$/ : /^w-\d{3}$/
  if (!isText(entry.id)) return

  if (!pattern.test(entry.id)) {
    const exampleId = kind === 'phrase' ? 'p-001' : 'w-001'
    errors.push(`${label}: id "${entry.id}" must look like "${exampleId}"`)
  }

  if (seenIds.has(entry.id)) {
    errors.push(`${label}: duplicate id "${entry.id}" (also used by ${seenIds.get(entry.id)})`)
  } else {
    seenIds.set(entry.id, label)
  }
}

function checkUniqueText(entry, label, kind, map, value) {
  if (!isText(value)) return
  const key = normalize(value)
  if (map.has(key)) {
    errors.push(`${label}: duplicate ${kind} text "${value}" (also used by ${map.get(key)})`)
  } else {
    map.set(key, label)
  }
}

function checkMeaning(entry, label, target) {
  if (!isText(entry.meaning)) return

  const words = countWords(entry.meaning)
  longestMeaning = Math.max(longestMeaning, words)
  if (words > MAX_MEANING_WORDS) {
    errors.push(
      `${label}: meaning has ${words} words (maximum ${MAX_MEANING_WORDS})`,
    )
  }

  if (isText(target) && includesWholeWord(entry.meaning, target)) {
    errors.push(`${label}: meaning must not use the item "${target}"`)
  }
}

function checkPhrase({ item, where }) {
  if (!isObject(item)) {
    errors.push(`${where}: entry must be an object`)
    return
  }

  const label = isText(item.id) ? item.id : where
  checkFields(item, label, PHRASE_FIELDS)
  checkTextFields(item, label, [
    'text',
    'meaning',
    'whenToUse',
    'situation',
    'level',
  ])
  checkId(item, label, 'phrase')

  if (isText(item.set) && !PHRASE_SETS.includes(item.set)) {
    errors.push(`${label}: set must be one of ${PHRASE_SETS.join(', ')}`)
  }
  if (isText(item.situation) && !SITUATIONS.includes(item.situation)) {
    errors.push(`${label}: unknown situation "${item.situation}"`)
  }
  if (isText(item.level) && !LEVELS.includes(item.level)) {
    errors.push(`${label}: level must be one of ${LEVELS.join(', ')}`)
  }

  checkUniqueText(item, label, 'phrase', seenPhraseTexts, item.text)
  checkMeaning(item, label, item.text)

  const phraseCore = isText(item.text)
    ? normalize(item.text).replace(/[.!?]+$/, '')
    : ''
  if (
    phraseCore &&
    isText(item.meaning) &&
    normalize(item.meaning).includes(phraseCore)
  ) {
    errors.push(`${label}: meaning must not repeat the phrase "${item.text}"`)
  }

  if ('example' in item) {
    if (!isObject(item.example)) {
      errors.push(`${label}: "example" must be an object with "a" and "b"`)
    } else {
      for (const key of ['a', 'b']) {
        if (!(key in item.example)) {
          errors.push(`${label}: missing field "example.${key}"`)
        } else if (!isText(item.example[key])) {
          errors.push(`${label}: field "example.${key}" must be a non-empty string`)
        }
      }
      for (const key of Object.keys(item.example)) {
        if (key !== 'a' && key !== 'b') {
          errors.push(`${label}: unknown field "example.${key}"`)
        }
      }
      if (
        phraseCore &&
        isText(item.example.a) &&
        isText(item.example.b)
      ) {
        if (
          !normalize(item.example.a).includes(phraseCore) &&
          !normalize(item.example.b).includes(phraseCore)
        ) {
          errors.push(`${label}: example must use the phrase "${item.text}"`)
        }
      }
    }
  }
}

function checkWord({ item, where }) {
  if (!isObject(item)) {
    errors.push(`${where}: entry must be an object`)
    return
  }

  const label = isText(item.id) ? item.id : where
  checkFields(item, label, WORD_FIELDS)
  checkTextFields(item, label, ['word', 'partOfSpeech', 'meaning', 'level'])
  checkId(item, label, 'word')

  if (isText(item.level) && !LEVELS.includes(item.level)) {
    errors.push(`${label}: level must be one of ${LEVELS.join(', ')}`)
  }

  checkUniqueText(item, label, 'word', seenWordTexts, item.word)
  checkMeaning(item, label, item.word)

  if ('examples' in item) {
    if (!Array.isArray(item.examples) || item.examples.length !== 2) {
      errors.push(`${label}: "examples" must be an array with exactly two sentences`)
    } else {
      item.examples.forEach((example, index) => {
        if (!isText(example)) {
          errors.push(
            `${label}: "examples[${index}]" must be a non-empty string`,
          )
        }
      })
      if (
        isText(item.word) &&
        item.examples.every(isText) &&
        !item.examples.some((example) =>
          includesWholeWord(example, item.word),
        )
      ) {
        errors.push(
          `${label}: at least one example must use the word "${item.word}"`,
        )
      }
    }
  }
}

async function readBatchDir(folder, kind) {
  const dir = join(CONTENT_DIR, folder)
  let names

  try {
    names = (await readdir(dir)).filter((name) => name.endsWith('.json')).sort()
  } catch {
    errors.push(`cannot read ${folder}/ JSON folder`)
    return []
  }

  if (names.length === 0) {
    errors.push(`no JSON files found in ${folder}/`)
    return []
  }

  const entries = []
  for (const name of names) {
    const fullPath = join(dir, name)
    const relativePath = relative(CONTENT_DIR, fullPath).split(sep).join('/')
    let data

    try {
      data = JSON.parse(await readFile(fullPath, 'utf8'))
    } catch (error) {
      errors.push(`${relativePath}: invalid JSON (${error.message})`)
      continue
    }

    fileCount += 1

    if (!Array.isArray(data)) {
      errors.push(`${relativePath}: file must contain a JSON array`)
      continue
    }

    if (data.length === 0) {
      errors.push(`${relativePath}: file is empty`)
    }

    data.forEach((item, index) => {
      entries.push({
        item,
        where: `${relativePath}[${index}] (${kind})`,
      })
    })
  }

  return entries
}

const phraseEntries = await readBatchDir('phrases', 'phrase')
const wordEntries = await readBatchDir('words', 'word')

for (const entry of phraseEntries) checkPhrase(entry)
for (const entry of wordEntries) checkWord(entry)

const phraseItems = phraseEntries.map((entry) => entry.item).filter(isObject)
const wordItems = wordEntries.map((entry) => entry.item).filter(isObject)

const setCounts = Object.fromEntries(PHRASE_SETS.map((set) => [set, 0]))
for (const phrase of phraseItems) {
  if (isText(phrase.set) && phrase.set in setCounts) setCounts[phrase.set] += 1
}

if (setCounts.daily !== EXPECTED.phrases.daily) {
  errors.push(
    `expected ${EXPECTED.phrases.daily} daily phrases, found ${setCounts.daily}`,
  )
}
if (setCounts.common !== EXPECTED.phrases.common) {
  errors.push(
    `expected ${EXPECTED.phrases.common} common phrases, found ${setCounts.common}`,
  )
}
if (wordItems.length !== EXPECTED.words) {
  errors.push(`expected ${EXPECTED.words} words, found ${wordItems.length}`)
}

const levelCounts = Object.fromEntries(LEVELS.map((level) => [level, 0]))
for (const item of [...phraseItems, ...wordItems]) {
  if (isText(item.level) && item.level in levelCounts) levelCounts[item.level] += 1
}

if (errors.length > 0) {
  console.error(`Content check failed with ${errors.length} error(s):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log('Content check passed.')
console.log(`  Files checked: ${fileCount}`)
console.log(
  `  Phrases: ${setCounts.daily + setCounts.common} (daily ${setCounts.daily}, common ${setCounts.common})`,
)
console.log(`  Words: ${wordItems.length}`)
console.log(
  `  Levels: ${LEVELS.map((level) => `${level} ${levelCounts[level]}`).join(', ')}`,
)
console.log(
  `  Longest meaning: ${longestMeaning} words (maximum ${MAX_MEANING_WORDS})`,
)
