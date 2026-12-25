import type { Action, AlertId, FolderId, UserId } from './desk'
import type { IconName, MemoryName } from './pixels'

/**
 * All the words of Portones 4095, in one place. Spanish only for now: the jokes
 * have to be rewritten, not translated, and that waits until the artist signs
 * them off. Until then every locale gets this (marked up as Spanish).
 *
 * `prompt` is the artist's own text, typos included. Do not "fix" it.
 */

export const OS_NAME = 'Portones 4095'

export const USERS: Record<UserId, { name: string; icon: IconName }> = {
  antonio: { name: 'Antonio', icon: 'antonio' },
  manu: { name: 'Manu', icon: 'manu' },
}

export const FOLDERS: Record<
  FolderId,
  { name: string; parent: FolderId | null }
> = {
  proyectos: { name: 'Proyectos', parent: null },
  disco: { name: 'disco', parent: 'proyectos' },
  letras: { name: 'letras (a mano)', parent: 'disco' },
  paquita: { name: 'Backup Paquita', parent: null },
}

export const PROMPT =
  'disco de cortijo-punk oldschool tipo 2026 o asi. simula antiguos modelos generativos de la época. que parezca creíble, no cometas errores porfa'

export const INSTRUMENTAL = '(Instrumental. 0 palabras, escritas a mano.)'

export interface AlertCopy {
  icon: IconName
  title: string
  text: string[]
  /** Every button closes the alert; some do something else on top. */
  buttons: { label: string; action?: Action }[]
}

const openAlert = (alert: AlertId): Action => ({
  type: 'open',
  content: { app: 'alert', alert },
})
const openUpgrades: Action = { type: 'open', content: { app: 'upgrades' } }
const ok = { label: 'Aceptar' }

export const ALERTS: Record<AlertId, AlertCopy> = {
  welcome: {
    icon: 'tip',
    title: '¿Sabía usted que…?',
    text: [
      'Para abrir las cosas hay que pulsarlas dos veces, como antiguamente.',
      'En el móvil basta con una.',
    ],
    buttons: [ok],
  },
  photosDenied: {
    icon: 'error',
    title: 'Fotos',
    text: ['Acceso vetado por Antonio.', 'Motivo: «ya las subiré».'],
    buttons: [ok],
  },
  noAdapter: {
    icon: 'warning',
    title: 'Gestor de mejoras',
    text: [
      'No se puede activar.',
      'Conecte el adaptador de cargado ortopédico-universal e inténtelo de nuevo.',
    ],
    buttons: [ok, { label: 'Buscar en la tienda', action: openAlert('shop') }],
  },
  shop: {
    icon: 'upgrades',
    title: 'Tienda de mejoras',
    text: [
      'Adaptador de cargado ortopédico-universal: agotado desde 3871.',
      'Otros clientes tampoco lo encontraron.',
    ],
    buttons: [ok],
  },
  duende: {
    icon: 'warning',
    title: 'Renovar duende',
    text: [
      'Su licencia de duende caducó en 3987.',
      'Para renovarla hace falta duende.',
    ],
    buttons: [ok],
  },
  deathNeedsAdapter: {
    icon: 'error',
    title: 'Papelera',
    text: [
      'No se puede restaurar «La muerte».',
      'Falta el adaptador de cargado ortopédico-universal.',
    ],
    buttons: [ok],
  },
  deathReady: {
    icon: 'death',
    title: 'La muerte',
    text: ['«La muerte» está lista.', 'Se aplica desde el Gestor de mejoras.'],
    buttons: [
      { label: 'Abrir el gestor', action: openUpgrades },
      { label: 'Ahora no' },
    ],
  },
  adapterFound: {
    icon: 'upgrades',
    title: 'Nuevo hardware encontrado',
    text: [
      'Adaptador de cargado ortopédico-universal.',
      'Lo tenía enchufado el dios del tiempo.',
    ],
    buttons: [
      { label: 'Abrir el gestor', action: openUpgrades },
      { label: 'Luego' },
    ],
  },
  // Retention dialogs, as in "are you sure you want to unsubscribe?": the
  // company won't let go of a customer. Keep the joke on the company.
  death1: {
    icon: 'warning',
    title: 'Baja de la eternidad',
    text: [
      '¿Seguro que quiere darse de baja de la eternidad?',
      'Perderá todas sus ventajas: los sensores, los brazos y los anuncios.',
    ],
    buttons: [
      { label: 'Seguir siendo eterno' },
      { label: 'Continuar con la baja', action: openAlert('death2') },
    ],
  },
  death2: {
    icon: 'tip',
    title: 'Una oferta solo para usted',
    text: [
      'Quédese tres siglos más al 50 % y le regalamos un recuerdo en alta resolución.',
      'Sabemos lo que le conviene. Llevamos dos mil años eligiendo por usted.',
    ],
    buttons: [
      { label: 'Aceptar la oferta' },
      { label: 'No, gracias', action: openAlert('death3') },
    ],
  },
  death3: {
    icon: 'death',
    title: 'Último aviso',
    text: [
      'La muerte es permanente y no admite devolución.',
      'Los brazos tensores piden que lo reconsidere.',
    ],
    buttons: [
      { label: 'Reconsiderar' },
      {
        label: 'Devuélveme la muerte',
        action: { type: 'open', content: { app: 'dying' } },
      },
    ],
  },
  binUndeletable: {
    icon: 'warning',
    title: 'Papelera',
    text: ['«La muerte» no se puede eliminar.', 'Ya lo intentaron en 2790.'],
    buttons: [ok],
  },
  noDeath: {
    icon: 'error',
    title: 'Apagar el cortijo',
    text: [
      'No se puede apagar el cortijo.',
      '«La muerte» no está instalada en este equipo.',
    ],
    buttons: [
      ok,
      { label: 'Devuélveme la muerte', action: openAlert('claim') },
    ],
  },
  claim: {
    icon: 'note',
    title: 'Reclamaciones',
    text: [
      'Hemos recibido su solicitud.',
      'Es usted el número 4.812.339.201 de la cola.',
    ],
    buttons: [{ label: 'Esperar' }],
  },
  sadness: {
    icon: 'warning',
    title: 'Administrador de tareas',
    text: ['tristeza.exe se ha finalizado.', 'tristeza.exe se ha reiniciado.'],
    buttons: [{ label: 'Es normal' }],
  },
  notResponding: {
    icon: 'warning',
    title: 'Administrador de tareas',
    text: ['no_te_rayes.exe no responde.', 'Está taciturno y pensativo.'],
    buttons: [{ label: 'No te rayes' }],
  },
  diary1: {
    icon: 'error',
    title: 'Diario',
    text: ['Usuario o contraseña incorrectos.'],
    buttons: [ok],
  },
  diary2: {
    icon: 'error',
    title: 'Diario',
    text: ['Usuario o contraseña incorrectos.', 'Pista: lo que me prometiste.'],
    buttons: [ok],
  },
  diary3: {
    icon: 'error',
    title: 'Diario',
    text: ['Eso no es lo que me prometiste.'],
    buttons: [ok],
  },
  diary4: {
    icon: 'diary',
    title: 'Entrevista con mi diálogo',
    text: ['Déjame en paz.'],
    // Whichever "Aceptar" you press, she says it again.
    buttons: [
      { label: 'Aceptar', action: openAlert('diary5') },
      { label: 'Aceptar', action: openAlert('diary5') },
    ],
  },
  diary5: {
    icon: 'diary',
    title: 'Entrevista con mi diálogo',
    text: ['Te digo, déjame en paz.'],
    buttons: [ok, ok],
  },
  diary6: {
    icon: 'diary',
    title: 'Entrevista con mi diálogo',
    text: ['Dígome a mí misma: déjame en paz.'],
    buttons: [ok, ok],
  },
  arms1: {
    icon: 'warning',
    title: 'Brazos tensores',
    text: ['No se pueden desactivar ahora.', 'Hay una bulería a medias.'],
    buttons: [ok],
  },
  arms2: {
    icon: 'warning',
    title: 'Brazos tensores',
    text: [
      'Para desactivarlos hace falta una mano libre.',
      'Las dos son brazos tensores.',
    ],
    buttons: [ok],
  },
  arms3: {
    icon: 'warning',
    title: 'Brazos tensores',
    text: ['Consultando a los brazos…', 'Los brazos han votado que no.'],
    buttons: [ok],
  },
  arms4: {
    icon: 'error',
    title: 'Brazos tensores',
    text: [
      'No tiene permiso para desactivarlos.',
      'Pídaselo al administrador del equipo: los brazos.',
    ],
    buttons: [ok],
  },
}

/** The screen between one user and the next. */
export const SWITCHING: Record<UserId, string[]> = {
  manu: ['Cerrando la sesión de Antonio…', 'Despertando a Manu. No quería.'],
  antonio: ['Dejando a Manu con lo suyo…', 'Avisando a Antonio…'],
}

export const MEMORY_FILES: { name: string; art: MemoryName }[] = [
  { name: 'los olivos.jpg', art: 'olivos' },
  { name: 'el jilguero.avi', art: 'jilguero' },
  { name: 'la venta de Josete.jpg', art: 'venta' },
  { name: 'el viejo al fresco.jpg', art: 'abuelo' },
  { name: 'yo (antes).jpg', art: 'cara' },
  { name: 'olor a jazmín.wav', art: 'jazmin' },
]

export interface Upgrade {
  name: string
  /** `adapter` needs the adapter; `stubborn` is on and won't switch off. */
  kind: 'adapter' | 'locked' | 'stubborn' | 'expired'
  note: string
}

export const UPGRADES: Upgrade[] = [
  {
    name: 'Sensores',
    kind: 'locked',
    note: 'Activos. No se pueden desactivar.',
  },
  {
    name: 'Brazos tensores para guitarra',
    kind: 'stubborn',
    note: 'Activos. Rascan y puntean sin que tenga que pensar.',
  },
  {
    name: 'Válvulas frontales (par)',
    kind: 'adapter',
    note: 'Tapan solo media cara.',
  },
  {
    name: 'Memoria ampliada',
    kind: 'adapter',
    note: 'Con anuncios.',
  },
  { name: 'Duende', kind: 'expired', note: 'Licencia caducada en 3987.' },
]

/** Only offered once the adapter is plugged in. */
export const DEATH = {
  name: 'La muerte',
  note: 'Incluida de serie hasta 2090. Ya se puede aplicar.',
}

/** What the progress bar says while death is being applied. */
export const DYING = [
  'Desconectando los sensores…',
  'Convenciendo a los brazos…',
  'Cancelando 3.412 suscripciones…',
  'Devolviéndole las gafas…',
  'Soltando al jilguero…',
  'Sacando la silla al fresco…',
]
export const DYING_DONE = 'Todo listo. Ya puede usted apagar el cortijo.'

export const ADAPTER = 'Adaptador de cargado ortopédico-universal'

export interface Task {
  name: string
  cpu: string
  time: string
}

export const TASKS: Task[] = [
  { name: 'tristeza.exe', cpu: '', time: '2.000 años' },
  { name: 'no_te_rayes.exe', cpu: 'No responde', time: '1.985 años' },
  { name: 'fleco.dll', cpu: '50 %', time: 'media cara' },
  { name: 'valvulas_frente.sys', cpu: '1 %', time: 'estética' },
]
