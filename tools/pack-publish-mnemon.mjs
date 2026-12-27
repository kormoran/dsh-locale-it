// Emits the publishable copy at dist/dsh-mnemon-locale-it: same dictionary as
// the development package, public name, LICENSE, and a README written for npm.
//
//   node tools/pack-publish-mnemon.mjs
//
// The development package shares the public package identity, so plugin
// catalogs can link the npm releases to the monorepo directory.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { loadMnemonDictionary, writeMnemonPack } from './lib/mnemon-pack.mjs'
import { MNEMON_PACKAGE } from './lib/package-info.mjs'

const { name: NAME, version: VERSION } = MNEMON_PACKAGE
const DIR = `dist/${NAME}`

const { dictionary, total, baseline, missing, sourceVersion } = await loadMnemonDictionary()

const readme = `# dsh-mnemon-locale-it

Traduzione italiana dell'interfaccia di [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon),
il plugin di memoria di [DeepSeek Harness](https://deepseek.com/harness).
Italian language pack for the dsh-mnemon plugin.

**${total.toLocaleString('it-IT')} stringhe, namespace \`mnemon\`, completo.** Il pacchetto
si installa accanto a dsh-mnemon originale e non richiede né sostituisce il plugin:
registra soltanto la lingua \`it\` e il dizionario \`mnemon\` nel registro locale di DSH.

## Installazione

\`\`\`bash
dsh plugin --profile web add dsh-mnemon-locale-it
\`\`\`

Oppure da interfaccia: **Plugin → Aggiungi plugin**, inserisci \`dsh-mnemon-locale-it\`.

Poi scegli la lingua: **Impostazioni → Generali → Lingua → Italiano**. Senza un pack
italiano completo la UI core resta in inglese; Mnemon è tradotto.

## Come funziona

Il registro locale di DSH è indicizzato per coppia (namespace, lingua). dsh-mnemon
registra \`mnemon\` in \`en\` e \`zh\`; questo pacchetto aggiunge \`mnemon\` in \`it\` e
definisce la lingua \`it\` solo se nessun altro pack l'ha già fatto. La
registrazione è idempotente, quindi il pacchetto convive sia con dsh-mnemon
originale sia con il pack completo \`dsh-locale-it\` (che dalla 1.1.0 non include
più Mnemon). Le chiavi che una versione futura di dsh-mnemon aggiungesse restano
in inglese invece di rompere l'interfaccia: la catena di fallback termina su \`en\`.

## Compatibilità

Allineato alle stringhe di dsh-mnemon ${sourceVersion ?? '0.5.54'} (${baseline} chiavi nel namespace
\`mnemon\`). Con una versione del plugin che cambia chiavi, le nuove restano in
inglese finché non viene rigenerato il dizionario.

## Convivenza con dsh-locale-it

Nessun conflitto: \`dsh-locale-it\` registra solo la UI core. Se hai entrambi e vedi
Mnemon in inglese, controlla che la lingua attiva sia Italiano e che i due bundle
siano entrambi attivi. Con \`dsh-locale-it\` < 1.1.0 conviene tenere il pack core
prima del compagno nell'elenco dei bundle; dalla 1.1.0 la guardia rende
l'ordine irrilevante.

## Licenza

MIT. La traduzione è un'opera indipendente, non affiliata al progetto dsh-mnemon.
`

await rm(DIR, { recursive: true, force: true })
await writeMnemonPack({
  dir: DIR,
  name: NAME,
  version: VERSION,
  description: `Traduzione italiana di dsh-mnemon: ${total} stringhe per il namespace mnemon`,
  readme,
  dictionary,
  mnemonVersion: sourceVersion,
  publish: true,
})
await writeFile(`${DIR}/LICENSE`, await readFile('LICENSE', 'utf8'), 'utf8')

if (missing.length) {
  console.warn(`${missing.length} keys are still untranslated (English fallback): ${missing.slice(0, 10).join(', ')}`)
}
console.log(`${DIR}: ${total} strings, namespace mnemon, ${NAME}@${VERSION}`)
