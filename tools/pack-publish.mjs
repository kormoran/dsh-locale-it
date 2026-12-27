// Emits a publishable, unscoped package at dist/dsh-locale-it: same dictionaries
// as the workspace pack, public name, LICENSE, and a README written for npm.
//
//   node tools/pack-publish.mjs
//
// The development package shares the public package identity, so plugin
// catalogs can link the npm releases to the monorepo directories.
import { existsSync } from 'node:fs'
import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises'
import { CORE_PACKAGE } from './lib/package-info.mjs'

const { name: NAME, version: VERSION } = CORE_PACKAGE
const AUTHOR = 'Massimo Soricetti <massimo.soricetti@gmail.com>'

const coreCorpus = JSON.parse(await readFile('.i18n/strings.json', 'utf8'))
const pluginCorpus = existsSync('.i18n/strings.plugins.json')
  ? JSON.parse(await readFile('.i18n/strings.plugins.json', 'utf8'))
  : []
const corpus = [...coreCorpus, ...pluginCorpus]
const coverage = new Map()
for (const r of corpus) coverage.set(r.ns, (coverage.get(r.ns) ?? 0) + 1)

// Mnemon's dictionary ships in its own package (dsh-mnemon-locale-it): the
// locale registry allows one owner per (namespace, locale) pair, so the core
// pack must not register `mnemon`.
const EXCLUDED = new Set(['mnemon'])

const dicts = {}
let total = 0
for (const f of (await readdir('.i18n/it')).filter((x) => x.endsWith('.json')).sort()) {
  const ns = f.slice(0, -'.json'.length)
  if (EXCLUDED.has(ns)) continue
  const dict = JSON.parse(await readFile(`.i18n/it/${f}`, 'utf8'))
  dicts[ns] = dict
  total += Object.keys(dict).length
}

const dir = `dist/${NAME}`
await mkdir(`${dir}/lib`, { recursive: true })

const client = `// ${NAME} ${VERSION} — Italian language pack for the DeepSeek Harness web UI.
// Generated from the maintained translation sources; do not edit in node_modules.
window.__ModuleLoader__.load({
	id: "${NAME}",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;

		const DICTIONARIES = ${JSON.stringify(dicts, null, '\t').replace(/\n/g, '\n\t\t')};

		/** Registers the Italian locale and its dictionaries. */
		function apply(ctx) {
			if (ctx.locale === undefined) {
				console.warn("locale-it: the locale service is unavailable; the pack stays idle");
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
			}, "locale-it: language");
			for (const [namespace, dictionary] of Object.entries(DICTIONARIES)) {
				ctx.effect(
					() => ctx.locale.register(namespace, "it", dictionary),
					\`locale-it: \${namespace} dictionary\`,
				);
			}
		}

		exports.apply = apply;
		exports.inject = ["locale"];
		return module.exports;
	}
});
`

const pkg = {
  name: NAME,
  version: VERSION,
  description: `Italian language pack for the DeepSeek Harness web UI: ${total} strings across ${Object.keys(dicts).length} core namespaces`,
  author: AUTHOR,
  license: 'MIT',
  type: 'module',
  main: 'lib/index.js',
  exports: {
    '.': './lib/index.js',
    './client': './lib/client.js',
    './package.json': './package.json',
    './cordis.patch.yml': './cordis.patch.yml',
  },
  dsh: {
    bundle: { patch: './cordis.patch.yml' },
    client: { platform: 'web', inject: ['@deepseek-ai/dsh-client-locale'] },
  },
  files: ['lib/index.js', 'lib/client.js', 'cordis.patch.yml'],
  keywords: ['dsh', 'dsh-plugin', 'deepseek-harness', 'deepseek', 'i18n', 'locale', 'italian', 'italiano', 'translation'],
  repository: {
    type: 'git',
    url: 'git+https://github.com/kormoran/dsh-locale-it.git',
    directory: 'packages/dsh-locale-it',
  },
  homepage: 'https://github.com/kormoran/dsh-locale-it#readme',
  bugs: { url: 'https://github.com/kormoran/dsh-locale-it/issues' },
  publishConfig: { access: 'public' },
  engines: { node: '>=20' },
}

const table = Object.entries(dicts)
  .map(([ns, d]) => `| \`${ns}\` | ${Object.keys(d).length} |`)
  .join('\n')

const readme = `# dsh-locale-it

Italian language pack for the [DeepSeek Harness](https://deepseek.com/harness) web UI.
Language pack italiano per la Web UI di DeepSeek Harness.

**${total.toLocaleString('en-US')} strings, ${Object.keys(dicts).length} namespaces della sola UI core, complete.** Ogni chiave tradotta, nessun segnaposto perso: la build rifiuta di emettere un dizionario incompleto o con \`{placeholder}\` mancanti.

La traduzione del plugin Mnemon vive in un pacchetto compagno, [\`dsh-mnemon-locale-it\`](https://www.npmjs.com/package/dsh-mnemon-locale-it) (${pluginCorpus.length} stringhe): si installa accanto al plugin originale e convive con questo pack, perché la lingua \`it\` viene registrata una volta sola.

## Installazione

\`\`\`bash
dsh plugin --profile web add dsh-locale-it
\`\`\`

Oppure da interfaccia: **Plugin → Aggiungi plugin**, inserisci \`dsh-locale-it\`.

Poi scegli la lingua: **Impostazioni → Generali → Lingua → Italiano**.
Per Mnemon: \`dsh plugin --profile web add dsh-mnemon-locale-it\`.

## Come funziona

Il pacchetto registra la lingua \`it\` (nome «Italiano», fallback \`en\`) — solo se nessun altro pack l'ha già registrata — e un dizionario per namespace. Le chiavi che una versione futura di DSH aggiungesse restano in inglese invece di rompere l'interfaccia: la catena di fallback termina su \`en\`.

## Copertura

| Namespace | Stringhe |
|---|---|
${table}

Scelte di traduzione: «sessione», «turno», «passo»; i termini tecnici che in italiano suonano artificiali restano inglesi (\`tool\`, \`plugin\`, \`bundle\`, \`worktree\`, \`commit\`). Le virgolette nei nomi citati sono caporali, come nella tipografia italiana. Per Mnemon: «memoria», «richiamo», «spazio di memoria», «provider», «skill», «bozza», «backtest».

## Manutenzione

Quando DSH cambia, le chiavi nuove compaiono in inglese e nessuna si rompe. Il progetto sorgente (dizionari per namespace, script di build e di \`check-drift\`) è disponibile su richiesta tramite l'autore.

## Licenza

MIT.
`

const license = `MIT License

Copyright (c) 2026 Massimo Soricetti

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`

const host = `/**
 * Language pack, node half. The pack itself lives in the browser bundle, which
 * the host discovers through the package.json \`dsh.client\` declaration.
 */
export function apply() {}
`

const patch = `# Inserts the Italian language pack row.
- insert:
    - id: locale-it
      name: 'dsh-locale-it'
`

await writeFile(`${dir}/lib/client.js`, client, 'utf8')
await writeFile(`${dir}/lib/index.js`, host, 'utf8')
await writeFile(`${dir}/package.json`, JSON.stringify(pkg, null, 2) + '\n', 'utf8')
await writeFile(`${dir}/cordis.patch.yml`, patch, 'utf8')
await writeFile(`${dir}/README.md`, readme, 'utf8')
await writeFile(`${dir}/LICENSE`, license, 'utf8')

console.log(`${dir}: ${total} strings, ${Object.keys(dicts).length} namespaces, ${NAME}@${VERSION}`)
