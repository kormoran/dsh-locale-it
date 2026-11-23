# dsh-locale-it — sorgente

Language pack italiano per la Web UI di [DeepSeek Harness](https://deepseek.com/harness): 3.426 stringhe della UI core + 1.948 di Mnemon, 70 namespace, copertura completa.

Pacchetto pubblicato: [`dsh-locale-it`](https://www.npmjs.com/package/dsh-locale-it).

## Come è fatto

| Cartella | Contenuto |
|---|---|
| `.i18n/it/` | **i dizionari**, un file JSON per namespace — è qui che si traduce |
| `.i18n/strings.json` | la baseline inglese della UI core: 3.426 stringhe con paese e chiave |
| `.i18n/strings.plugins.json` | la baseline inglese dei plugin installati (Mnemon, namespace `mnemon`): 1.948 stringhe |
| `tools/` | la pipeline: estrazione, build, controllo del drift, preparazione upstream |
| `packages/dsh-locale-it/` | il pacchetto di sviluppo, installato nel profilo via `link:` |
| `upstream/` | i 69 moduli TypeScript per una proposta al repository ufficiale (solo UI core), più i dati sui plurali |
| `dist/` | generato da `npm publish`, non versionato |

Nessuna delle 5.374 traduzioni è scritta dentro il bundle: `lib/client.js` è un artefatto, rigenerabile dai JSON.

## Comandi

```bash
node tools/extract.mjs <install-root>  # rigenera la baseline della UI core
node tools/extract-plugins.mjs         # rigenera la baseline dei plugin installati (Mnemon)
node tools/build-pack.mjs              # rigenera il bundle di sviluppo dai JSON
node tools/check-drift.mjs             # confronta il pack con UI core e plugin correnti
node tools/prepare-upstream.mjs        # rigenera upstream/it/*.ts e il manifest (solo UI core)
node tools/pack-publish.mjs            # prepara dist/dsh-locale-it per npm
```

`check-drift` esce con codice 1 quando c'è qualcosa da fare: chiavi nuove, chiavi sparite, testi inglesi cambiati, traduzioni mancanti. Controlla sia l'installazione DSH sia i dizionari dei plugin nel profilo `web`; se Mnemon non è installato, il confronto del plugin viene saltato.

## Come si traduce una chiave nuova

1. `node tools/check-drift.mjs` → elenca le chiavi nuove in `drift-report.md`;
2. aggiungi la voce nel file `.i18n/it/<namespace>.json` (per Mnemon: `.i18n/it/mnemon.json`);
3. `node tools/build-pack.mjs` — la build rifiuta chiavi sconosciute, `{placeholder}` persi, traduzioni vuote e la sintassi plurale `{count:…}` non supportata dal servizio locale;
4. ricarica la pagina: il cambio è visibile subito.

## Scelte di traduzione

Il glossario tecnico (267 termini) è stato concordato prima di tradurre e ha guidato ogni scelta: «sessione», «turno», «passo»; i termini che in italiano suonano artificiali restano inglesi (`tool`, `plugin`, `bundle`, `worktree`, `commit`); i nomi citati usano le caporali. Per Mnemon si aggiungono «memoria», «richiamo», «spazio di memoria», «provider», «skill», «bozza», «backtest»; i nomi di prodotto (`Mnemon Native`, `Layered`, `Agent Teams`) restano invariati. I dettagli e i limiti noti (i plurali, per esempio) sono in `upstream/PLURALS.md`.

## Licenza

MIT — vedi [LICENSE](LICENSE).
