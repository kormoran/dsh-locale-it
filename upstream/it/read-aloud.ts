/**
 * Italian dictionary for the "read-aloud" namespace, owned by
 * @deepseek-ai/dsh-client-ui-read-aloud.
 *
 * 28 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"read": "Leggi ad alta voce",
	"stop": "Interrompi la lettura",
	"notice.no-text": "Questa risposta non contiene testo da leggere ad alta voce",
	"notice.failed": "La lettura è stata interrotta. Seleziona di nuovo Leggi ad alta voce per continuare",
	"notice.rate-limited": "Troppe richieste di sintesi vocale. Seleziona di nuovo Leggi ad alta voce tra un momento per continuare",
	"notice.service-unavailable": "La sintesi vocale non è disponibile in questo momento. Seleziona di nuovo Leggi ad alta voce tra un momento per continuare",
	"notice.timeout": "La sintesi vocale è scaduta. Seleziona di nuovo Leggi ad alta voce per continuare",
	"notice.service-error": "La sintesi vocale non è riuscita. Seleziona di nuovo Leggi ad alta voce per continuare",
	"notice.sign-in-required": "Per leggere ad alta voce serve un account DeepSeek o una chiave API",
	"notice.api-key-invalid": "La chiave API DeepSeek non è valida. Sostituiscila nelle impostazioni dei modelli",
	"notice.quota-exceeded": "Il saldo DeepSeek è troppo basso per continuare la lettura",
	"notice.text-rejected": "Questo contenuto non può essere letto ad alta voce",
	"settings.signInRequired": "Accedi a DeepSeek o configura una chiave API per mostrare il pulsante Leggi ad alta voce sotto le risposte",
	"settings.signIn": "Accedi a DeepSeek",
	"settings.unavailable": "La sintesi vocale non è pronta, quindi le risposte non possono ancora essere lette ad alta voce",
	"settings.billing": "La lettura ad alta voce usa la sintesi vocale cloud di DeepSeek, addebitata per carattere inviato sul tuo account DeepSeek o sulla chiave API. Una risposta viene inviata un segmento alla volta e l'interruzione di una lettura non invia altri segmenti.",
	"settings.languages": "La lettura supporta cinese mandarino, cantonese, inglese, giapponese, coreano, malese, arabo, indonesiano, thai e vietnamita. La lingua viene rilevata dal testo della risposta.",
	"settings.guide": "Guida alla sintesi vocale",
	"settings.guideUrl": "https://api-docs.deepseek.com/guides/tts",
	"settings.voice": "Voce",
	"settings.sample": "Ascolta",
	"settings.sampleStop": "Interrompi",
	"settings.sampleLanguage": "en",
	"settings.voiceFailed": "La voce non è stata salvata. Riprova tra un momento",
	"voice.stella": "Stella (femminile)",
	"voice.tide": "Tide (maschile)",
	"sample.unavailable": "Impossibile riprodurre il campione. La sintesi vocale non è disponibile in questo momento",
	"sample.credential": "Impossibile riprodurre il campione. Controlla l'accesso a DeepSeek, la chiave API o il saldo",
} as const
