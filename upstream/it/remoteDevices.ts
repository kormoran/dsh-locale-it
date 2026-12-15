/**
 * Italian dictionary for the "remoteDevices" namespace, owned by
 * @deepseek-ai/dsh-client-remote-connection.
 *
 * 33 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"title": "Gestione dei dispositivi",
	"list": "Dispositivi",
	"order": "Prima il dispositivo corrente noto, poi per accesso più recente. I dispositivi senza accessi registrati compaiono per ultimi.",
	"loading": "Caricamento dei dispositivi",
	"loadFailed": "Impossibile caricare i dispositivi",
	"reload": "Ricarica",
	"current": "Questo dispositivo",
	"phone": "Dispositivo mobile",
	"desktop": "Client desktop",
	"browser": "Browser",
	"unknownDevice": "Dispositivo sconosciuto",
	"browserOnPlatform": "{browser} su {platform}",
	"kindOnPlatform": "{kind} su {platform}",
	"recent": "Ultimo accesso",
	"live": "Online",
	"pairing": "Associazione",
	"waitingForConnection": "In attesa di connessione",
	"disconnected": "Offline",
	"unknownPresence": "Connessione sconosciuta",
	"logout": "Esci",
	"confirm.logout": "Uscire su {name}?",
	"impact.logout": "Questo dispositivo dovrà accedere di nuovo per connettersi.",
	"actionFor": "{action} su {name}",
	"logout.completed": "Disconnesse le sessioni associate su {name}",
	"logout.partial": "Solo alcune sessioni su {name} sono state disconnesse",
	"logout.failed": "Impossibile disconnettere tutte le sessioni su {name}",
	"logout.unknown": "Impossibile confermare la disconnessione su {name}",
	"logout.not-found": "{name} non è più nell'elenco dei dispositivi",
	"logout.in-progress": "La disconnessione su {name} è già in corso",
	"logout.no-known-issuer": "Nessun accesso associato trovato per {name}",
	"logout.unsupported": "{name} non supporta la disconnessione remota",
	"logout.current-device": "Usa un altro dispositivo per disconnettere {name}",
	"logout.device-required": "Questo browser deve essere riconosciuto prima di poter disconnettere {name}",
} as const
