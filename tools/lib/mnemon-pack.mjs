// Shared generator for the standalone Italian language pack of dsh-mnemon.
//
// The package owns exactly one dictionary — the `mnemon` namespace in Italian —
// and registers the `it` language only when no other pack already did. That
// makes it installable next to the original dsh-mnemon plugin, with or without
// the full dsh-locale-it pack, without ever registering the same (namespace,
// locale) pair twice: the locale service allows one owner per pair.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'

export const NAMESPACE = 'mnemon'
export const LANGUAGE = 'it'

const AUTHOR = 'Massimo Soricetti <massimo.soricetti@gmail.com>'
const REPO = 'https://github.com/kormoran/dsh-locale-it'

/**
 * Load and validate the Italian dictionary against the extracted Mnemon baseline.
 *
 * Unknown keys, lost placeholders, empty translations and the unsupported
 * plural syntax are fatal: a broken dictionary never reaches the bundle.
 * Missing keys are not fatal — the locale fallback shows English — but the
 * caller prints how many are still untranslated.
 * @returns the dictionary, its size, the baseline size and the missing keys.
 */
export async function loadMnemonDictionary() {
  if (!existsSync('.i18n/strings.plugins.json')) {
    throw new Error('.i18n/strings.plugins.json is missing; run node tools/extract-plugins.mjs first')
  }
  const baseline = JSON.parse(await readFile('.i18n/strings.plugins.json', 'utf8')).filter((row) => row.ns === NAMESPACE)
  const source = new Map(baseline.map((row) => [row.key, row.value]))
  const dict = JSON.parse(await readFile(`.i18n/it/${NAMESPACE}.json`, 'utf8'))

  const placeholders = (text) =>
    [...new Set([...text.matchAll(/\{(\w[\w.-]*)(?::[^{}]*)?\}/g)].map((match) => match[1]))].sort().join(',')

  const problems = []
  for (const [key, value] of Object.entries(dict)) {
    const en = source.get(key)
    if (en === undefined) {
      problems.push(`unknown key: ${NAMESPACE}/${key}`)
      continue
    }
    if (typeof value !== 'string') {
      problems.push(`non-string value: ${NAMESPACE}/${key}`)
      continue
    }
    if (placeholders(en) !== placeholders(value)) {
      problems.push(`placeholder mismatch: ${NAMESPACE}/${key} (${placeholders(en)} vs ${placeholders(value)})`)
    }
    if (!value.trim() && en.trim() !== '') problems.push(`empty translation: ${NAMESPACE}/${key}`)
    if (/\{\w[\w.-]*:[^{}]+\}/u.test(value)) problems.push(`unsupported plural syntax: ${NAMESPACE}/${key}`)
  }
  if (problems.length) {
    const error = new Error(`${problems.slice(0, 40).join('\n')}\n... ${problems.length} problems`)
    error.problems = problems
    throw error
  }

  const missing = baseline.filter((row) => !Object.hasOwn(dict, row.key)).map((row) => row.key)
  let sourceVersion
  if (existsSync('.i18n/mnemon-conflicts.json')) {
    sourceVersion = JSON.parse(await readFile('.i18n/mnemon-conflicts.json', 'utf8')).version
  }
  return { dictionary: dict, total: Object.keys(dict).length, baseline: baseline.length, missing, sourceVersion }
}

/**
 * Browser half: the Italian dictionary plus the idempotent language definition.
 *
 * `addLanguage` and `register` both throw on a duplicate, so coexistence with
 * another Italian pack (the full dsh-locale-it, for example) must be a no-op
 * rather than a boot failure. The check covers the common case; the catch
 * covers a registration that lands between the check and the call.
 * @param input - package name (also the module id), version and dictionary.
 * @returns the client bundle source.
 */
function clientSource({ name, version, dictionary }) {
  const label = 'mnemon-locale-it'
  return `// ${name} ${version} — Italian language pack for the dsh-mnemon plugin.
// Generated from .i18n/it/mnemon.json; edit that file, not this bundle.
window.__ModuleLoader__.load({
	id: ${JSON.stringify(name)},
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;

		const DICTIONARY = ${JSON.stringify(dictionary, null, '\t').replace(/\n/g, '\n\t\t')};

		/** Register the Italian dictionary for the \`mnemon\` namespace, once. */
		function apply(ctx) {
			if (ctx.locale === undefined) {
				console.warn("${label}: the locale service is unavailable; the pack stays idle");
				return;
			}
			const hasItalian = () => ctx.locale.getLocale().locales.some((language) => language.id === "it");
			ctx.effect(() => {
				if (hasItalian()) return;
				try {
					return ctx.locale.addLanguage({ id: "it", label: "Italiano", fallback: "en" });
				} catch (error) {
					if (!String(error && error.message).includes("already registered")) throw error;
				}
			}, "${label}: language");
			ctx.effect(() => {
				try {
					return ctx.locale.register("mnemon", "it", DICTIONARY);
				} catch (error) {
					if (!String(error && error.message).includes("already has locale")) throw error;
					console.info("${label}: the mnemon/it dictionary is already registered elsewhere; this copy stays idle");
				}
			}, "${label}: dictionary");
		}

		exports.apply = apply;
		exports.inject = ["locale"];
		return module.exports;
	}
});
`
}

/**
 * Write one copy of the pack (development package or publishable dist).
 * @param options - target directory, package name, version, description, README,
 *   the dictionary, and whether the copy is the publishable one.
 * @returns the package size in strings.
 */
export async function writeMnemonPack({
  dir,
  name,
  version,
  description,
  readme,
  dictionary,
  mnemonVersion,
  publish = false,
}) {
  const pkg = {
    name,
    version,
    description,
    author: AUTHOR,
    license: 'MIT',
    type: 'module',
    main: 'lib/index.js',
    exports: {
      '.': './lib/index.js',
      './client': './lib/client.js',
      './package.json': './package.json',
      './locale/*.json': './locale/*.json',
      './cordis.patch.yml': './cordis.patch.yml',
    },
    dsh: {
      bundle: { patch: './cordis.patch.yml' },
      client: { platform: 'web', inject: ['@deepseek-ai/dsh-client-locale'] },
    },
    files: ['lib/index.js', 'lib/client.js', 'cordis.patch.yml', 'locale'],
    peerDependencies: { 'dsh-mnemon': mnemonVersion === undefined ? '>=0.5.0' : `>=${mnemonVersion}` },
    peerDependenciesMeta: { 'dsh-mnemon': { optional: true } },
    engines: { node: '>=20' },
    keywords: [
      'dsh',
      'dsh-plugin',
      'deepseek-harness',
      'deepseek',
      'i18n',
      'locale',
      'italian',
      'italiano',
      'translation',
      'mnemon',
      'memory',
    ],
    repository: { type: 'git', url: 'git+https://github.com/kormoran/dsh-locale-it.git', directory: 'packages/dsh-mnemon-locale-it' },
    homepage: `${REPO}#readme`,
    bugs: { url: `${REPO}/issues` },
    ...(publish ? { publishConfig: { access: 'public' } } : {}),
  }

  const patch = `# Inserts the Italian dictionary row for the dsh-mnemon plugin.
- insert:
    - id: locale-mnemon-it
      name: '${name}'
`

  const host = `/**
 * Language pack, node half. The dictionary itself lives in the browser bundle,
 * which the host discovers through the package.json \`dsh.client\` declaration.
 */
export function apply() {}
`

  // The plugin card reads meta.title/meta.description from locale/<lang>.json;
  // UI strings never come from these files.
  const localeEn = `${JSON.stringify(
    {
      meta: {
        title: 'Italian for Mnemon',
        description: 'Italian translation of the dsh-mnemon interface, installable next to the original plugin.',
      },
    },
    null,
    '\t',
  )}\n`
  const localeIt = `${JSON.stringify(
    {
      meta: {
        title: 'Italiano per Mnemon',
        description: "Traduzione italiana dell'interfaccia di dsh-mnemon, installabile accanto al plugin originale.",
      },
    },
    null,
    '\t',
  )}\n`

  await mkdir(`${dir}/lib`, { recursive: true })
  await mkdir(`${dir}/locale`, { recursive: true })
  await writeFile(`${dir}/lib/client.js`, clientSource({ name, version, dictionary }), 'utf8')
  await writeFile(`${dir}/lib/index.js`, host, 'utf8')
  await writeFile(`${dir}/package.json`, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
  await writeFile(`${dir}/cordis.patch.yml`, patch, 'utf8')
  await writeFile(`${dir}/README.md`, readme, 'utf8')
  await writeFile(`${dir}/locale/en.json`, localeEn, 'utf8')
  await writeFile(`${dir}/locale/it.json`, localeIt, 'utf8')

  return { total: Object.keys(dictionary).length }
}
