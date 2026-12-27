// Emits the development copy of the standalone Italian pack for dsh-mnemon.
//
//   node tools/build-mnemon-pack.mjs
//
// The dictionary is .i18n/it/mnemon.json — the same source the full pack used
// before the split. The core pack no longer registers the `mnemon` namespace:
// the locale service allows one owner per (namespace, locale) pair, so the
// add-on is that owner and the core pack stays core-only.
import { loadMnemonDictionary, writeMnemonPack } from './lib/mnemon-pack.mjs'
import { MNEMON_PACKAGE } from './lib/package-info.mjs'

const NAME = MNEMON_PACKAGE.name
const VERSION = MNEMON_PACKAGE.version

const { dictionary, total, baseline, missing, sourceVersion } = await loadMnemonDictionary()

const readme = `# \`${NAME}\`

Traduzione italiana del plugin [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon):
${total} stringhe nel namespace \`mnemon\`, allineate a dsh-mnemon ${sourceVersion ?? '0.5.54'}
(${baseline} chiavi) e installabili accanto al plugin originale.
Autore: Massimo Soricetti &lt;massimo.soricetti@gmail.com&gt;.

## Cosa fa

Registra la lingua \`it\` (nome «Italiano», fallback \`en\`) **solo se nessun altro
pack l'ha già registrata**, e il dizionario \`mnemon\` per quella lingua. La
richiesta di registrazione è idempotente: se il dizionario esiste già — per
esempio perché è installato anche il pack completo \`dsh-locale-it\` — questa
copia resta inattiva invece di far fallire l'avvio.

## Installazione

\`\`\`bash
dsh plugin --profile web add dsh-mnemon-locale-it
\`\`\`

Poi scegli la lingua: **Impostazioni → Generali → Lingua → Italiano**.

## Convivenza con \`dsh-locale-it\`

I due pacchetti possono stare insieme: il pack core non registra più \`mnemon\`,
e la lingua \`it\` viene definita una volta sola. Con \`dsh-locale-it\` ≥ 1.0.2 la
guardia rende irrilevante l'ordine dei bundle.

## Copertura

| Namespace | Tradotte | Totali |
|---|---|---|
| \`mnemon\` | ${total} | ${baseline} |

Le chiavi non tradotte restano in inglese: la catena di fallback termina su \`en\`.

## Manutenzione

\`\`\`bash
node tools/check-drift.mjs         # confronta i dizionari con l'installazione
node tools/build-mnemon-pack.mjs   # rigenera questo pacchetto
node tools/pack-publish-mnemon.mjs # prepara dist/dsh-mnemon-locale-it per npm
\`\`\`
`

await writeMnemonPack({
  dir: 'packages/dsh-mnemon-locale-it',
  name: NAME,
  version: VERSION,
  description: `Traduzione italiana di dsh-mnemon (${total} stringhe, namespace mnemon)`,
  readme,
  dictionary,
  mnemonVersion: sourceVersion,
})

if (missing.length) {
  console.warn(`${missing.length} keys are still untranslated (English fallback): ${missing.slice(0, 10).join(', ')}`)
}
console.log(`${NAME}@${VERSION}: ${total} strings, ${baseline} baseline keys, ${missing.length} missing`)
