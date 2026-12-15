/**
 * Italian dictionary for the "remoteConnection" namespace, owned by
 * @deepseek-ai/dsh-client-remote-connection.
 *
 * 30 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"title": "Connessione remota",
	"qrTitle": "Accesso con codice QR",
	"addressTitle": "Indirizzo di accesso",
	"addressDescription": "Usa i metodi qui sotto per accedere a DeepSeek Harness da un altro dispositivo.",
	"copyLink": "Copia il link",
	"linkWarningTitle": "Mantieni privato questo link di accesso",
	"linkWarning": "Questo link contiene credenziali di accesso; chiunque possa raggiungere questo indirizzo può usarlo per accedere. Invialo solo ai tuoi dispositivi; non condividerlo pubblicamente. Riavviare il server invalida il link.",
	"linkCopied": "Link copiato",
	"copyFailed": "Impossibile copiare il link di accesso. Controlla i permessi degli appunti e riprova.",
	"generate": "Crea il codice QR",
	"regenerate": "Rigenera",
	"cancel": "Annulla",
	"retry": "Riprova",
	"qr": "Codice QR di accesso monouso",
	"warningTitle": "Mantieni privato questo codice",
	"warning": "Chiunque abbia questo codice può accedere finché non viene usato o scade. Mantienilo privato.",
	"httpWarning": "Con HTTP le credenziali di accesso viaggiano senza cifratura. Usalo solo su una rete affidabile.",
	"expires": "Scade tra {seconds}s",
	"used": "Codice usato. Controlla il telefono per confermare l'accesso.",
	"expired": "Questo codice è scaduto. Creane uno nuovo per accedere.",
	"replaced": "Un altro codice ha sostituito questo. Crea un nuovo codice per continuare.",
	"loading": "Caricamento della connessione remota",
	"creating": "Creazione del codice di accesso",
	"cancelling": "Annullamento del codice di accesso",
	"unreachable-host": "Questo indirizzo non può essere usato per accedere da un altro dispositivo; configura un indirizzo raggiungibile, come un indirizzo LAN o un indirizzo pubblico o VPN già configurato.",
	"untrusted-host": "Consenti questo indirizzo negli host attendibili dell'Host prima di usare uno dei due metodi di accesso.",
	"loadFailed": "Impossibile caricare le impostazioni della connessione remota. Riprova.",
	"createFailed": "Impossibile confermare la creazione del codice. Un codice potrebbe essere ancora valido; crearne uno nuovo lo sostituisce.",
	"cancelFailed": "Impossibile confermare l'annullamento. Questo codice potrebbe funzionare ancora; prova ad annullarlo di nuovo.",
	"statusFailed": "Impossibile confermare lo stato di questo codice. Potrebbe funzionare ancora; riprova o annullalo.",
} as const
