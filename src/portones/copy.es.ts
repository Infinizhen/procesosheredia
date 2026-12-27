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
    criatura: 'investigación criatura',
    paquita: 'Backup Paquita',
    fotos: 'Fotos',
    casting: 'casting superidol paquita jaen',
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
  photos: {
    bautizo: {
      name: 'mi bautizo 1987.jpg',
      alt: 'Puerta de la iglesia de un pueblo blanco. Una madrina de azul sostiene en alto a un bebé con faldón y un mechón negro que le tapa la frente. El brazo de alguien se cuela por delante.',
    },
    comunion: {
      name: 'comunion (no queria) 1996.jpg',
      alt: 'Banquete de comunión. Un niño vestido de marinero, con flequillo negro y muy serio, mira su helado mientras los mayores brindan por encima de él.',
    },
    yo: {
      name: 'yo.jpg',
      alt: 'Retrato de Manu adolescente con sudadera negra, flequillo y cara de sueño, sobre fondo gris.',
    },
    valvulas: {
      name: 'las valvulas (mama para ya) 2002.jpg',
      alt: 'Cocina de casa. Manu, con cuatro válvulas en la frente y una sudadera de «Mi romance con el Chema», aguanta que su madre le pellizque la cara.',
    },
    docu: {
      name: 'docu.jpg',
      alt: 'Documento de identidad del país ficticio de Portones, a nombre de Manuel Pena Moreno, nacido en Bélmez Viejo en 1987. Foto en blanco y negro de Manu adolescente y su firma.',
    },
    playa: {
      name: 'playa otra vez 2341.jpg',
      alt: 'Playa llena de familias. Manu, de negro y con la capucha puesta, sentado bajo una sombrilla con una raja de sandía. Un dedo tapa una esquina.',
    },
    fiesta: {
      name: 'fiesta tia tere 2987.jpg',
      alt: 'Un corral de noche, con bombillas. Manu, con camiseta negra de Køseki y mangas de rayas rojas, medio sonríe. Detrás se ríe una señora con un brazo ortopédico.',
    },
    borrar: {
      name: 'fiesta tia tere 2987 - BORRAR.jpg',
      alt: 'La misma escena, movida: a Manu se le ven dos cabezas y las mangas hechas un borrón.',
    },
    paquita: {
      name: 'paquita en el corral 3312.jpg',
      alt: 'Concierto en un corral. Paquita la Lenta baila delante de una banderola de lunares rojos. En primer plano, de espaldas, Manu salta con los puños en alto y la camiseta de los Bélmez Paquiters.',
    },
    losDos: {
      name: 'paquita en el corral, los dos 3312.jpg',
      alt: 'En el mismo concierto, Manu y su colega, sudados y abrazados, miran a la cámara. El colega se ríe; Manu casi.',
    },
    cumple: {
      name: 'cumple 1987.jpg',
      alt: 'Cocina en penumbra. Manu, con gorro de cartón, mira muy serio una tarta con muchísimas velas entre dos ancianos que le cantan.',
    },
    plaza: {
      name: 'la plaza, nada 4095.jpg',
      alt: 'Plaza de un pueblo, al anochecer y recién llovida. Manu, ya mayor y canoso, fuma en un banco mirando al suelo. A su lado, un amigo con coleta y camiseta de Alcoy se lía un cigarro mientras le habla.',
    },
  },
  antonio: {
    brazos: {
      name: 'probando los brazos.jpg',
      alt: 'Una cocina de noche. Antonio, con coleta larga, pela una mandarina mientras otros dos brazos, mecánicos y de color hueso, le tocan la guitarra. En la mesa hay un hule de frutas y un café con leche.',
    },
    camino: {
      name: 'paquita en el camino.jpg',
      alt: 'Autofoto de Paquita a pleno sol, en un camino entre olivos. Lleva un pañuelo rojo en el pelo y otro al cuello, sonríe y tiende la mano hacia la cámara. Al fondo se ve el pueblo.',
    },
    venta: {
      name: 'venta josete (no se ve na).jpg',
      alt: 'Niebla cerrada, con el flash rebotando en las gotas. Apenas se adivinan un letrero rojo de «VENTA» y una puerta encendida con alguien de pie.',
    },
    jilguero: {
      name: 'el jilguero es el puntito.jpg',
      alt: 'Cielo nublado sobre un cerro de olivos. En el cable de la luz, muy lejos, hay un puntito que es un pájaro. Un dedo tapa una esquina.',
    },
    criticando: {
      name: 'aqui criticando.jpg',
      alt: 'Una esquina del pueblo, de noche. Cuatro mayores sentados al fresco cuchichean y se ríen. Una señora de negro, con un brazo ortopédico, mira muy seria a la cámara. Antonio se levanta de la silla para arrimarse a escuchar.',
    },
    tere: {
      name: 'la tia tere (no se ha enterao de que la veo).jpg',
      alt: 'Desde dentro de un coche. La tía Tere, de negro, le cuenta algo al oído a una vecina y se tapa la boca con la mano ortopédica. La vecina, con la bolsa de la compra, se lleva la mano al pecho.',
    },
  },
  casting: {
    tractor:
      'Está amaneciendo. En el retrovisor de un tractor, Paquita, con un rulo en el flequillo y una chaqueta de faena encima de las lentejuelas, se pinta un ojo y se hace la foto a la vez. Detrás hay una gallina.',
    azada:
      'Una era con una antena parabólica gigante al fondo. Paquita, con top de lentejuelas, falda negra y botas de trabajo, canta usando de micrófono el mango de una azada y señala a la cámara. En el suelo hay una cruz de cinta roja y, sobre una bala de paja, un radiocasete.',
    remate:
      'La misma era. Paquita remata un giro a la pata coja, justo encima de la cruz, con la azada en una mano y dos dedos en uve junto al ojo.',
    cola: 'La entrada de un auditorio municipal, en un día gris y mojado. Bajo una pancarta de «Casting Superidol Jaén» hacen cola, con sus dorsales, un robot con peluca, un chico con tupé, una señora de negro, un hombre con gorra y traje blanco y tres mujeres con la misma falda rosa.',
    dorsal:
      'En la misma escalinata, Paquita posa con el dorsal 197, chaquetilla roja, falda turquesa de lunares y botas de campo. En una bolsa de plástico lleva unas botas blancas de tacón. Un dedo tapa una esquina.',
    jurado:
      'El auditorio, visto a escondidas desde detrás del telón. El hombre del traje blanco canta con la mano en el pecho. En la mesa del jurado están una señora de rojo con cardado, un hombre de chaqueta morada que parece dormido y un ordenador viejo con un 4 en la pantalla.',
    actuacion:
      'El escenario, visto desde las butacas. Paquita, con el dorsal 197 y las botas blancas puestas, hace el mismo remate que ensayaba en la era, con el pie de micro en la mano. El jurado la mira, de espaldas a la cámara.',
  },
  creature: {
    criatura1: {
      name: 'criatura 01.jpg',
      alt: 'Foto con flash dentro de una casa. Un ser enorme y peludo, mitad simio y mitad persona, con gorro rojo y una piedra al cuello, sale de la despensa con un saco de sal que se va vaciando.',
    },
    criatura2: {
      name: 'criatura 02.jpg',
      alt: 'El mismo ser, sentado en la orilla de un río con costras de sal, frota dos piedras sobre un barreño azul. Un dedo tapa la esquina.',
    },
    criatura3: {
      name: 'criatura 03.jpg',
      alt: 'Vista desde un coche, con rayas de cinta de vídeo. Junto a una furgoneta llena de sacos de sal, una señora con bata rosa y la bolsa de la compra le regatea al mono, que espera con la mano abierta.',
    },
    bando: {
      name: 'bando.jpg',
      alt: 'Cartel viejo clavado en una pared encalada, con un grabado del mono. Dice: «BANDO. SE BUSCA. GLUTAMATO. HAGO SABER: Que anda escapado por estos montes un mono que trafica con las sales del río. SEÑAS: Grande, adulto y hecho. Pelo alborotado, gorro colorado, sal en los ojos y una piedra por collar. Nariz, regular. Quien lo viere por la montaña dará aviso y no le agobiará. 1.000 PESETAS».',
    },
    doctor1: {
      name: 'doctor 1.jpg',
      alt: 'Una cueva con un laboratorio de campaña. Un doctor calvo, de barba negra, está atolondrado en una silla de plástico, con una bota fuera. A su lado, el mono toma notas en un cuaderno.',
    },
    doctor2: {
      name: 'doctor 2.jpg',
      alt: 'La misma cueva. Ahora el mono lleva la bata y le ausculta la calva al doctor, que saca la lengua.',
    },
    era: {
      name: 'Glutamato en la era.jpg',
      alt: 'De noche, en una era, el mono baila agachado y lanza sal por encima del hombro. Detrás hacen lo mismo un robot cocinero, el doctor, la señora y una mujer de negro con un brazo ortopédico. Una gallina se va.',
    },
  },
  creatureNotes: `Día 1
Un viejo que estaba al fresco me ha contado que en la sierra vive una criatura. Que baja de noche a por sal. Que si le dejas un saco en la puerta, por la mañana hay una piedra en su sitio. Que a su abuelo ya se lo contaban.

Día 2
He preguntado en la venta. Unos dicen que es un oso y otros que un hombre que se perdió de chico. Nadie lo ha visto, pero todos conocen a uno que sí. Voy a investigarlo.

Día 5
Llevo tres noches con la despensa abierta y la cámara encima de la mesa. Nada.

Día 8
Existe. Criatura 01. Más de dos metros, pelo por todas partes y un gorro rojo. Se llevó un saco de sal. No corrió.

Día 11
He seguido el reguero de sal monte arriba hasta un río. Criatura 02. Frota dos piedras encima de un barreño. Lleva así cuatro horas. El dedo es mío.

Día 16
Criatura 03. Estaba en el arcén, con una furgoneta, vendiéndole la sal a una señora. Ella le regateaba.

Día 17
He hablado con la señora. Dice que es un mono, que se llama Glutamato y que le compra desde hace años, como todas. Que si yo no lo sabía.

Día 18
En la plaza hay un bando con su cara. Por cómo está el papel, lleva ahí mucho tiempo. Paso por delante todos los días.

Día 22
Me ha escrito un doctor. Sabe que lo investigo, se lo ha dicho la señora. Él también lo estudia. He quedado con él.

Día 23
El doctor me ha contado lo que sabe. Que vive solo y no le gusta que le agobien. Que subió a hacerle experimentos con un bote, una probeta y un cuaderno, y a la media hora el cuaderno lo tenía el mono. Que le cambió la muestra por azúcar y tardó dos meses en darse cuenta. Que otro día le quitó la bata y le pasó consulta, y que acertó. Me ha dado dos fotos.

Día 24
He dejado un saco en la puerta.

Día 25
Había una piedra en su sitio.

Día 30
Ya no queda nada que investigar. Lo sabía todo el mundo menos yo. Pero no me lo quito de la cabeza. Igual le hago una canción.

Día 38
Ya se la he escrito. Se llama «Glutamato, el mono sódico». La saco en el disco que estoy haciendo.

Día 40
He puesto la maqueta en la era, para que la oyeran el doctor, la señora, Josete y la tía Tere. En el segundo estribillo ha aparecido él. No lo había avisado nadie. Se ha puesto delante, se ha agachado y ha empezado a bailar, y los demás detrás, haciendo lo mismo, sin mirarse. Luego ha tirado la sal.

He flipado pepinillos en Dolby Surround. Hay foto.`,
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
    notes: 'notas.txt',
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
    language: 'Idioma',
    backToAlbum: 'Volver al disco',
    shutDown: 'Apagar el cortijo',
    minimize: (title) => `Minimizar ${title}`,
    maximize: (title) => `Maximizar ${title}`,
    restoreSize: (title) => `Restaurar ${title}`,
    close: (title) => `Cerrar ${title}`,
    upTo: (folder) => `Subir a ${folder}`,
    count: (n) => `${n} ${n === 1 ? 'objeto' : 'objetos'}`,
    printNotice: 'Imprimir bando',
    percent: (n) => `${n} %`,
    plan: '. Su plan incluye 12 × 8 píxeles por recuerdo.',
    madeWithAi: '. Fotos hechas con IA.',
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
