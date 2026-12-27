import type { Copy } from './copy'

/** The jokes, retold in Galician. Song titles and lyrics stay in Spanish. */

const ok = 'Aceptar'
const adapter = 'Adaptador de carga ortopédico-universal'
const giveItBack = 'Devólveme a morte'

export const gl: Copy = {
  ok,
  adapter,
  folders: {
    proyectos: 'Proxectos',
    disco: 'disco',
    letras: 'letras (a man)',
    criatura: 'investigación criatura',
    paquita: 'Backup Paquita',
    fotos: 'Fotos',
    casting: 'casting superidol paquita jaen',
  },
  prompt:
    'disco de cortijo-punk oldschool tipo 2026 ou asi. simula antigos modelos xerativos da época. que pareza crible, non cometas erros porfa',
  instrumental: '(Instrumental. 0 palabras, escritas a man.)',
  alerts: {
    welcome: {
      title: 'Sabía vostede que…?',
      text: [
        'Para abrir as cousas hai que premelas dúas veces, coma antigamente.',
        'No móbil abonda cunha.',
      ],
      buttons: [ok],
    },
    noAdapter: {
      title: 'Xestor de melloras',
      text: [
        'Non se pode activar.',
        'Conecte o adaptador de carga ortopédico-universal e ténteo de novo.',
      ],
      buttons: [ok, 'Buscar na tenda'],
    },
    shop: {
      title: 'Tenda de melloras',
      text: [
        `${adapter}: esgotado desde 3871.`,
        'Outros clientes tampouco o atoparon.',
      ],
      buttons: [ok],
    },
    duende: {
      title: 'Renovar o duende',
      text: [
        'A súa licenza de duende caducou en 3987.',
        'Para renovala fai falta duende.',
      ],
      buttons: [ok],
    },
    deathNeedsAdapter: {
      title: 'Papeleira',
      text: [
        'Non se pode restaurar «A morte».',
        'Falta o adaptador de carga ortopédico-universal.',
      ],
      buttons: [ok],
    },
    deathReady: {
      title: 'A morte',
      text: ['«A morte» está lista.', 'Aplícase desde o Xestor de melloras.'],
      buttons: ['Abrir o xestor', 'Agora non'],
    },
    adapterFound: {
      title: 'Atopouse hardware novo',
      text: [`${adapter}.`, 'Tíñao enchufado o deus do tempo.'],
      buttons: ['Abrir o xestor', 'Despois'],
    },
    death1: {
      title: 'Baixa da eternidade',
      text: [
        'Seguro que quere darse de baixa da eternidade?',
        'Perderá todas as súas vantaxes: os sensores, os brazos e os anuncios.',
      ],
      buttons: ['Seguir sendo eterno', 'Continuar coa baixa'],
    },
    death2: {
      title: 'Unha oferta só para vostede',
      text: [
        'Quede tres séculos máis ao 50 % e regalámoslle un recordo en alta resolución.',
        'Sabemos o que lle convén. Levamos dous mil anos escollendo por vostede.',
      ],
      buttons: ['Aceptar a oferta', 'Non, grazas'],
    },
    death3: {
      title: 'Último aviso',
      text: [
        'A morte é permanente e non admite devolución.',
        'Os brazos tensores piden que o reconsidere.',
      ],
      buttons: ['Reconsiderar', giveItBack],
    },
    binUndeletable: {
      title: 'Papeleira',
      text: ['«A morte» non se pode eliminar.', 'Xa o tentaron en 2790.'],
      buttons: [ok],
    },
    noDeath: {
      title: 'Apagar o cortijo',
      text: [
        'Non se pode apagar o cortijo.',
        '«A morte» non está instalada neste equipo.',
      ],
      buttons: [ok, giveItBack],
    },
    claim: {
      title: 'Reclamacións',
      text: [
        'Recibimos a súa solicitude.',
        'É vostede o número 4.812.339.201 da cola.',
      ],
      buttons: ['Agardar'],
    },
    sadness: {
      title: 'Administrador de tarefas',
      text: ['tristeza.exe finalizou.', 'tristeza.exe reiniciouse.'],
      buttons: ['É normal'],
    },
    notResponding: {
      title: 'Administrador de tarefas',
      text: ['non_te_raies.exe non responde.', 'Está taciturno e pensativo.'],
      buttons: ['Non te raies'],
    },
    diary1: {
      title: 'Diario',
      text: ['Usuario ou contrasinal incorrectos.'],
      buttons: [ok],
    },
    diary2: {
      title: 'Diario',
      text: [
        'Usuario ou contrasinal incorrectos.',
        'Pista: o que me prometiches.',
      ],
      buttons: [ok],
    },
    diary3: {
      title: 'Diario',
      text: ['Iso non é o que me prometiches.'],
      buttons: [ok],
    },
    diary4: {
      title: 'Entrevista con mi diálogo',
      text: ['Déixame en paz.'],
      buttons: [ok, ok],
    },
    diary5: {
      title: 'Entrevista con mi diálogo',
      text: ['Dígoche, déixame en paz.'],
      buttons: [ok, ok],
    },
    diary6: {
      title: 'Entrevista con mi diálogo',
      text: ['Dígome a min mesma: déixame en paz.'],
      buttons: [ok, ok],
    },
    arms1: {
      title: 'Brazos tensores',
      text: ['Agora non se poden desactivar.', 'Hai unha bulería a medias.'],
      buttons: [ok],
    },
    arms2: {
      title: 'Brazos tensores',
      text: [
        'Para desactivalos fai falta unha man libre.',
        'As dúas son brazos tensores.',
      ],
      buttons: [ok],
    },
    arms3: {
      title: 'Brazos tensores',
      text: ['Consultando os brazos…', 'Os brazos votaron que non.'],
      buttons: [ok],
    },
    arms4: {
      title: 'Brazos tensores',
      text: [
        'Non ten permiso para desactivalos.',
        'Pídallo ao administrador do equipo: os brazos.',
      ],
      buttons: [ok],
    },
  },
  switching: {
    manu: ['Pechando a sesión de Antonio…', 'Espertando a Manu. Non quería.'],
    antonio: ['Deixando a Manu coas súas cousas…', 'Avisando a Antonio…'],
  },
  memories: {
    olivos: 'as oliveiras.jpg',
    jilguero: 'o xílgaro.avi',
    venta: 'a pousada de Josete.jpg',
    abuelo: 'o vello á fresca.jpg',
    cara: 'eu (antes).jpg',
    jazmin: 'cheiro a xasmín.wav',
  },
  photos: {
    bautizo: {
      name: 'o meu bautizo 1987.jpg',
      alt: 'Porta da igrexa dunha vila branca. Unha madriña de azul ergue un bebé con faldrón e un guedello negro que lle tapa a fronte. O brazo de alguén métese por diante.',
    },
    comunion: {
      name: 'comuñon (non queria) 1996.jpg',
      alt: 'Banquete de comuñón. Un neno vestido de mariñeiro, con floco negro e moi serio, mira o seu xeado mentres os maiores brindan por riba del.',
    },
    yo: {
      name: 'eu.jpg',
      alt: 'Retrato de Manu adolescente con suadoiro negro, floco e cara de sono, sobre fondo gris.',
    },
    valvulas: {
      name: 'as valvulas (mama para xa) 2002.jpg',
      alt: 'Cociña da casa. Manu, con catro válvulas na fronte e un suadoiro de «Mi romance con el Chema», atura que súa nai lle belisque a cara.',
    },
    docu: {
      name: 'docu.jpg',
      alt: 'Documento de identidade do país ficticio de Portones, a nome de Manuel Pena Moreno, nado en Bélmez Viejo en 1987. Foto en branco e negro de Manu adolescente e a súa sinatura.',
    },
    playa: {
      name: 'praia outra vez 2341.jpg',
      alt: 'Praia chea de familias. Manu, de negro e coa carapucha posta, sentado baixo un parasol cunha tallada de sandía. Un dedo tapa unha esquina.',
    },
    fiesta: {
      name: 'festa tia tere 2987.jpg',
      alt: 'Un curral de noite, con lámpadas. Manu, con camiseta negra de Køseki e mangas de raias vermellas, medio sorrí. Detrás ri unha señora cun brazo ortopédico.',
    },
    borrar: {
      name: 'festa tia tere 2987 - BORRAR.jpg',
      alt: 'A mesma escena, movida: a Manu vénselle dúas cabezas e as mangas feitas un borrón.',
    },
    paquita: {
      name: 'paquita no curral 3312.jpg',
      alt: 'Concerto nun curral. Paquita la Lenta baila diante dunha bandeirola de lunares vermellos. En primeiro plano, de costas, Manu salta cos puños en alto e a camiseta dos Bélmez Paquiters.',
    },
    losDos: {
      name: 'paquita no curral, os dous 3312.jpg',
      alt: 'No mesmo concerto, Manu e o seu colega, suados e abrazados, miran á cámara. O colega ri; Manu, case.',
    },
    cumple: {
      name: 'aniversario 1987.jpg',
      alt: 'Cociña en penumbra. Manu, con gorro de cartón, mira moi serio unha torta con moitísimas candeas entre dous anciáns que lle cantan.',
    },
    plaza: {
      name: 'a praza, nada 4095.jpg',
      alt: 'Praza dunha vila ao anoitecer, despois de chover. Manu, xa maior e con canas, fuma nun banco mirando ao chan. Ao seu carón, un amigo con coleta e camiseta de Alcoi lea un cigarro mentres lle fala.',
    },
  },
  antonio: {
    brazos: {
      name: 'probando os brazos.jpg',
      alt: 'Unha cociña de noite. Antonio, con coleta longa, pela unha mandarina mentres outros dous brazos, mecánicos e de cor óso, lle tocan a guitarra. Na mesa hai un hule de froitas e un café con leite.',
    },
    camino: {
      name: 'paquita no camiño.jpg',
      alt: 'Autofoto de Paquita a pleno sol, nun camiño entre oliveiras. Leva un pano vermello no pelo e outro ao pescozo, sorrí e tende a man cara á cámara. Ao fondo vese a vila.',
    },
    venta: {
      name: 'pousada josete (non se ve ren).jpg',
      alt: 'Néboa pechada, co flash rebotando nas pingas. Case non se adiviñan un letreiro vermello de «VENTA» e unha porta acesa con alguén de pé.',
    },
    jilguero: {
      name: 'o xilgaro é o puntiño.jpg',
      alt: 'Ceo anubrado sobre un outeiro de oliveiras. No cable da luz, moi lonxe, hai un puntiño que é un paxaro. Un dedo tapa unha esquina.',
    },
    criticando: {
      name: 'aqui rexoubando.jpg',
      alt: 'Unha esquina da vila, de noite. Catro persoas maiores sentadas á fresca murmuran e rin. Unha señora de negro, cun brazo ortopédico, mira moi seria á cámara. Antonio érguese da cadeira para arrimarse a escoitar.',
    },
    tere: {
      name: 'a tia tere (non se decatou de que a vexo).jpg',
      alt: 'Desde dentro dun coche. A tía Tere, de negro, cóntalle algo ao oído a unha veciña e tapa a boca coa man ortopédica. A veciña, coa bolsa da compra, leva a man ao peito.',
    },
  },
  casting: {
    tractor:
      'Está amencendo. No retrovisor dun tractor, Paquita, cun rolo no floco e unha chaqueta de traballo enriba das lentexoulas, píntase un ollo e faise a foto á vez. Detrás hai unha galiña.',
    azada:
      'Unha eira cunha antena parabólica xigante ao fondo. Paquita, con top de lentexoulas, saia negra e botas de traballo, canta usando de micrófono o mango dun sacho e sinala a cámara. No chan hai unha cruz de cinta vermella e, sobre unha bala de palla, unha radiocasete.',
    remate:
      'A mesma eira. Paquita remata un xiro á pata coxa, xusto enriba da cruz, co sacho nunha man e dous dedos en uve xunto ao ollo.',
    cola: 'A entrada dun auditorio municipal, nun día gris e mollado. Baixo unha pancarta de «Casting Superidol Jaén» fan cola, cos seus dorsais, un robot con perruca, un rapaz con topete, unha señora de negro, un home con gorra e traxe branco e tres mulleres coa mesma saia rosa.',
    dorsal:
      'Na mesma escalinata, Paquita posa co dorsal 197, chaquetiña vermella, saia turquesa de lunares e botas de campo. Nunha bolsa de plástico leva unhas botas brancas de tacón. Un dedo tapa unha esquina.',
    jurado:
      'O auditorio, visto ás agachadas desde detrás do pano. O home do traxe branco canta coa man no peito. Na mesa do xurado están unha señora de vermello co pelo cardado, un home de chaqueta morada que parece durmido e un ordenador vello cun 4 na pantalla.',
    actuacion:
      'O escenario, visto desde as butacas. Paquita, co dorsal 197 e as botas brancas postas, fai o mesmo remate que ensaiaba na eira, co pé de micro na man. O xurado mira para ela, de costas á cámara.',
  },
  creature: {
    criatura1: {
      name: 'criatura 01.jpg',
      alt: 'Foto con flash dentro dunha casa. Un ser enorme e peludo, metade simio e metade persoa, con gorro vermello e unha pedra ao pescozo, sae da despensa cun saco de sal que se vai baleirando.',
    },
    criatura2: {
      name: 'criatura 02.jpg',
      alt: 'O mesmo ser, sentado na beira dun río con codias de sal, frega dúas pedras sobre un barreño azul. Un dedo tapa a esquina.',
    },
    criatura3: {
      name: 'criatura 03.jpg',
      alt: 'Vista desde un coche, con raias de cinta de vídeo. Xunto a unha furgoneta chea de sacos de sal, unha señora con bata rosa e a bolsa da compra regatea co mono, que agarda coa man aberta.',
    },
    bando: {
      name: 'bando.jpg',
      alt: 'Cartel vello cravado nunha parede encalada, cun gravado do mono. Di, en castelán: «BANDO. BÚSCASE. GLUTAMATO. FAGO SABER: Que anda escapado por estes montes un mono que trafica cos sales do río. SINAIS: Grande, adulto e feito. Pelo alborotado, gorro colorado, sal nos ollos e unha pedra por colar. Nariz, regular. Quen o vir pola montaña dará aviso e non o abafará. 1.000 PESETAS».',
    },
    doctor1: {
      name: 'doutor 1.jpg',
      alt: 'Unha cova cun laboratorio de campaña. Un doutor calvo, de barba negra, está atordado nunha cadeira de plástico, cunha bota fóra. Ao seu carón, o mono toma notas nun caderno.',
    },
    doctor2: {
      name: 'doutor 2.jpg',
      alt: 'A mesma cova. Agora o mono leva a bata e auscúltalle a calva ao doutor, que saca a lingua.',
    },
    era: {
      name: 'Glutamato na eira.jpg',
      alt: 'De noite, nunha eira, o mono baila agachado e lanza sal por riba do ombreiro. Detrás fan o mesmo un robot cociñeiro, o doutor, a señora e unha muller de negro cun brazo ortopédico. Unha galiña marcha.',
    },
  },
  creatureNotes: `Día 1
Un vello que estaba á fresca contoume que na serra vive unha criatura. Que baixa de noite buscar sal. Que se lle deixas un saco na porta, pola mañá hai unha pedra no seu sitio. Que ao seu avó xa llo contaban.

Día 2
Preguntei na pousada. Uns din que é un oso e outros que un home que se perdeu de pequeno. Ninguén o viu, pero todos coñecen un que si. Vouno investigar.

Día 5
Levo tres noites coa despensa aberta e a cámara enriba da mesa. Nada.

Día 8
Existe. Criatura 01. Máis de dous metros, pelo por todas partes e un gorro vermello. Levou un saco de sal. Non correu.

Día 11
Seguín o rastro de sal monte arriba ata un río. Criatura 02. Frega dúas pedras enriba dun barreño. Leva así catro horas. O dedo é meu.

Día 16
Criatura 03. Estaba na beiravía, cunha furgoneta, vendéndolle o sal a unha señora. Ela regateaba con el.

Día 17
Falei coa señora. Di que é un mono, que se chama Glutamato e que lle compra desde hai anos, coma todas. Que se eu non o sabía.

Día 18
Na praza hai un bando coa súa cara. Por como está o papel, leva aí moito tempo. Paso por diante todos os días.

Día 22
Escribiume un doutor. Sabe que o investigo, díxollo a señora. El tamén o estuda. Quedei con el.

Día 23
O doutor contoume o que sabe. Que vive só e non lle gusta que o abafen. Que subiu facerlle experimentos cun bote, unha probeta e un caderno, e á media hora o caderno tíñao o mono. Que lle cambiou a mostra por azucre e tardou dous meses en decatarse. Que outro día lle quitou a bata e lle pasou consulta, e que acertou. Deume dúas fotos.

Día 24
Deixei un saco na porta.

Día 25
Había unha pedra no seu sitio.

Día 30
Xa non queda nada que investigar. Sabíao todo o mundo menos eu. Pero non o quito da cabeza. Se cadra fágolle unha canción.

Día 38
Xa lla escribín. Chámase «Glutamato, el mono sódico». Sácoa no disco que estou a facer.

Día 40
Puxen a maqueta na eira, para que a oísen o doutor, a señora, Josete e a tía Tere. No segundo retrouso apareceu el. Non o avisara ninguén. Púxose diante, agachouse e empezou a bailar, e os demais detrás, facendo o mesmo, sen mirarse. Logo tirou o sal.

Flipei pepiniños en Dolby Surround. Hai foto.`,
  upgrades: {
    sensors: { name: 'Sensores', note: 'Activos. Non se poden desactivar.' },
    arms: {
      name: 'Brazos tensores para guitarra',
      note: 'Activos. Rascan e puntean sen que teña que pensar.',
    },
    valves: {
      name: 'Válvulas frontais (par)',
      note: 'Tapan só media cara.',
    },
    memory: { name: 'Memoria ampliada', note: 'Con anuncios.' },
    duende: { name: 'Duende', note: 'Licenza caducada en 3987.' },
  },
  death: {
    name: 'A morte',
    note: 'Incluída de serie ata 2090. Xa se pode aplicar.',
  },
  dying: [
    'Desconectando os sensores…',
    'Convencendo os brazos…',
    'Cancelando 3.412 subscricións…',
    'Devolvéndolle as lentes…',
    'Soltando o xílgaro…',
    'Sacando a cadeira á fresca…',
  ],
  dyingDone: 'Todo listo. Xa pode vostede apagar o cortijo.',
  tasks: {
    sadness: { name: 'tristeza.exe', cpu: '', time: '2.000 anos' },
    dontSweatIt: {
      name: 'non_te_raies.exe',
      cpu: 'Non responde',
      time: '1.985 anos',
    },
    fringe: { name: 'floco.dll', cpu: '50 %', time: 'media cara' },
    valves: { name: 'valvulas_fronte.sys', cpu: '1 %', time: 'estética' },
  },
  titles: {
    notes: 'notas.txt',
    photos: 'Fotos',
    memories: 'Recordos',
    popup: 'Recordos Premium',
    popupAgain: 'PARABÉNS!!!',
    upgrades: 'Xestor de melloras',
    diary: 'Diario',
    bin: 'Papeleira',
    tasks: 'Administrador de tarefas',
    dying: 'Aplicando a morte',
    users: 'Cambiar de usuario',
  },
  ui: {
    heading: (user) => `escritorio de ${user}`,
    start: 'Inicio',
    openWindows: 'Xanelas abertas',
    language: 'Idioma',
    backToAlbum: 'Volver ao disco',
    shutDown: 'Apagar o cortijo',
    minimize: (title) => `Minimizar ${title}`,
    maximize: (title) => `Maximizar ${title}`,
    restoreSize: (title) => `Restaurar ${title}`,
    close: (title) => `Pechar ${title}`,
    upTo: (folder) => `Subir a ${folder}`,
    count: (n) => `${n} ${n === 1 ? 'obxecto' : 'obxectos'}`,
    printNotice: 'Imprimir o bando',
    percent: (n) => `${n} %`,
    plan: '. O seu plan inclúe 12 × 8 píxeles por recordo.',
    madeWithAi: '. Fotos feitas con IA.',
    activate: 'Activar',
    deactivate: 'Desactivar',
    renew: 'Renovar',
    apply: 'Aplicar',
    on: (action, item) => `${action} ${item}`,
    adapterOk: 'Conectado. Nótase.',
    adapterMissing: 'Non atopado :( Última localización coñecida: cortijo.exe',
    next: 'Continuar',
    diaryOwner: 'Este diario é de Paquita.',
    username: 'Usuario',
    password: 'Contrasinal',
    logIn: 'Entrar',
    notStored: 'O que escriba aquí non se garda nin se envía.',
    restore: 'Restaurar',
    emptyBin: 'Baleirar a papeleira',
    view: 'Vista',
    processes: 'Procesos',
    performance: 'Rendemento',
    processesOf: (user) => `Procesos de ${user}`,
    endTask: 'Finalizar a tarefa',
    performanceNow: 'Rendemento: 0 %.',
    notPerformative: 'Non é performativo.',
    loggedIn: 'Sesión iniciada',
    noPassword: 'Sen contrasinal',
    thanks: 'Grazas polo teu tempo',
  },
  popup: {
    shout: 'Este recordo non está incluído no seu plan',
    text: 'Para velo en resolución completa, imprima o cupón e envíeo por correo postal cun cheque.',
    shoutAgain: 'PARABÉNS!!!',
    textAgain:
      'É vostede o visitante número 1.000.000 dos seus propios recordos. Gañou este cupón, que é o mesmo de antes.',
    print: 'Imprimir o cupón',
    no: 'Non, grazas',
    noAgain: 'Xa non quero recordar',
  },
  coupon: {
    label: 'Cupón de recuperación de recordos',
    cut: 'Recórtese pola liña de puntos',
    title: ['CUPÓN DE RECUPERACIÓN', 'DE RECORDOS'],
    subtitle: 'Para estados e recordos perdidos por non poder pagar',
    stamp: 'PEGUE AQUÍ O SEU SELO',
    stampNote: '(se atopa algún)',
    yes: 'SI! Quero que me devolvan o seguinte:',
    claims: [
      ['Un recordo solto, a escoller pola empresa', '9.995 pts.'],
      ['Cheiro a xasmín (require nariz)', '14.995 pts.'],
      ['O xílgaro, light ad edition', '4.995 pts.'],
      ['Duende, licenza mensual', 'consultar'],
      ['A morte', 'esgotada'],
    ],
    fields: [
      'Nome ou número de serie',
      'Como se chamaba antes das melloras',
      'Último recordo do que está seguro',
    ],
    installed: 'Melloras instaladas:',
    parts: [
      'sensores',
      'brazos tensores',
      'válvulas na fronte',
      'non me lembro',
    ],
    sendTo: 'Envíe este cupón e o seu cheque a:',
    address: ['Pousada de Josete o humanoide, s/n', 'Tras a néboa'],
    signature: 'Sinatura do titular (ou de quen quede dentro)',
    smallPrint:
      'Prazo de entrega: 28 séculos laborables. Os recordos sérvense en baixa resolución e non admiten devolución, aínda que non sexan seus. Non se acepta efectivo, tarxeta nin pena. Oferta válida ata o 31 de febreiro de 4095.',
    number: 'Cupón n.º',
    credit: [
      'Isto é parte dun disco. Non mande cartos a ninguén.',
      'Ou si, eu non son ninguén para dicirlle o que debe facer.',
    ],
  },
  game: {
    verse: 'Verso',
    time: 'Tempo',
    bones: 'Ósos',
    sound: 'Son',
    jump: 'Saltar',
    other: 'Cagar',
    otherHint: 'Espazo: cagar',
    label: 'Xogo: frechas para moverse, espazo para saltar',
    loop: 'Outro verso en bucle',
    intro:
      'O deus do tempo meteute nun verso que non acaba. Sube ao cortijo antes de que o rebobine.',
    clocks:
      'Os reloxos son os seus mortos. Písaos: alongan o verso e deixan os ósos para que fagas unha escaleira. Se os pisas a contratempo, cando se acenden, valen o dobre.',
    keys: 'Frechas para moverte, espazo para saltar.',
    start: 'Subir ao cortijo',
    wonTitle: 'O tempo parou',
    result: (verses, time) => `Versos: ${verses}. Tempo: ${time}.`,
    won: 'Detrás da nai de todos os reloxos hai un cable. Vai dar a un adaptador de carga ortopédico-universal.',
    unplug: 'Desenchufalo',
    left: 'Esquerda',
    right: 'Dereita',
  },
}
