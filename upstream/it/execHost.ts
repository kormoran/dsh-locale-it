/**
 * Italian dictionary for the "execHost" namespace, owned by
 * @deepseek-ai/dsh-client-ui-exec-host.
 *
 * 24 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"label": "Macchina locale",
	"current": "Le chiamate ai tool vengono eseguite su {host} in {cwd}",
	"stale": "Host non più disponibile",
	"tipLocal": "Le chiamate ai tool vengono eseguite sulla macchina locale",
	"tipHost": "Le chiamate ai tool vengono eseguite su {host} in {cwd}. L'albero dei file, i terminali e i diff in questa finestra continuano a mostrare il progetto sulla macchina locale.",
	"tipStale": "Le chiamate ai tool vengono eseguite su {handle} in {cwd}. Questo Host non elenca più quell'host di esecuzione.",
	"unreachable": "Impossibile raggiungere {host}. Verifica che sia in esecuzione e raggiungibile.",
	"missingDirectory": "{path} non esiste o non è una cartella. Inserisci un percorso diverso.",
	"nodeNotFound": "Node.js non è stato trovato su {host}. Installa una versione supportata di Node.js o indica nella configurazione node dell'host un eseguibile.",
	"nodeUnsupported": "La versione di Node.js su {host} non è supportata. Installa una versione supportata o indica nella configurazione node dell'host un altro eseguibile.",
	"nodeBootstrapFailed": "Impossibile installare Node.js su {host}. Controlla bootstrap.node.version e bootstrap.node.sources, oppure imposta bootstrap.node.file su un eseguibile locale per quell'host.",
	"sshDependencyMissing": "Manca una dipendenza SSH o Node.js. Controlla il client OpenSSH locale e l'installazione di Node.js su {host}.",
	"sshHostKeyUntrusted": "La chiave host SSH per {host} non è attendibile. Verifica la chiave, poi aggiungila a known_hosts o configura hostKeys.",
	"daemonIncompatible": "Il daemon dell'host di esecuzione su {host} non è compatibile. Aggiorna Harness o il daemon in modo che entrambi usino una versione compatibile, oppure scegli un percorso diverso per il daemon.",
	"bootstrapFailed": "Impossibile installare o avviare il daemon dell'host di esecuzione su {host}. Controlla la connessione SSH e i permessi per il percorso del daemon, e verifica che la sua cartella sia scrivibile.",
	"directoryReadFailed": "Impossibile leggere {path} su {host}. Verifica che l'host di esecuzione sia raggiungibile e che la cartella sia leggibile.",
	"hostReadFailed": "Impossibile leggere la cartella home su {host}. Verifica che l'host di esecuzione sia raggiungibile e che la cartella sia leggibile.",
	"switchFailed": "Impossibile usare {host}. Verifica che l'host di esecuzione sia ancora disponibile e riprova.",
	"localFailed": "Impossibile tornare alla macchina locale. Riprova.",
	"localUnavailable": "Impossibile tornare alla macchina locale. Questo Host non può registrare dove vengono eseguite le chiamate ai tool.",
	"refusedUse": "Impossibile usare {host} e questa sessione non può cambiare dove vengono eseguite le sue chiamate ai tool. Avvia una nuova sessione per scegliere un host di esecuzione.",
	"refusedLocal": "Impossibile tornare alla macchina locale. Questa sessione non può cambiare dove vengono eseguite le sue chiamate ai tool. Avvia una nuova sessione.",
	"invalidSelection": "Impossibile usare {host}. Quell'host di esecuzione o quella cartella non è più disponibile; riapri il menu e scegli di nuovo.",
	"aliasConflict": "Impossibile usare {host}. Un nome di host di esecuzione è in conflitto con l'alias della macchina locale; modifica la configurazione dell'host.",
} as const
