/**
 * Italian dictionary for the "job" namespace, owned by
 * @deepseek-ai/dsh-client-ui-jobs.
 *
 * 25 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"list.aria": "Job in background",
	"status.running": "in esecuzione",
	"status.stopping": "in arresto",
	"status.completed": "completato",
	"status.killed": "annullato",
	"status.failed": "non riuscito",
	"output.gap": "… output precedente scartato …",
	"output.error": "flusso di output in tempo reale interrotto: {error}",
	"terminal.signal": "segnale {signal}",
	"terminal.exitCode": "uscita {code}",
	"terminal.noExitCode": "nessun codice di uscita",
	"terminal.commandLine": "Riga di comando {n}",
	"terminal.running": "in esecuzione",
	"terminal.failed": "non riuscito",
	"terminal.done": "concluso",
	"terminal.copy": "Copia",
	"terminal.copied": "Copiato",
	"terminal.noOutput": "(nessun output)",
	"terminal.collapse": "Comprimi",
	"terminal.collapseAria": "Comprimi l'output",
	"terminal.expand": "Mostra altre {n} righe",
	"terminal.expandAria": "Espandi {n} righe di output compresse",
	"hover.title.bash": "Job Bash",
	"hover.title.pwsh": "Job PowerShell",
	"hover.title.other": "Job {kind}",
} as const
