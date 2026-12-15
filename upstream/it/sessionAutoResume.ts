/**
 * Italian dictionary for the "sessionAutoResume" namespace, owned by
 * @deepseek-ai/dsh-session-auto-resume.
 *
 * 26 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"panel.label": "Recupero delle sessioni",
	"ask.heading.one": "{count} sessione è stata interrotta da un riavvio",
	"ask.heading.other": "{count} sessioni sono state interrotte da un riavvio",
	"ask.hint.settled": "Al modello di ogni sessione continuata viene comunicato il riavvio.",
	"ask.hint.unsettled": "L'app si è chiusa poco dopo l'ultimo avvio, quindi le sessioni non sono state continuate automaticamente. Scegli quali continuare.",
	"ask.resume": "Continua le selezionate ({count})",
	"ask.selectAll": "Seleziona tutte",
	"ask.bulkHint": "Con così tante sessioni puoi solo continuarle tutte o nessuna.",
	"ask.resumeAll": "Continua tutte",
	"ask.dismiss": "Non continuare",
	"progress.running": "Continuazione delle sessioni {done}/{total}",
	"progress.done.one": "Continuata {count} sessione",
	"progress.done.other": "Continuate {count} sessioni",
	"progress.partial": "{resumed} sessioni su {total} continuate, {failed} non riuscite",
	"progress.close": "Chiudi",
	"earlier.title": "Riavvio alle {time}",
	"status.queued": "In attesa",
	"status.resuming": "Continuazione",
	"status.resumed": "Continuata",
	"status.failed": "Non riuscita",
	"failure.session/agent-busy": "La sessione è occupata. Riprova a continuarla più tardi.",
	"failure.session/writer-held": "Un'altra istanza dell'app sta usando questa sessione.",
	"failure.SESSION_AUTO_RESUME_UNFLUSHED": "Il messaggio di continuazione potrebbe non essere stato salvato.",
	"failure.other": "Impossibile continuare: {message}",
	"session.untitled": "Sessione senza titolo",
	"session.open": "Apri la sessione: {title}",
} as const
