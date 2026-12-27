# dsh-locale-it — sorgente

Language pack italiano per la Web UI di [DeepSeek Harness](https://deepseek.com/harness):
5.217 stringhe della UI core in 88 namespace, più 2.024 stringhe del plugin Mnemon in un
pacchetto compagno. Copertura completa alla 0.4.0-rc.1 e a dsh-mnemon 1.0.8.

Pacchetti: [`dsh-locale-it`](https://www.npmjs.com/package/dsh-locale-it) ·
[`dsh-mnemon-locale-it`](https://www.npmjs.com/package/dsh-mnemon-locale-it).

## Due pacchetti, una pipeline

Il registro locale di DSH ammette **un solo proprietario per coppia (namespace, lingua)**:
una seconda registrazione lancia un errore. Per questo la traduzione di Mnemon non sta nel
pack core: `dsh-mnemon-locale-it` registra `mnemon`/`it` e la lingua `it` (solo se nessun
altro pack l'ha già definita), quindi si installa accanto a `dsh-mnemon` originale — da solo
o insieme a `dsh-locale-it`.

| Pacchetto | Contenuto | Namespace | Stringhe |
|---|---|---|---|
| `dsh-locale-it` | UI core | 88 | 5.217 |
| `dsh-mnemon-locale-it` | plugin Mnemon | `mnemon` | 2.024 |

## Come è fatto

| Cartella | Contenuto |
|---|---|
| `.i18n/it/` | **i dizionari**, un file JSON per namespace — è qui che si traduce |
| `.i18n/strings.json` | la baseline inglese della UI core: 5.217 stringhe con paese e chiave |
| `.i18n/strings.plugins.json` | la baseline inglese di Mnemon (namespace `mnemon`): 2.024 stringhe, estratta da dsh-mnemon 1.0.8 |
| `tools/` | la pipeline: estrazione, build, controllo del drift, preparazione upstream |
| `packages/dsh-locale-it/` | il pacchetto di sviluppo del pack core |
| `packages/dsh-mnemon-locale-it/` | il pacchetto di sviluppo del compagno Mnemon |
| `upstream/` | i moduli TypeScript per una proposta al repository ufficiale (solo UI core), più i dati sui plurali |
| `dist/` | generato da `npm publish`, non versionato |

Nessuna delle 7.241 traduzioni è scritta a mano dentro un bundle: i `lib/client.js` sono
artefatti, rigenerabili dai JSON.

## Comandi

```bash
node tools/extract.mjs <install-root>  # rigenera la baseline della UI core
node tools/extract-plugins.mjs         # rigenera la baseline dei plugin installati (Mnemon)
node tools/build-pack.mjs              # rigenera il pack core di sviluppo
node tools/build-mnemon-pack.mjs       # rigenera il compagno Mnemon di sviluppo
node tools/check-drift.mjs             # confronta i pack con UI core e plugin correnti
node tools/prepare-upstream.mjs        # rigenera upstream/it/*.ts e il manifest (solo UI core)
node tools/pack-publish.mjs            # prepara dist/dsh-locale-it per npm
node tools/pack-publish-mnemon.mjs     # prepara dist/dsh-mnemon-locale-it per npm
node tools/make-index.mjs              # rigenera plugin-index/index.json dai dati npm
```

`extract-plugins` legge i tre layout del bundle di Mnemon: quello «split» della 0.5.54
(`const coreEn` nel pacchetto principale più `locales_default` nei pacchetti pagina),
quello «merged» della 0.5.33 (`const en = { ...en$1, ... }`) e quello minificato della
0.5.67 (verificato fino alla 1.0.8: `{ en: … }` nel pacchetto principale più `en: { … }`
inline nelle pagine). Il file
`.i18n/mnemon-conflicts.json` registra versione e conflitti dell'ultima estrazione.

`check-drift` esce con codice 1 quando c'è qualcosa da fare: chiavi nuove, chiavi sparite,
testi inglesi cambiati, traduzioni mancanti. Controlla sia l'installazione DSH sia i
dizionari dei plugin nel profilo `web`; se Mnemon non è installato, il confronto del plugin
viene saltato. Il profilo deve avere la stessa versione di Mnemon della baseline (1.0.8):
per confrontare un'altra copia, passa `--plugins <node_modules>`.

## Come si traduce una chiave nuova

1. `node tools/check-drift.mjs` → elenca le chiavi nuove in `drift-report.md`;
2. aggiungi la voce nel file `.i18n/it/<namespace>.json` (per Mnemon: `.i18n/it/mnemon.json`);
3. rigenera il pack giusto: `node tools/build-pack.mjs` per la UI core,
   `node tools/build-mnemon-pack.mjs` per Mnemon — la build rifiuta chiavi sconosciute,
   `{placeholder}` persi, traduzioni vuote e la sintassi plurale `{count:…}` non supportata
   dal servizio locale;
4. ricarica la pagina: il cambio è visibile subito.

## Scelte di traduzione

Il glossario tecnico (267 termini) è stato concordato prima di tradurre e ha guidato ogni scelta: «sessione», «turno», «passo»; i termini che in italiano suonano artificiali restano inglesi (`tool`, `plugin`, `bundle`, `worktree`, `commit`); i nomi citati usano le caporali. Per Mnemon si aggiungono «memoria», «richiamo», «spazio di memoria», «istantanea», «provider», «skill», «bozza», «backtest»; i nomi di prodotto (`Mnemon Native`, `Layered`, `Agent Teams`) restano invariati. I dettagli e i limiti noti (i plurali, per esempio) sono in `upstream/PLURALS.md`.

## Licenza

MIT — vedi [LICENSE](LICENSE).
