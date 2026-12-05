# `@local/dsh-mnemon-locale-it`

Traduzione italiana del plugin [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon):
1953 stringhe nel namespace `mnemon`, allineate a dsh-mnemon 0.5.54
(1953 chiavi) e installabili accanto al plugin originale.
Autore: Massimo Soricetti &lt;massimo.soricetti@gmail.com&gt;.

## Cosa fa

Registra la lingua `it` (nome «Italiano», fallback `en`) **solo se nessun altro
pack l'ha già registrata**, e il dizionario `mnemon` per quella lingua. La
richiesta di registrazione è idempotente: se il dizionario esiste già — per
esempio perché è installato anche il pack completo `dsh-locale-it` — questa
copia resta inattiva invece di far fallire l'avvio.

## Installazione

```bash
dsh plugin --profile web add dsh-mnemon-locale-it
```

Poi scegli la lingua: **Impostazioni → Generali → Lingua → Italiano**.

## Convivenza con `dsh-locale-it`

I due pacchetti possono stare insieme: il pack core non registra più `mnemon`,
e la lingua `it` viene definita una volta sola. Con `dsh-locale-it` ≥ 1.0.2 la
guardia rende irrilevante l'ordine dei bundle.

## Copertura

| Namespace | Tradotte | Totali |
|---|---|---|
| `mnemon` | 1953 | 1953 |

Le chiavi non tradotte restano in inglese: la catena di fallback termina su `en`.

## Manutenzione

```bash
node tools/check-drift.mjs         # confronta i dizionari con l'installazione
node tools/build-mnemon-pack.mjs   # rigenera questo pacchetto
node tools/pack-publish-mnemon.mjs # prepara dist/dsh-mnemon-locale-it per npm
```
