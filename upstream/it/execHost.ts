/**
 * Italian dictionary for the "execHost" namespace, owned by
 * @deepseek-ai/dsh-client-ui-exec-host.
 *
 * 43 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"label": "Questa macchina",
	"tipLocal": "Le chiamate ai tool vengono eseguite su questa macchina",
	"tipHost": "Le chiamate ai tool vengono eseguite su {host} in {cwd}. L'albero dei file, i terminali e i diff di questa finestra mostrano una cartella vuota su questa macchina.",
	"tipStale": "Le chiamate ai tool vengono eseguite su {handle} in {cwd}. La macchina non è più disponibile.",
	"unreachable": "Impossibile raggiungere {host}. Verifica che sia in esecuzione e raggiungibile.",
	"missingDirectory": "{path} non esiste o non è una cartella. Inserisci un percorso diverso.",
	"nodeNotFound": "Node.js non è stato trovato su {host}. Installa una versione supportata di Node.js oppure indica nell'opzione node della macchina il percorso di un eseguibile.",
	"nodeUnsupported": "La versione di Node.js su {host} non è supportata. Installa una versione supportata oppure indica nell'opzione node della macchina un altro eseguibile.",
	"nodeBootstrapFailed": "Impossibile installare Node.js su {host}. Controlla bootstrap.node.version e bootstrap.node.sources, imposta bootstrap.node.file su un eseguibile locale oppure indica nell'opzione node della macchina il Node.js già installato.",
	"sshDependencyMissing": "Manca una dipendenza SSH o Node.js. Controlla il client OpenSSH su questa macchina e l'installazione di Node.js su {host}.",
	"sshHostKeyUntrusted": "La chiave host SSH per {host} non è attendibile. Verifica la chiave, poi aggiungila a known_hosts o configura hostKeys.",
	"daemonIncompatible": "Il daemon su {host} non è compatibile. Aggiorna Harness o il daemon in modo che entrambi usino una versione compatibile, oppure scegli un percorso diverso per il daemon.",
	"bootstrapFailed": "Impossibile installare o avviare il daemon su {host}. Controlla la connessione SSH e i permessi per il percorso del daemon e verifica che la cartella sia scrivibile.",
	"directoryReadFailed": "Impossibile leggere {path} su {host}. Verifica che la macchina sia raggiungibile e che la cartella sia leggibile.",
	"hostReadFailed": "Impossibile leggere la cartella home su {host}. Verifica che la macchina sia raggiungibile e che la cartella sia leggibile.",
	"markLabel": "Viene eseguito su {host}",
	"connectTitle": "Connessione a {host}",
	"connectFailedTitle": "Impossibile connettersi a {host}",
	"connectWaiting": "Avvio della connessione",
	"connectHint": "La prima connessione prepara l'ambiente sulla macchina; può richiedere un po' di tempo.",
	"connectRetry": "Riprova",
	"cancel": "Annulla",
	"connectLogTitle": "Log della connessione",
	"logWrap": "Manda a capo le righe",
	"logUnwrap": "Non mandare a capo le righe",
	"logCopy": "Copia",
	"logCopied": "Copiato",
	"connectFailedBody": "Verifica che la macchina sia disponibile e riprova.",
	"stage.connect": "Connetti alla macchina",
	"stage.platform": "Rileva l'ambiente remoto",
	"stage.node": "Prepara Node.js",
	"stage.daemon": "Installa il servizio di esecuzione",
	"stage.ripgrep": "Configura la ricerca",
	"stage.start": "Avvia il servizio di esecuzione",
	"flowTitle": "Aggiungi una cartella su un'altra macchina",
	"flowDescription": "Scegli la macchina su cui si trova la cartella.",
	"flowRetry": "Scegli la macchina per riprovare.",
	"browserTitle": "Seleziona una cartella su {host}",
	"close": "Chiudi",
	"hostUnavailable": "Impossibile usare {host}. La macchina non è più disponibile.",
	"workspaceFailed": "Impossibile aggiungere {path} su {host} come workspace. Verifica che la macchina sia ancora disponibile e riprova.",
	"workspaceLocalFailed": "Impossibile creare su questa macchina la cartella del workspace per {path} su {host}. Verifica che l'app possa scrivere nella propria cartella dati e riprova.",
	"browserMissing": "Questa pagina non dispone di un browser di cartelle, quindi non è possibile scegliere una cartella qui.",
} as const
