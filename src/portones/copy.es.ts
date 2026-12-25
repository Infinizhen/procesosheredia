import type { Copy } from './copy'

/**
 * The original. `prompt` is the artist's own text, typos included: do not "fix"
 * it.
 */

const ok = 'Aceptar'
const adapter = 'Adaptador de cargado ortopédico-universal'
const devuelveme = 'Devuélveme la muerte'

export const es: Copy = {
  ok,
  adapter,
  folders: {
    proyectos: 'Proyectos',
    disco: 'disco',
    letras: 'letras (a mano)',
    paquita: 'Backup Paquita',
  },
  prompt:
    'disco de cortijo-punk oldschool tipo 2026 o asi. simula antiguos modelos generativos de la época. que parezca creíble, no cometas errores porfa',
  instrumental: '(Instrumental. 0 palabras, escritas a mano.)',
  alerts: {
    welcome: {
      title: '¿Sabía usted que…?',
      text: [
        'Para abrir las cosas hay que pulsarlas dos veces, como antiguamente.',
        'En el móvil basta con una.',
      ],
      buttons: [ok],
    },
    photosDenied: {
      title: 'Fotos',
      text: ['Acceso vetado por Antonio.', 'Motivo: «ya las subiré».'],
      buttons: [ok],
    },
    noAdapter: {
      title: 'Gestor de mejoras',
      text: [
        'No se puede activar.',
        'Conecte el adaptador de cargado ortopédico-universal e inténtelo de nuevo.',
      ],
      buttons: [ok, 'Buscar en la tienda'],
    },
    shop: {
      title: 'Tienda de mejoras',
      text: [
        `${adapter}: agotado desde 3871.`,
        'Otros clientes tampoco lo encontraron.',
      ],
      buttons: [ok],
    },
    duende: {
      title: 'Renovar duende',
      text: [
        'Su licencia de duende caducó en 3987.',
        'Para renovarla hace falta duende.',
      ],
      buttons: [ok],
    },
    deathNeedsAdapter: {
      title: 'Papelera',
      text: [
        'No se puede restaurar «La muerte».',
        'Falta el adaptador de cargado ortopédico-universal.',
      ],
      buttons: [ok],
    },
    deathReady: {
      title: 'La muerte',
      text: [
        '«La muerte» está lista.',
        'Se aplica desde el Gestor de mejoras.',
      ],
      buttons: ['Abrir el gestor', 'Ahora no'],
    },
    adapterFound: {
      title: 'Nuevo hardware encontrado',
      text: [`${adapter}.`, 'Lo tenía enchufado el dios del tiempo.'],
      buttons: ['Abrir el gestor', 'Luego'],
    },
    death1: {
      title: 'Baja de la eternidad',
      text: [
        '¿Seguro que quiere darse de baja de la eternidad?',
        'Perderá todas sus ventajas: los sensores, los brazos y los anuncios.',
      ],
      buttons: ['Seguir siendo eterno', 'Continuar con la baja'],
    },
    death2: {
      title: 'Una oferta solo para usted',
      text: [
        'Quédese tres siglos más al 50 % y le regalamos un recuerdo en alta resolución.',
        'Sabemos lo que le conviene. Llevamos dos mil años eligiendo por usted.',
      ],
      buttons: ['Aceptar la oferta', 'No, gracias'],
    },
    death3: {
      title: 'Último aviso',
      text: [
        'La muerte es permanente y no admite devolución.',
        'Los brazos tensores piden que lo reconsidere.',
      ],
      buttons: ['Reconsiderar', devuelveme],
    },
    binUndeletable: {
      title: 'Papelera',
      text: ['«La muerte» no se puede eliminar.', 'Ya lo intentaron en 2790.'],
      buttons: [ok],
    },
    noDeath: {
      title: 'Apagar el cortijo',
      text: [
        'No se puede apagar el cortijo.',
        '«La muerte» no está instalada en este equipo.',
      ],
      buttons: [ok, devuelveme],
    },
    claim: {
      title: 'Reclamaciones',
      text: [
        'Hemos recibido su solicitud.',
        'Es usted el número 4.812.339.201 de la cola.',
      ],
      buttons: ['Esperar'],
    },
    sadness: {
      title: 'Administrador de tareas',
      text: [
        'tristeza.exe se ha finalizado.',
        'tristeza.exe se ha reiniciado.',
      ],
      buttons: ['Es normal'],
    },
    notResponding: {
      title: 'Administrador de tareas',
      text: ['no_te_rayes.exe no responde.', 'Está taciturno y pensativo.'],
      buttons: ['No te rayes'],
    },
    diary1: {
      title: 'Diario',
      text: ['Usuario o contraseña incorrectos.'],
      buttons: [ok],
    },
    diary2: {
      title: 'Diario',
      text: [
        'Usuario o contraseña incorrectos.',
        'Pista: lo que me prometiste.',
      ],
      buttons: [ok],
    },
    diary3: {
      title: 'Diario',
      text: ['Eso no es lo que me prometiste.'],
      buttons: [ok],
    },
    diary4: {
      title: 'Entrevista con mi diálogo',
      text: ['Déjame en paz.'],
      buttons: [ok, ok],
    },
    diary5: {
      title: 'Entrevista con mi diálogo',
      text: ['Te digo, déjame en paz.'],
      buttons: [ok, ok],
    },
    diary6: {
      title: 'Entrevista con mi diálogo',
      text: ['Dígome a mí misma: déjame en paz.'],
      buttons: [ok, ok],
    },
    arms1: {
      title: 'Brazos tensores',
      text: ['No se pueden desactivar ahora.', 'Hay una bulería a medias.'],
      buttons: [ok],
    },
    arms2: {
      title: 'Brazos tensores',
      text: [
        'Para desactivarlos hace falta una mano libre.',
        'Las dos son brazos tensores.',
      ],
      buttons: [ok],
    },
    arms3: {
      title: 'Brazos tensores',
      text: ['Consultando a los brazos…', 'Los brazos han votado que no.'],
      buttons: [ok],
    },
    arms4: {
      title: 'Brazos tensores',
      text: [
        'No tiene permiso para desactivarlos.',
        'Pídaselo al administrador del equipo: los brazos.',
      ],
      buttons: [ok],
    },
  },
  switching: {
    manu: ['Cerrando la sesión de Antonio…', 'Despertando a Manu. No quería.'],
    antonio: ['Dejando a Manu con lo suyo…', 'Avisando a Antonio…'],
  },
  memories: {
    olivos: 'los olivos.jpg',
    jilguero: 'el jilguero.avi',
    venta: 'la venta de Josete.jpg',
    abuelo: 'el viejo al fresco.jpg',
    cara: 'yo (antes).jpg',
    jazmin: 'olor a jazmín.wav',
  },
  upgrades: {
    sensors: { name: 'Sensores', note: 'Activos. No se pueden desactivar.' },
    arms: {
      name: 'Brazos tensores para guitarra',
      note: 'Activos. Rascan y puntean sin que tenga que pensar.',
    },
    valves: {
      name: 'Válvulas frontales (par)',
      note: 'Tapan solo media cara.',
    },
    memory: { name: 'Memoria ampliada', note: 'Con anuncios.' },
    duende: { name: 'Duende', note: 'Licencia caducada en 3987.' },
  },
  death: {
    name: 'La muerte',
    note: 'Incluida de serie hasta 2090. Ya se puede aplicar.',
  },
  dying: [
    'Desconectando los sensores…',
    'Convenciendo a los brazos…',
    'Cancelando 3.412 suscripciones…',
    'Devolviéndole las gafas…',
    'Soltando al jilguero…',
    'Sacando la silla al fresco…',
  ],
  dyingDone: 'Todo listo. Ya puede usted apagar el cortijo.',
  tasks: {
    sadness: { name: 'tristeza.exe', cpu: '', time: '2.000 años' },
    dontSweatIt: {
      name: 'no_te_rayes.exe',
      cpu: 'No responde',
      time: '1.985 años',
    },
    fringe: { name: 'fleco.dll', cpu: '50 %', time: 'media cara' },
    valves: { name: 'valvulas_frente.sys', cpu: '1 %', time: 'estética' },
  },
  titles: {
    photos: 'Fotos',
    memories: 'Recuerdos',
    popup: 'Recuerdos Premium',
    popupAgain: '¡¡¡ENHORABUENA!!!',
    upgrades: 'Gestor de mejoras',
    diary: 'Diario',
    bin: 'Papelera',
    tasks: 'Administrador de tareas',
    dying: 'Aplicando la muerte',
    users: 'Cambiar usuario',
  },
  ui: {
    heading: (user) => `escritorio de ${user}`,
    start: 'Inicio',
    openWindows: 'Ventanas abiertas',
    backToAlbum: 'Volver al disco',
    shutDown: 'Apagar el cortijo',
    minimize: (title) => `Minimizar ${title}`,
    maximize: (title) => `Maximizar ${title}`,
    restoreSize: (title) => `Restaurar ${title}`,
    close: (title) => `Cerrar ${title}`,
    upTo: (folder) => `Subir a ${folder}`,
    count: (n) => `${n} ${n === 1 ? 'objeto' : 'objetos'}`,
    percent: (n) => `${n} %`,
    plan: '. Su plan incluye 12 × 8 píxeles por recuerdo.',
    activate: 'Activar',
    deactivate: 'Desactivar',
    renew: 'Renovar',
    apply: 'Aplicar',
    on: (action, item) => `${action} ${item}`,
    adapterOk: 'Conectado. Se nota.',
    adapterMissing: 'No encontrado :( Última ubicación conocida: cortijo.exe',
    next: 'Continuar',
    diaryOwner: 'Este diario es de Paquita.',
    username: 'Usuario',
    password: 'Contraseña',
    logIn: 'Entrar',
    notStored: 'Lo que escriba aquí no se guarda ni se envía.',
    restore: 'Restaurar',
    emptyBin: 'Vaciar papelera',
    view: 'Vista',
    processes: 'Procesos',
    performance: 'Rendimiento',
    processesOf: (user) => `Procesos de ${user}`,
    endTask: 'Finalizar tarea',
    performanceNow: 'Rendimiento: 0 %.',
    notPerformative: 'No es performativo.',
    loggedIn: 'Sesión iniciada',
    noPassword: 'Sin contraseña',
    thanks: 'Gracias por tu tiempo',
  },
  popup: {
    shout: 'Este recuerdo no está incluido en su plan',
    text: 'Para verlo en resolución completa, imprima el cupón y envíelo por correo postal con un cheque.',
    shoutAgain: '¡¡¡ENHORABUENA!!!',
    textAgain:
      'Es usted el visitante número 1.000.000 de sus propios recuerdos. Ha ganado este cupón, que es el mismo de antes.',
    print: 'Imprimir cupón',
    no: 'No, gracias',
    noAgain: 'Ya no quiero recordar',
  },
  coupon: {
    label: 'Cupón de recuperación de recuerdos',
    cut: 'Recórtese por la línea de puntos',
    title: ['CUPÓN DE RECUPERACIÓN', 'DE RECUERDOS'],
    subtitle: 'Para estados y recuerdos perdidos por no poder pagar',
    stamp: 'PEGUE AQUÍ SU SELLO',
    stampNote: '(si encuentra alguno)',
    yes: '¡SÍ! Quiero que me devuelvan lo siguiente:',
    claims: [
      ['Un recuerdo suelto, a elegir por la empresa', '9.995 pts.'],
      ['Olor a jazmín (requiere nariz)', '14.995 pts.'],
      ['El jilguero, light ad edition', '4.995 pts.'],
      ['Duende, licencia mensual', 'consultar'],
      ['La muerte', 'agotada'],
    ],
    fields: [
      'Nombre o número de serie',
      'Cómo se llamaba antes de las mejoras',
      'Último recuerdo del que está seguro',
    ],
    installed: 'Mejoras instaladas:',
    parts: [
      'sensores',
      'brazos tensores',
      'válvulas en la frente',
      'no me acuerdo',
    ],
    sendTo: 'Envíe este cupón y su cheque a:',
    address: ['Venta de Josete el humanoide, s/n', 'Tras la niebla'],
    signature: 'Firma del titular (o de quien quede dentro)',
    smallPrint:
      'Plazo de entrega: 28 siglos laborables. Los recuerdos se sirven en baja resolución y no admiten devolución, aunque no sean suyos. No se acepta efectivo, tarjeta ni pena. Oferta válida hasta el 31 de febrero de 4095.',
    number: 'Cupón n.º',
    credit: [
      'Esto es parte de un disco. No mande dinero a nadie.',
      'O sí, yo no soy quién para decirle lo que debe hacer.',
    ],
  },
  game: {
    verse: 'Verso',
    time: 'Tiempo',
    bones: 'Huesos',
    sound: 'Sonido',
    jump: 'Saltar',
    other: 'Cagar',
    otherHint: 'Espacio: cagar',
    label: 'Juego: flechas para moverse, espacio para saltar',
    loop: 'Otro verso en bucle',
    intro:
      'El dios del tiempo te tiene metido en un verso que no se acaba. Sube al cortijo antes de que lo rebobine.',
    clocks:
      'Los relojes son sus muertos. Písalos: alargan el verso y dejan los huesos para hacerte una escalera. Si los pisas a contratiempo, cuando se encienden, valen el doble.',
    keys: 'Flechas para moverte, espacio para saltar.',
    start: 'Subir al cortijo',
    wonTitle: 'El tiempo se ha parado',
    result: (verses, time) => `Versos: ${verses}. Tiempo: ${time}.`,
    won: 'Detrás de la madre de todos los relojes hay un cable. Va a un adaptador de cargado ortopédico-universal.',
    unplug: 'Desenchufarlo',
    left: 'Izquierda',
    right: 'Derecha',
  },
}
