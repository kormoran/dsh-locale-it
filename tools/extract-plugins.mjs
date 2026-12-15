// Extracts Mnemon's English UI dictionaries from an installed web profile.
//
// Mnemon has shipped two bundle layouts, and both must be read:
//
//   1. split (0.5.54): the main package exposes `const coreEn = { ... }`, and
//      each page package exposes `var locales_default = { en, zh, ... }`;
//   2. merged (0.5.33): the main package inlines every page dictionary as
//      `var en$1 = { ... }` and merges them into one `const en = { ...en$1, ... }`.
//
// All layouts translate through the single DSH locale namespace "mnemon", so
// the rows are merged into one namespace. The pack registers an Italian
// dictionary for that namespace: Mnemon's `ctx.locale.bind("mnemon")` uses it
// first, and the source pages prefer it over their bundled English fallback.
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
 * ones users meet most often; in the merged layout the page dictionaries are
 * already spread into it, so reading them again adds nothing.
 */
const SOURCES = [
  'dsh-mnemon',
  'dsh-mnemon-source-memory-spaces',
  'dsh-mnemon-source-skills',
  'dsh-mnemon-source-documents',
  'dsh-mnemon-source-runtime',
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
 * Evaluate one extracted literal, resolving the `var en$N` page dictionaries a
 * merged dictionary spreads into itself.
 * @param body - object literal.
 * @param text - bundle source, used to find the spread variables.
 * @param label - source name for error messages.
 * @returns the parsed object.
 */
function parseLiteral(body, text, label) {
  try {
    const bindings = []
    for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const part = objectLiteral(text, `var en$${n} = {`)
      if (part !== undefined) bindings.push(`var en$${n} = ${part};`)
    }
    const value = Function(`"use strict"; ${bindings.join('\n')} return (${body});`)()
    if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('not an object')
    return value
  } catch (error) {
    throw new Error(`${label}: cannot parse dictionary (${error.message})`)
  }
}

/** Evaluate an isolated object literal (already including its braces). */
function evaluateLiteral(literal, label) {
  try {
    const value = Function(`"use strict"; return (${literal});`)()
    if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('not an object')
    return value
  } catch (error) {
    throw new Error(`${label}: cannot parse dictionary (${error.message})`)
  }
}

/**
 * Minified layout (0.5.60+): the main bundle registers a language map such as
 * `Bt={en:zt,zh:Rt,...}` where the English variable may alias another object
 * (`zt=Mt`), while the page packages inline `en:{ ... }` dictionaries. The
 * legacy markers (`const coreEn`, `var locales_default`, `const en`) are gone.
 * @param text - bundle source.
 * @param pkg - package name for diagnostics.
 * @returns the English dictionary, or undefined when this layout is absent.
 */
function minifiedEnglishDictionary(text, pkg) {
  const maps = [...text.matchAll(/\{[^{}]*\ben\s*:\s*([A-Za-z_$][\w$]*)[^{}]*\}/g)]
  for (const match of maps) {
    if (!/\bzh\s*:/.test(match[0])) continue
    let name = match[1]
    const escape = (value) => value.replace(/\$/g, '\\$')
    for (let hop = 0; hop < 6; hop += 1) {
      const alias = new RegExp(`(?:^|[;,}\\s])${escape(name)}\\s*=\\s*([A-Za-z_$][\\w$]*)\\s*(?:[;,}])`).exec(text)
      if (!alias) break
      name = alias[1]
    }
    const def = new RegExp(`(?:^|[;,}\\s])${escape(name)}\\s*=\\s*\\{`).exec(text)
    if (!def) continue
    const open = text.indexOf('{', def.index)
    const body = objectLiteral(text.slice(open), '{')
    if (body === undefined) continue
    let value
    try {
      value = evaluateLiteral(body, pkg)
    } catch {
      continue
    }
    if (value !== null && typeof value === 'object' && Object.keys(value).length > 50) return value
  }

  // Page packages inline the bilingual map: `{ ..., en:{ ... }, zh:{ ... } }`.
  const inline = [...text.matchAll(/[{,]\s*en\s*:\s*\{/g)]
  let best
  for (const match of inline) {
    const open = match.index + match[0].lastIndexOf('{')
    const body = objectLiteral(text.slice(open), '{')
    if (body === undefined) continue
    try {
      const value = evaluateLiteral(body, pkg)
      if (Object.keys(value).length > Object.keys(best ?? {}).length) best = value
    } catch {}
  }
  return best
}

/**
 * Read the English dictionary of one package bundle, whatever layout it uses.
 * @param text - bundle source.
 * @param pkg - package name for error messages.
 * @returns the English dictionary, or undefined when the package ships none.
 */
function englishDictionary(text, pkg) {
  // Merged layout: one dictionary with the page copies spread in.
  if (text.includes('const en = {')) {
    return parseLiteral(objectLiteral(text, 'const en = {'), text, pkg)
  }
  // Split layout: the main package's own dictionary.
  if (text.includes('const coreEn = {')) {
    return parseLiteral(objectLiteral(text, 'const coreEn = {'), text, pkg)
  }
  // Split layout: a page package's bilingual map.
  if (text.includes('var locales_default = {')) {
    const value = parseLiteral(objectLiteral(text, 'var locales_default = {'), text, pkg)
    return value.en
  }
  const minified = minifiedEnglishDictionary(text, pkg)
  if (minified !== undefined) return minified
  return undefined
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

  for (const pkg of SOURCES) {
    const file = join(profileModules, pkg, 'lib', 'client.js')
    if (!existsSync(file)) continue
    const text = await readFile(file, 'utf8')
    const dictionary = englishDictionary(text, pkg)
    // The merged layout inlines the page dictionaries into the main package,
    // so a page bundle that ships none simply contributes nothing.
    if (dictionary === undefined) continue
    if (dictionary === null || typeof dictionary !== 'object') throw new Error(`${pkg}: English dictionary not found`)

    let count = 0
    for (const [key, value] of Object.entries(dictionary)) {
      if (typeof value !== 'string') continue
      count += 1
      const prior = seen.get(key)
      if (prior === undefined) {
        seen.set(key, { pkg, value })
        rows.push({ pkg, ns: MNEMON_NAMESPACE, key, value })
      } else if (prior.value !== value) {
        conflicts.push({ key, kept: prior, dropped: { pkg, value } })
      }
    }
    packages.push({ package: pkg, keys: count })
  }

  rows.sort((left, right) => left.key.localeCompare(right.key))
  if (rows.length === 0) throw new Error(`no Mnemon dictionaries found under ${profileModules}`)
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
  // Record the plugin version the baseline came from, so the generated packs
  // can document and require the exact release their keys belong to.
  let version
  try {
    version = JSON.parse(await readFile(join(profile, 'dsh-mnemon', 'package.json'), 'utf8')).version
  } catch {
    version = undefined
  }
  await writeFile(out, `${JSON.stringify(rows, null, '\t')}\n`, 'utf8')
  await writeFile(
    join('.i18n', 'mnemon-conflicts.json'),
    `${JSON.stringify({ generatedFrom: profile, version, packages, conflicts }, null, '\t')}\n`,
    'utf8',
  )
  console.log(`${rows.length} strings from ${packages.length} packages, ${conflicts.length} conflicts -> ${out}`)
}
