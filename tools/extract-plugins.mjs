// Extracts Mnemon's English UI dictionaries from the installed web profile.
//
// Mnemon does not compile one dictionary per package the way the core UI does:
// the main bundle exposes `const coreEn = { ... }`, while the source bundles
// expose `var locales_default = { en, zh, ... }`. All of them share the DSH
// locale namespace "mnemon", so the rows are merged into one namespace.
//
// The pack registers an Italian dictionary for that namespace: Mnemon's
// `ctx.locale.bind("mnemon")` uses it first, and the source pages prefer it
// over their bundled English fallback.
//
// CLI:
//   node tools/extract-plugins.mjs [--profile <profile node_modules>]
//                                  [--out .i18n/strings.plugins.json]
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

/** The single namespace every Mnemon client bundle translates through. */
export const MNEMON_NAMESPACE = 'mnemon'

/**
 * Package order is the conflict policy: the first occurrence of a key wins.
 * The main bundle comes first because its settings/dashboard strings are the
 * ones users meet most often.
 */
const SOURCES = [
  { pkg: 'dsh-mnemon', marker: 'const coreEn = {', pick: (dictionary) => dictionary },
  { pkg: 'dsh-mnemon-source-memory-spaces', marker: 'var locales_default = {', pick: (dictionary) => dictionary.en },
  { pkg: 'dsh-mnemon-source-skills', marker: 'var locales_default = {', pick: (dictionary) => dictionary.en },
  { pkg: 'dsh-mnemon-source-documents', marker: 'var locales_default = {', pick: (dictionary) => dictionary.en },
  { pkg: 'dsh-mnemon-source-runtime', marker: 'var locales_default = {', pick: (dictionary) => dictionary.en },
]

/**
 * Return the balanced object literal that starts at the first `{` after
 * `marker`, respecting strings, template literals and escapes.
 * @param text - bundle source.
 * @param marker - declaration to locate.
 * @returns the literal including its braces.
 */
function objectLiteral(text, marker) {
  const at = text.indexOf(marker)
  if (at < 0) return undefined
  const start = text.indexOf('{', at)
  if (start < 0) return undefined
  let depth = 0
  let quote = null
  for (let i = start; i < text.length; i += 1) {
    const char = text[i]
    if (quote !== null) {
      if (char === '\\') { i += 1; continue }
      if (char === quote) quote = null
      continue
    }
    if (char === '"' || char === "'" || char === '`') { quote = char; continue }
    if (char === '{') depth += 1
    else if (char === '}') {
      depth -= 1
      if (depth === 0) return text.slice(start, i + 1)
    }
  }
  return undefined
}

/**
 * Parse one extracted object literal. The literals are plain JSON-shaped
 * strings; evaluating the isolated body avoids reimplementing a JSON5 parser
 * for the few bundle-specific escapes.
 * @param body - object literal.
 * @param label - source name for error messages.
 * @returns the parsed object.
 */
function parseLiteral(body, label) {
  try {
    const value = Function(`"use strict"; return (${body});`)()
    if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('not an object')
    return value
  } catch (error) {
    throw new Error(`${label}: cannot parse dictionary (${error.message})`)
  }
}

/**
 * Extract the English dictionary of every installed Mnemon package.
 * @param profileModules - the profile's `node_modules` directory.
 * @returns merged rows, conflicts and per-package counts.
 */
export async function extractMnemonDictionaries(profileModules) {
  const rows = []
  const conflicts = []
  const packages = []
  const seen = new Map()

  for (const source of SOURCES) {
    const file = join(profileModules, source.pkg, 'lib', 'client.js')
    if (!existsSync(file)) continue
    const text = await readFile(file, 'utf8')
    const body = objectLiteral(text, source.marker)
    if (body === undefined) throw new Error(`${source.pkg}: dictionary marker not found`)
    const parsed = parseLiteral(body, source.pkg)
    const dictionary = source.pick(parsed)
    if (dictionary === null || typeof dictionary !== 'object') throw new Error(`${source.pkg}: English dictionary not found`)

    let count = 0
    for (const [key, value] of Object.entries(dictionary)) {
      if (typeof value !== 'string') continue
      count += 1
      const prior = seen.get(key)
      if (prior === undefined) {
        seen.set(key, { pkg: source.pkg, value })
        rows.push({ pkg: source.pkg, ns: MNEMON_NAMESPACE, key, value })
      } else if (prior.value !== value) {
        conflicts.push({ key, kept: prior, dropped: { pkg: source.pkg, value } })
      }
    }
    packages.push({ package: source.pkg, keys: count })
  }

  rows.sort((left, right) => left.key.localeCompare(right.key))
  return { rows, conflicts, packages }
}

/**
 * Default profile `node_modules`: `~/.dsh/profiles/<profile>/node_modules`.
 * @returns the path for the current user and the `web` profile.
 */
export function defaultProfileModules() {
  return join(homedir(), '.dsh', 'profiles', process.env.DSH_PROFILE ?? 'web', 'node_modules')
}

const isMain = import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('extract-plugins.mjs')
if (isMain) {
  const arg = (name, fallback) => {
    const i = process.argv.indexOf(`--${name}`)
    return i >= 0 ? process.argv[i + 1] : fallback
  }
  const profile = arg('profile', defaultProfileModules())
  const out = arg('out', join('.i18n', 'strings.plugins.json'))
  const { rows, conflicts, packages } = await extractMnemonDictionaries(profile)
  if (rows.length === 0) {
    console.error(`no Mnemon dictionaries found under ${profile}`)
    process.exit(2)
  }
  await writeFile(out, `${JSON.stringify(rows, null, '\t')}\n`, 'utf8')
  await writeFile(
    join('.i18n', 'mnemon-conflicts.json'),
    `${JSON.stringify({ generatedFrom: profile, packages, conflicts }, null, '\t')}\n`,
    'utf8',
  )
  console.log(`${rows.length} strings from ${packages.length} packages, ${conflicts.length} conflicts -> ${out}`)
}
