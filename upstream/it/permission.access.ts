/**
 * Italian dictionary for the "permission.access" namespace, owned by
 * @deepseek-ai/dsh-client-ui-permission-presets.
 *
 * 17 keys. The shipped dictionaries are typed against the Chinese
 * key set, so this module must stay complete for the namespace: TypeScript
 * checks every shipped language against it.
 */
export const it = {
	"mode": "Modalità di accesso, attuale: {name}",
	"close": "Chiudi",
	"preset.readOnly": "Sola lettura",
	"preset.workspaceWrite": "Scrittura nel workspace",
	"preset.fullAccess": "Accesso completo",
	"confirm.title": "Abilitare l'accesso completo?",
	"confirm.description": "L'accesso completo riduce i passaggi di conferma e consente all'agente di eseguire più azioni direttamente, incluse operazioni sensibili, modifiche ai file o comandi esterni. Usalo solo se ti fidi dell'attività corrente.",
	"confirm.acknowledge": "Comprendo i rischi e voglio continuare",
	"confirm.cancel": "Annulla",
	"confirm.enable": "Abilita l'accesso completo",
	"auto.label": "Revisione automatica",
	"auto.badge": "EXP",
	"auto.description": "Esegue senza sandbox dopo una revisione sperimentale, con lo stesso modello, di ogni chiamata ai tool nativi e alle chiamate interne PTC.",
	"auto.confirm.title": "Abilitare la revisione automatica (sperimentale)?",
	"auto.confirm.description": "La revisione automatica viene eseguita senza sandbox. Prima di ogni chiamata ai tool nativi e alle chiamate interne PTC, lo stesso modello dell'agente corrente valuta se consentirla; tu approvi o rifiuti ogni chiamata che nega. La funzionalità è sperimentale, può consentire o negare azioni per errore e consuma token aggiuntivi.",
	"auto.confirm.acknowledge": "Comprendo questi rischi e voglio continuare",
	"auto.confirm.enable": "Abilita la revisione automatica",
} as const
