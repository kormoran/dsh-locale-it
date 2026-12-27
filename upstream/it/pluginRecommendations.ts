/**
 * Italian dictionary for the "pluginRecommendations" namespace, owned by
 * @deepseek-ai/dsh-client-ui-plugin-recommendations.
 *
 * 27 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"official": "Plugin ufficiale",
	"detailsFor": "Vedi i dettagli: {title}",
	"version-error": "Questo plugin non è compatibile con questa versione di DSH. Aggiorna DSH e riprova.",
	"management-error": "Impossibile attivare il plugin. Apri i suoi dettagli per controllare l'errore e riprova.",
	"enable": "Attiva",
	"dismiss": "Non ora",
	"working": "In corso…",
	"restart-required": "Salvato. Riavvia DSH per applicare.",
	"failed": "Impossibile attivare. Riprova o controlla in Plugin.",
	"retry": "Riprova l'attivazione",
	"unconfirmed": "Impossibile confermare se il plugin è stato attivato. Riprova per verificare.",
	"retryLookup": "Riprova",
	"unavailable": "Questo plugin non può essere attivato ora. Controlla in Plugin.",
	"unknown": "Questa raccomandazione non è disponibile. Riapri la conversazione.",
	"access-denied": "Non hai il permesso di modificare questo profilo.",
	"not-live-root": "Usa questa raccomandazione nella conversazione originale.",
	"closing": "Il servizio si sta ricaricando. Riprova tra poco.",
	"transport": "Impossibile confermare l'esito. Aggiorna e riprova.",
	"install": "Installa e abilita",
	"installing": "Installazione…",
	"connect": "Connetti l'account",
	"builds-blocked": "Questi pacchetti hanno script di installazione che pnpm non ha eseguito. Una volta consentito, gli script vengono eseguiti qui con i tuoi permessi e il permesso viene salvato in questo profilo. Consenti solo pacchetti di cui ti fidi.",
	"approveBuilds": "Consenti questi script e riprova",
	"install-failed": "Impossibile installare. Riprova, oppure installalo da Connettori in Plugin.",
	"enableFailedToast": "Impossibile attivare",
	"installFailedToast": "Impossibile installare",
	"dismissFailedToast": "Azione non riuscita. Riprova più tardi.",
} as const
