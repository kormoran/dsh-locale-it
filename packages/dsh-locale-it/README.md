# `@local/dsh-locale-it`

Language pack italiano per la Web UI di DSH: 5104 stringhe in 88 namespace
della UI core. La traduzione del plugin Mnemon è nel pacchetto compagno
`dsh-mnemon-locale-it`: il registro locale ammette un solo proprietario per
coppia (namespace, lingua), quindi i due dizionari non convivono in un pacchetto solo.
Autore: Massimo Soricetti &lt;massimo.soricetti@gmail.com&gt;.

| Namespace | Tradotte | Totali |
|---|---|---|
| `account.notifications` | 1 | 1 |
| `actionCards` | 11 | 11 |
| `agent-team` | 25 | 25 |
| `appCast` | 9 | 9 |
| `approval` | 8 | 8 |
| `chat` | 222 | 222 |
| `command` | 22 | 22 |
| `common` | 41 | 41 |
| `connectorAccount` | 5 | 5 |
| `connectors` | 131 | 131 |
| `contextMenu` | 2 | 2 |
| `conversation` | 418 | 418 |
| `cordis` | 51 | 51 |
| `cotTranslation` | 32 | 32 |
| `creationRecommendations` | 52 | 52 |
| `cuaActions` | 69 | 69 |
| `cuaPermissions` | 66 | 66 |
| `deepseekChatImport` | 56 | 56 |
| `deliverables` | 57 | 57 |
| `desktopOffice` | 35 | 35 |
| `directory-browser` | 13 | 13 |
| `documentHtml` | 4 | 4 |
| `documentMarkdown` | 6 | 6 |
| `entryCustomization` | 7 | 7 |
| `execHost` | 24 | 24 |
| `feedback` | 19 | 19 |
| `fileActions` | 12 | 12 |
| `fileDrag` | 1 | 1 |
| `forgePanel` | 695 | 695 |
| `goal` | 12 | 12 |
| `job` | 25 | 25 |
| `liveshare` | 226 | 226 |
| `messageQuotes` | 1 | 1 |
| `model` | 23 | 23 |
| `open-in-app` | 29 | 29 |
| `permission.access` | 17 | 17 |
| `plan` | 16 | 16 |
| `pluginManager` | 306 | 306 |
| `pluginMarket` | 95 | 95 |
| `pluginRecommendations` | 30 | 30 |
| `question` | 31 | 31 |
| `read-aloud` | 28 | 28 |
| `reference` | 19 | 19 |
| `remoteConnection` | 30 | 30 |
| `remoteDevices` | 33 | 33 |
| `schedule.catalog` | 16 | 16 |
| `schedule.manager` | 155 | 155 |
| `secretMask` | 2 | 2 |
| `session-inspector` | 52 | 52 |
| `session-log-download` | 14 | 14 |
| `sessionAutoResume` | 26 | 26 |
| `sessionPanel` | 38 | 38 |
| `settings.account` | 54 | 54 |
| `settings.agentLoop` | 12 | 12 |
| `settings.agentPreset` | 34 | 34 |
| `settings` | 76 | 76 |
| `settings.locale` | 1 | 1 |
| `settings.models` | 174 | 174 |
| `settings.permission` | 12 | 12 |
| `settings.sessionLog` | 4 | 4 |
| `settings.shell` | 14 | 14 |
| `settings.subagent` | 38 | 38 |
| `settings.theme` | 25 | 25 |
| `settings.webSearch` | 44 | 44 |
| `shortcuts` | 56 | 56 |
| `shortcuts.layout` | 1 | 1 |
| `sidebar` | 10 | 10 |
| `sidebarBrowser` | 26 | 26 |
| `sidebarCodePreview` | 3 | 3 |
| `sidebarDocumentPreview` | 22 | 22 |
| `sidebarExcel` | 15 | 15 |
| `sidebarFiles` | 53 | 53 |
| `sidebarImage` | 5 | 5 |
| `sidebarOffice` | 15 | 15 |
| `sidebarPdf` | 9 | 9 |
| `sidebarRight` | 38 | 38 |
| `sidebarSourcePreview` | 21 | 21 |
| `sidebarTerminal` | 39 | 39 |
| `skill` | 8 | 8 |
| `slash.menu` | 9 | 9 |
| `slotInspector` | 43 | 43 |
| `stats` | 178 | 178 |
| `subagent` | 38 | 38 |
| `timeline` | 203 | 203 |
| `trajectory` | 209 | 209 |
| `voice-input` | 142 | 142 |
| `workflowRun` | 18 | 18 |
| `workspace` | 137 | 137 |

Il pacchetto registra la lingua `it` (nome "Italiano", fallback `en`) — solo se
nessun altro pack l'ha già registrata — e un dizionario per namespace. Le chiavi
non tradotte restano in inglese, perché la catena di fallback termina su `en`.

Per sceglierla: **Impostazioni → Generali → Lingua**.

## Manutenzione

```bash
node tools/check-drift.mjs      # confronta il pack con l'installazione corrente
node tools/build-pack.mjs       # rigenera il bundle dopo aver tradotto le chiavi nuove
```
