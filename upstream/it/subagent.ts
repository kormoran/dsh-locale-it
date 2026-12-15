/**
 * Italian dictionary for the "subagent" namespace, owned by
 * @deepseek-ai/dsh-client-ui-subagent.
 *
 * 38 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"duration.seconds": "{seconds}s",
	"duration.minutes": "{minutes}m {seconds}s",
	"duration.hours": "{hours}h {minutes}m {seconds}s",
	"duration.days": "{days}g",
	"duration.daysHours": "{days}g {hours}h",
	"duration.months": "~{months}mes",
	"duration.monthsDays": "~{months}mes {days}g",
	"duration.years": "~{years}a",
	"duration.yearsMonths": "~{years}a {months}mes",
	"duration.exactDays": "{days}g {hours}h {minutes}m {seconds}s",
	"tokens.thousand": "{value}K",
	"tokens.million": "{value}M",
	"tokens.total": "{value} tok",
	"loading.label": "Caricamento dei subagenti…",
	"load.error": "Impossibile caricare i subagenti",
	"retry": "Riprova",
	"mode.external": "Attività esterna",
	"mode.oneShot": "una tantum",
	"mode.continuable": "continuabile",
	"mode.unknown": "modalità sconosciuta",
	"readonly.unknown.body": "Leggi la sessione figlia per capire se può essere continuata.",
	"activity.running": "in esecuzione",
	"activity.completed": "completata",
	"activity.inactive": "non in esecuzione",
	"branch.collapse": "Comprimi i discendenti di {label}",
	"branch.expand": "Espandi i discendenti di {label}",
	"switcher.aria": "Cambia subagente: {title}",
	"tree.aria": "Sessioni dei subagenti",
	"open.sidebar": "Apri nella barra laterale",
	"open.sidebar.aria": "Apri {label} nella barra laterale",
	"sidebar.chat": "Chat",
	"readonly.oneShot.title": "Registro di un subagente una tantum",
	"readonly.title": "Questo subagente è in sola lettura per ora",
	"readonly.oneShot.body": "Le attività una tantum non accettano messaggi successivi; qui puoi rivedere l'intero registro di esecuzione.",
	"section.title": "Subagenti",
	"hover.name": "Nome: {name}",
	"hover.from": "Da: {path}",
	"load.idle": "Subagenti non caricati",
} as const
