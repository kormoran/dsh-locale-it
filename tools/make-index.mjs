// Builds the plugin index entries for both Italian packs from the live npm
// registry data, then validates them with the validator DSH itself ships.
//
//   node tools/make-index.mjs
//
// The index can be added in Discover → Add index source once it is reachable at
// an https URL. A private repository is not reachable: the raw URL requires a
// session. Either make the repository public or host this file elsewhere.
//
// A package that is not published yet is skipped with a warning, so the script
// stays runnable before the companion package's first release.
import { writeFile, mkdir, readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { join } from 'node:path'
import { CORE_PACKAGE, MNEMON_PACKAGE } from './lib/package-info.mjs'

const REPO = 'https://github.com/kormoran/dsh-locale-it'

const coreStrings = JSON.parse(await readFile('.i18n/strings.json', 'utf8'))
const mnemonStrings = JSON.parse(await readFile('.i18n/strings.plugins.json', 'utf8'))
const coreNamespaces = new Set(coreStrings.map((row) => row.ns)).size
const en = (n) => n.toLocaleString('en-US')
const it = (n) => n.toLocaleString('it-IT')

const PACKAGES = [
  {
    name: CORE_PACKAGE.name,
    title: { en: 'Italian', it: 'Italiano' },
    description: {
      en: `Complete Italian translation of the web UI: ${en(coreStrings.length)} strings across ${coreNamespaces} namespaces.`,
      it: `Traduzione italiana completa della Web UI: ${it(coreStrings.length)} stringhe in ${coreNamespaces} namespace.`,
    },
    keywords: ['italian', 'italiano', 'i18n', 'locale', 'translation'],
  },
  {
    name: MNEMON_PACKAGE.name,
    title: { en: 'Italian for Mnemon', it: 'Italiano per Mnemon' },
    description: {
      en: `Italian translation of the dsh-mnemon plugin: ${en(mnemonStrings.length)} strings, installable next to the original plugin.`,
      it: `Traduzione italiana del plugin dsh-mnemon: ${it(mnemonStrings.length)} stringhe, installabile accanto al plugin originale.`,
    },
    keywords: ['italian', 'italiano', 'i18n', 'locale', 'translation', 'mnemon', 'memory'],
  },
]

const plugins = []
for (const entry of PACKAGES) {
  const res = await fetch(`https://registry.npmjs.org/${encodeURIComponent(entry.name)}`, {
    headers: { accept: 'application/json' },
  })
  if (res.status === 404) {
    console.warn(`${entry.name} is not published yet: skipped from the index`)
    continue
  }
  if (!res.ok) {
    console.error(`${entry.name}: registry returned ${res.status}`)
    process.exit(1)
  }
  const meta = await res.json()
  const latest = meta['dist-tags']?.latest
  const published = meta.time?.[latest]
  if (!latest || !published) {
    console.error(`${entry.name}: cannot determine the latest published version`)
    process.exit(1)
  }
  plugins.push({
    name: entry.name,
    title: entry.title,
    description: entry.description,
    author: 'Massimo Soricetti',
    homepage: `${REPO}#readme`,
    repository: { url: REPO },
    metadata: {
      category: 'appearance',
      keywords: entry.keywords,
      labels: [],
      sortKeys: {},
    },
    versions: [
      { version: latest, publishTimestamp: Math.floor(Date.parse(published) / 1000), source: { type: 'npm' }, engines: {} },
    ],
  })
}

if (plugins.length === 0) {
  console.error('no published package found')
  process.exit(1)
}

const index = {
  format: 1,
  title: { en: 'Italian language packs', it: 'Language pack italiani' },
  description: {
    en: 'Italian translations for the DeepSeek Harness web UI and its plugins.',
    it: 'Traduzioni italiane per la Web UI di DeepSeek Harness e i suoi plugin.',
  },
  metadata: {
    categories: { appearance: { title: { en: 'Appearance', it: 'Aspetto' } } },
    labels: {},
    sortKeys: {},
  },
  plugins,
}

await mkdir('plugin-index', { recursive: true })
await writeFile('plugin-index/index.json', `${JSON.stringify(index, null, '\t')}\n`, 'utf8')

// Validate with the very implementation DSH uses when reading indexes.
const validatorPath = join(
  process.env.APPDATA ?? '',
  'npm', 'node_modules', '@deepseek-ai', 'dsh', 'node_modules', '@deepseek-ai',
  'dsh-plugin-market-index', 'lib', 'index.js',
)
try {
  const { parseMarketIndex } = await import(pathToFileURL(validatorPath).href)
  const parsed = parseMarketIndex(index, `${REPO}/raw/main/plugin-index/index.json`)
  console.log(`valid · ${parsed.plugins.length} plugin`)
  for (const plugin of parsed.plugins) console.log(`  ${plugin.name}@${plugin.versions[0].version}`)
} catch (error) {
  console.error(`validator unavailable or index invalid: ${error.message}`)
  process.exit(1)
}
console.log('plugin-index/index.json')
