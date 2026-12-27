/**
 * Italian dictionary for the "agent-team" namespace, owned by
 * @deepseek-ai/dsh-client-ui-agent-team.
 *
 * 26 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"failure": "Record dell'attività persistito non valido: {message}",
	"tasks": "Attività condivise",
	"owner": "Proprietario",
	"unowned": "Senza proprietario",
	"blocked": "Bloccata da dipendenze",
	"status.pending": "In attesa",
	"status.in_progress": "In corso",
	"status.completed": "Completata",
	"command.title": "Lavoro di squadra tra agenti",
	"command.running": "In esecuzione",
	"command.done": "Completato",
	"command.failed": "Non riuscito",
	"command.failedReason": "Non riuscito: {reason}",
	"mode.label": "Abilita il lavoro di squadra tra agenti",
	"mode.on": "Attivo",
	"mode.off": "Disattivo",
	"mode.description": "Coordina lavoro e avanzamento tra gli agenti con una bacheca delle attività condivisa, per risultati migliori su attività complesse, con costi in token corrispondentemente più alti.",
	"mode.failed": "Impossibile confermare il salvataggio dell'impostazione del lavoro di squadra. Riprova: {message}",
	"disable.title": "Disabilitare il lavoro di squadra tra agenti?",
	"disable.description": "Disabilitare il lavoro di squadra durante una conversazione interrompe l'uso dei tool di attività condivisi e delle istruzioni di coordinamento.",
	"disable.warning": "Disabilitarlo può influire sul riuso della cache, aumentare i token e i costi successivi e incidere sulla collaborazione sull'attività corrente.",
	"disable.cancel": "Annulla",
	"disable.confirm": "Disabilita",
	"disable.close": "Chiudi",
	"hover.owner": "Proprietario: {name}",
	"mode.defaultFailed": "Modalità team modificata per questa sessione. Impossibile confermare che l'impostazione predefinita sia stata salvata per le nuove sessioni.",
} as const
