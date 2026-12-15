/**
 * Italian dictionary for the "settings.webSearch" namespace, owned by
 * @deepseek-ai/dsh-client-ui-settings-web-search.
 *
 * 44 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"title": "Ricerca e recupero web",
	"description": "Scegli i provider usati dalla ricerca e dal recupero web.",
	"searchGuide": "guida a Search e Fetch",
	"searchGuideUrl": "https://api-docs.deepseek.com/guides/search",
	"apiKeySet": "È configurata una chiave.",
	"baseUrl": "URL di base",
	"baseUrlHint": "Includi il prefisso API. Lascia vuoto per usare l'indirizzo ufficiale. Il provider aggiunge {path}.",
	"maxUses": "Numero massimo di ricerche per richiesta",
	"maxUsesHint": "Numero massimo di ricerche lato server per richiesta Messages: un intero positivo, predefinito 5.",
	"count": "Risultati per ricerca",
	"countHint": "Risultati restituiti per ricerca: da 1 a 50, predefinito 10.",
	"overridden": "Sovrascritto",
	"reset": "Ripristina il valore predefinito",
	"readOnly": "Questa installazione salva le impostazioni in sola lettura.",
	"unavailable": "Questo plugin non è caricato, quindi non può essere configurato in questo momento.",
	"save": "Salva",
	"saving": "Salvataggio…",
	"saveFailed": "L'installazione non ha accettato questi valori; sono stati lasciati perché tu li corregga.",
	"invalidNumber": "Inserisci un numero, oppure lascia vuoto per usare il valore predefinito.",
	"invalidCount": "Inserisci un intero da 1 a 50, oppure lascia vuoto per usare il valore predefinito.",
	"searchSection": "Provider di ricerca web",
	"fetchSection": "Provider di recupero web",
	"providerDeepSeek": "API DeepSeek Search",
	"providerLegacy": "Ricerca lato server DeepSeek",
	"legacyKeyHint": "Usa l'account connesso per le richieste ai modelli dell'account; altrimenti usa questa chiave API ({ref}), condivisa con Modelli per impostazione predefinita.",
	"invalidMaxUses": "Inserisci un numero intero positivo, o lascia vuoto per usare il valore predefinito.",
	"providerLocal": "Fetch diretto",
	"providerDeepSeekFetch": "API DeepSeek Fetch",
	"providerMissing": "{id} (non caricato)",
	"providerAuto": "Automatico",
	"searchAutoHint": "Segue il modello della conversazione: i modelli DeepSeek usano la ricerca lato server DeepSeek, senza costo per ricerca; gli altri modelli usano l'API DeepSeek Search.",
	"providersFailed": "Impossibile caricare l'elenco dei provider, quindi questo menu potrebbe essere incompleto.",
	"retry": "Riprova",
	"pluginProviderHint": "Configura questo provider nelle impostazioni del suo plugin.",
	"credential": "Chiave API",
	"apiKeyUnsetApi": "Nessuna chiave configurata.",
	"billing": "Addebito",
	"billingAuto": "Automatico",
	"billingAutoHint": "Segue l'account DeepSeek o la chiave API della conversazione; con altri modelli usa prima la chiave API, poi l'account connesso.",
	"billingAccount": "Account DeepSeek connesso",
	"billingAccountHint": "Richiede l'accesso a DeepSeek.",
	"billingApiKey": "Chiave API DeepSeek",
	"billingApiKeyHint": "Usa la chiave API della pagina Modelli; impostane prima una.",
	"billingAdvancedOverride": "Sovrascritto da {fields}",
} as const
