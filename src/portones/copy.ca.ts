import type { Copy } from './copy'

/** The jokes, retold in Catalan. Song titles and lyrics stay in Spanish. */

const ok = 'D’acord'
const adapter = 'Adaptador de càrrega ortopèdic-universal'
const giveItBack = 'Torna’m la mort'

/** "de l’Antonio", "del Manu". Names always carry their article. */
const of = (name: string) =>
  /^[aeiou]/i.test(name) ? `de l’${name}` : `del ${name}`

export const ca: Copy = {
  ok,
  adapter,
  folders: {
    proyectos: 'Projectes',
    disco: 'disc',
    letras: 'lletres (a mà)',
    criatura: 'investigació criatura',
    paquita: 'Backup Paquita',
    fotos: 'Fotos',
    casting: 'càsting superidol paquita jaen',
  },
  prompt:
    'disc de cortijo-punk oldschool tipus 2026 o aixi. simula models generatius antics de l’època. que sembli creïble, no cometis errors sisplau',
  instrumental: '(Instrumental. 0 paraules, escrites a mà.)',
  alerts: {
    welcome: {
      title: 'Sabia vostè que…?',
      text: [
        'Per obrir les coses s’han de prémer dues vegades, com antigament.',
        'Al mòbil n’hi ha prou amb una.',
      ],
      buttons: [ok],
    },
    noAdapter: {
      title: 'Gestor de millores',
      text: [
        'No es pot activar.',
        'Connecti l’adaptador de càrrega ortopèdic-universal i torni-ho a provar.',
      ],
      buttons: [ok, 'Busca a la botiga'],
    },
    shop: {
      title: 'Botiga de millores',
      text: [
        `${adapter}: exhaurit des del 3871.`,
        'Altres clients tampoc no el van trobar.',
      ],
      buttons: [ok],
    },
    duende: {
      title: 'Renovar el duende',
      text: [
        'La seva llicència de duende va caducar el 3987.',
        'Per renovar-la cal duende.',
      ],
      buttons: [ok],
    },
    deathNeedsAdapter: {
      title: 'Paperera',
      text: [
        'No es pot restaurar «La mort».',
        'Falta l’adaptador de càrrega ortopèdic-universal.',
      ],
      buttons: [ok],
    },
    deathReady: {
      title: 'La mort',
      text: ['«La mort» és a punt.', 'S’aplica des del Gestor de millores.'],
      buttons: ['Obre el gestor', 'Ara no'],
    },
    adapterFound: {
      title: 'S’ha trobat maquinari nou',
      text: [`${adapter}.`, 'El tenia endollat el déu del temps.'],
      buttons: ['Obre el gestor', 'Després'],
    },
    death1: {
      title: 'Baixa de l’eternitat',
      text: [
        'Segur que vol donar-se de baixa de l’eternitat?',
        'Perdrà tots els avantatges: els sensors, els braços i els anuncis.',
      ],
      buttons: ['Vull continuar sent etern', 'Continua amb la baixa'],
    },
    death2: {
      title: 'Una oferta només per a vostè',
      text: [
        'Quedi’s tres segles més al 50 % i li regalem un record en alta resolució.',
        'Sabem què li convé. Fa dos mil anys que triem per vostè.',
      ],
      buttons: ['Accepta l’oferta', 'No, gràcies'],
    },
    death3: {
      title: 'Últim avís',
      text: [
        'La mort és permanent i no admet devolució.',
        'Els braços tensors demanen que s’ho repensi.',
      ],
      buttons: ['M’ho repenso', giveItBack],
    },
    binUndeletable: {
      title: 'Paperera',
      text: ['«La mort» no es pot eliminar.', 'Ja ho van intentar el 2790.'],
      buttons: [ok],
    },
    noDeath: {
      title: 'Apagar el cortijo',
      text: [
        'No es pot apagar el cortijo.',
        '«La mort» no està instal·lada en aquest equip.',
      ],
      buttons: [ok, giveItBack],
    },
    claim: {
      title: 'Reclamacions',
      text: [
        'Hem rebut la seva sol·licitud.',
        'Vostè és el número 4.812.339.201 de la cua.',
      ],
      buttons: ['M’espero'],
    },
    sadness: {
      title: 'Administrador de tasques',
      text: ['tristesa.exe ha finalitzat.', 'tristesa.exe s’ha reiniciat.'],
      buttons: ['És normal'],
    },
    notResponding: {
      title: 'Administrador de tasques',
      text: ['no_et_ratllis.exe no respon.', 'Està taciturn i pensatiu.'],
      buttons: ['No et ratllis'],
    },
    diary1: {
      title: 'Diari',
      text: ['Usuari o contrasenya incorrectes.'],
      buttons: [ok],
    },
    diary2: {
      title: 'Diari',
      text: [
        'Usuari o contrasenya incorrectes.',
        'Pista: el que em vas prometre.',
      ],
      buttons: [ok],
    },
    diary3: {
      title: 'Diari',
      text: ['Això no és el que em vas prometre.'],
      buttons: [ok],
    },
    diary4: {
      title: 'Entrevista con mi diálogo',
      text: ['Deixa’m en pau.'],
      buttons: [ok, ok],
    },
    diary5: {
      title: 'Entrevista con mi diálogo',
      text: ['T’ho dic, deixa’m en pau.'],
      buttons: [ok, ok],
    },
    diary6: {
      title: 'Entrevista con mi diálogo',
      text: ['M’ho dic a mi mateixa: deixa’m en pau.'],
      buttons: [ok, ok],
    },
    arms1: {
      title: 'Braços tensors',
      text: ['Ara no es poden desactivar.', 'Hi ha una bulería a mitges.'],
      buttons: [ok],
    },
    arms2: {
      title: 'Braços tensors',
      text: [
        'Per desactivar-los cal una mà lliure.',
        'Totes dues són braços tensors.',
      ],
      buttons: [ok],
    },
    arms3: {
      title: 'Braços tensors',
      text: ['Consultant-ho amb els braços…', 'Els braços han votat que no.'],
      buttons: [ok],
    },
    arms4: {
      title: 'Braços tensors',
      text: [
        'No té permís per desactivar-los.',
        'Demani’l a l’administrador de l’equip: els braços.',
      ],
      buttons: [ok],
    },
  },
  switching: {
    manu: ['Tancant la sessió de l’Antonio…', 'Despertant el Manu. No volia.'],
    antonio: ['Deixant el Manu amb les seves coses…', 'Avisant l’Antonio…'],
  },
  memories: {
    olivos: 'les oliveres.jpg',
    jilguero: 'la cadernera.avi',
    venta: 'l’hostal del Josete.jpg',
    abuelo: 'el vell a la fresca.jpg',
    cara: 'jo (abans).jpg',
    jazmin: 'olor de gessamí.wav',
  },
  photos: {
    bautizo: {
      name: 'el meu bateig 1987.jpg',
      alt: 'Porta de l’església d’un poble blanc. Una padrina de blau aixeca un nadó amb faldó i un ble negre que li tapa el front. El braç d’algú es cola per davant.',
    },
    comunion: {
      name: 'comunio (no volia) 1996.jpg',
      alt: 'Banquet de comunió. Un nen vestit de mariner, amb serrell negre i molt seriós, mira el seu gelat mentre els grans brinden per damunt seu.',
    },
    yo: {
      name: 'jo.jpg',
      alt: 'Retrat del Manu adolescent amb dessuadora negra, serrell i cara de son, sobre fons gris.',
    },
    valvulas: {
      name: 'les valvules (mama para ja) 2002.jpg',
      alt: 'Cuina de casa. El Manu, amb quatre vàlvules al front i una dessuadora de «Mi romance con el Chema», aguanta que la seva mare li pessigui la cara.',
    },
    docu: {
      name: 'carnet.jpg',
      alt: 'Document d’identitat del país fictici de Portones, a nom de Manuel Pena Moreno, nascut a Bélmez Viejo el 1987. Foto en blanc i negre del Manu adolescent i la seva signatura.',
    },
    playa: {
      name: 'platja un altre cop 2341.jpg',
      alt: 'Platja plena de famílies. El Manu, de negre i amb la caputxa posada, assegut sota un para-sol amb un tall de síndria. Un dit tapa un cantó.',
    },
    fiesta: {
      name: 'festa tia tere 2987.jpg',
      alt: 'Un corral de nit, amb bombetes. El Manu, amb samarreta negra de Køseki i mànigues de ratlles vermelles, mig somriu. Al darrere riu una senyora amb un braç ortopèdic.',
    },
    borrar: {
      name: 'festa tia tere 2987 - ESBORRAR.jpg',
      alt: 'La mateixa escena, moguda: al Manu se li veuen dos caps i les mànigues fetes una taca borrosa.',
    },
    paquita: {
      name: 'la paquita al corral 3312.jpg',
      alt: 'Concert en un corral. Paquita la Lenta balla davant d’una banderola de pics vermells. En primer pla, d’esquena, el Manu salta amb els punys enlaire i la samarreta dels Bélmez Paquiters.',
    },
    losDos: {
      name: 'la paquita al corral, tots dos 3312.jpg',
      alt: 'Al mateix concert, el Manu i el seu col·lega, suats i abraçats, miren a la càmera. El col·lega riu; el Manu, quasi.',
    },
    cumple: {
      name: 'aniversari 1987.jpg',
      alt: 'Cuina en penombra. El Manu, amb barret de cartró, mira molt seriós un pastís amb moltíssimes espelmes entre dos ancians que li canten.',
    },
    plaza: {
      name: 'la plaça, res 4095.jpg',
      alt: 'Plaça d’un poble, al vespre i acabada de ploure. El Manu, ja gran i amb cabells blancs, fuma en un banc mirant a terra. Al seu costat, un amic amb cua i samarreta d’Alcoi es fa una cigarreta mentre li parla.',
    },
  },
  antonio: {
    brazos: {
      name: 'provant els braços.jpg',
      alt: 'Una cuina de nit. L’Antonio, amb cua llarga, pela una mandarina mentre dos braços més, mecànics i de color d’os, li toquen la guitarra. A la taula hi ha un hule de fruites i un cafè amb llet.',
    },
    camino: {
      name: 'la paquita pel cami.jpg',
      alt: 'Autofoto de la Paquita a ple sol, en un camí entre oliveres. Porta un mocador vermell als cabells i un altre al coll, somriu i allarga la mà cap a la càmera. Al fons es veu el poble.',
    },
    venta: {
      name: 'hostal josete (no shi veu re).jpg',
      alt: 'Boira tancada, amb el flaix rebotant a les gotes. A penes s’endevinen un rètol vermell de «VENTA» i una porta il·luminada amb algú dret.',
    },
    jilguero: {
      name: 'la cadernera es el puntet.jpg',
      alt: 'Cel ennuvolat sobre un turó d’oliveres. Al cable de la llum, molt lluny, hi ha un puntet que és un ocell. Un dit tapa un cantó.',
    },
    criticando: {
      name: 'aqui criticant.jpg',
      alt: 'Una cantonada del poble, de nit. Quatre persones grans assegudes a la fresca xiuxiuegen i riuen. Una senyora de negre, amb un braç ortopèdic, mira molt seriosa a la càmera. L’Antonio s’aixeca de la cadira per acostar-se a escoltar.',
    },
    tere: {
      name: 'la tia tere (no sha enterat que la veig).jpg',
      alt: 'Des de dins d’un cotxe. La tia Tere, de negre, diu alguna cosa a cau d’orella a una veïna i es tapa la boca amb la mà ortopèdica. La veïna, amb la bossa de la compra, es porta la mà al pit.',
    },
  },
  casting: {
    tractor:
      'Està clarejant. Al retrovisor d’un tractor, la Paquita, amb un rul·lo al serrell i una jaqueta de feina damunt dels lluentons, es pinta un ull i es fa la foto alhora. Al darrere hi ha una gallina.',
    azada:
      'Una era amb una antena parabòlica gegant al fons. La Paquita, amb top de lluentons, faldilla negra i botes de treball, canta fent servir de micròfon el mànec d’una aixada i assenyala la càmera. A terra hi ha una creu de cinta vermella i, damunt d’una bala de palla, un radiocasset.',
    remate:
      'La mateixa era. La Paquita remata un gir a peu coix, just damunt de la creu, amb l’aixada en una mà i dos dits fent la V al costat de l’ull.',
    cola: 'L’entrada d’un auditori municipal, en un dia gris i moll. Sota una pancarta de «Casting Superidol Jaén» fan cua, amb els seus dorsals, un robot amb perruca, un noi amb tupè, una senyora de negre, un home amb gorra i vestit blanc i tres dones amb la mateixa faldilla rosa.',
    dorsal:
      'A la mateixa escalinata, la Paquita posa amb el dorsal 197, jaqueteta vermella, faldilla turquesa de pics i botes de camp. En una bossa de plàstic porta unes botes blanques de taló. Un dit tapa un cantó.',
    jurado:
      'L’auditori, vist d’amagat des de darrere del teló. L’home del vestit blanc canta amb la mà al pit. A la taula del jurat hi ha una senyora de vermell amb els cabells cardats, un home de jaqueta morada que sembla adormit i un ordinador vell amb un 4 a la pantalla.',
    actuacion:
      'L’escenari, vist des de les butaques. La Paquita, amb el dorsal 197 i les botes blanques posades, fa el mateix remat que assajava a l’era, amb el peu de micro a la mà. El jurat la mira, d’esquena a la càmera.',
  },
  creature: {
    criatura1: {
      name: 'criatura 01.jpg',
      alt: 'Foto amb flaix dins d’una casa. Un ésser enorme i pelut, meitat simi i meitat persona, amb gorro vermell i una pedra al coll, surt del rebost amb un sac de sal que es va buidant.',
    },
    criatura2: {
      name: 'criatura 02.jpg',
      alt: 'El mateix ésser, assegut a la vora d’un riu amb crostes de sal, frega dues pedres damunt d’un gibrell blau. Un dit tapa el cantó.',
    },
    criatura3: {
      name: 'criatura 03.jpg',
      alt: 'Vista des d’un cotxe, amb ratlles de cinta de vídeo. Al costat d’una furgoneta plena de sacs de sal, una senyora amb bata rosa i la bossa de la compra regateja amb el mico, que espera amb la mà oberta.',
    },
    bando: {
      name: 'ban.jpg',
      alt: 'Cartell vell clavat en una paret emblanquinada, amb un gravat del mico. Hi diu, en castellà: «BAN. ES BUSCA. GLUTAMATO. FAIG SABER: Que va escapat per aquestes muntanyes un mico que trafica amb les sals del riu. SENYES: Gran, adult i fet. Pèl esvalotat, gorro vermell, sal als ulls i una pedra per collar. Nas, regular. Qui el vegi per la muntanya n’ha de donar avís i no l’ha d’atabalar. 1.000 PESSETES».',
    },
    doctor1: {
      name: 'doctor 1.jpg',
      alt: 'Una cova amb un laboratori de campanya. Un doctor calb, de barba negra, està atabalat en una cadira de plàstic, amb una bota fora. Al seu costat, el mico pren notes en un quadern.',
    },
    doctor2: {
      name: 'doctor 2.jpg',
      alt: 'La mateixa cova. Ara el mico porta la bata i li ausculta la calba al doctor, que treu la llengua.',
    },
    era: {
      name: 'Glutamato a l’era.jpg',
      alt: 'De nit, en una era, el mico balla ajupit i llança sal per damunt de l’espatlla. Al darrere fan el mateix un robot cuiner, el doctor, la senyora i una dona de negre amb un braç ortopèdic. Una gallina se’n va.',
    },
  },
  creatureNotes: `Dia 1
Un vell que era a la fresca m’ha explicat que a la serra hi viu una criatura. Que baixa de nit a buscar sal. Que si li deixes un sac a la porta, al matí hi ha una pedra al seu lloc. Que al seu avi ja l’hi explicaven.

Dia 2
He preguntat a l’hostal. Uns diuen que és un os i d’altres que un home que es va perdre de petit. Ningú no l’ha vist, però tots en coneixen un que sí. Ho investigaré.

Dia 5
Porto tres nits amb el rebost obert i la càmera damunt de la taula. Res.

Dia 8
Existeix. Criatura 01. Més de dos metres, pèl pertot arreu i un gorro vermell. Es va endur un sac de sal. No va córrer.

Dia 11
He seguit el rastre de sal muntanya amunt fins a un riu. Criatura 02. Frega dues pedres damunt d’un gibrell. Fa quatre hores que hi és. El dit és meu.

Dia 16
Criatura 03. Era al voral, amb una furgoneta, venent-li la sal a una senyora. Ella regatejava.

Dia 17
He parlat amb la senyora. Diu que és un mico, que es diu Glutamato i que fa anys que li compra, com totes. Que si jo no ho sabia.

Dia 18
A la plaça hi ha un ban amb la seva cara. Per com està el paper, fa molt de temps que hi és. Hi passo per davant cada dia.

Dia 22
M’ha escrit un doctor. Sap que l’investigo, l’hi ha dit la senyora. Ell també l’estudia. Hi he quedat.

Dia 23
El doctor m’ha explicat el que sap. Que viu sol i no li agrada que l’atabalin. Que va pujar a fer-li experiments amb un pot, una proveta i un quadern, i al cap de mitja hora el quadern el tenia el mico. Que li va canviar la mostra per sucre i va trigar dos mesos a adonar-se’n. Que un altre dia li va prendre la bata i li va passar consulta, i que la va encertar. M’ha donat dues fotos.

Dia 24
He deixat un sac a la porta.

Dia 25
Hi havia una pedra al seu lloc.

Dia 30
Ja no queda res per investigar. Ho sabia tothom menys jo. Però no me’l trec del cap. Potser li faig una cançó.

Dia 38
Ja l’hi he escrit. Es diu «Glutamato, el mono sódico». La trec al disc que estic fent.

Dia 40
He posat la maqueta a l’era, perquè la sentissin el doctor, la senyora, el Josete i la tia Tere. A la segona tornada ha aparegut ell. No l’havia avisat ningú. S’ha posat al davant, s’ha ajupit i ha començat a ballar, i els altres al darrere, fent el mateix, sense mirar-se. Després ha tirat la sal.

He flipat cogombrets en Dolby Surround. Hi ha foto.`,
  upgrades: {
    sensors: { name: 'Sensors', note: 'Actius. No es poden desactivar.' },
    arms: {
      name: 'Braços tensors per a guitarra',
      note: 'Actius. Rasquen i puntegen sense que hagi de pensar.',
    },
    valves: {
      name: 'Vàlvules frontals (parell)',
      note: 'Tapen només mitja cara.',
    },
    memory: { name: 'Memòria ampliada', note: 'Amb anuncis.' },
    duende: { name: 'Duende', note: 'Llicència caducada el 3987.' },
  },
  death: {
    name: 'La mort',
    note: 'Inclosa de sèrie fins al 2090. Ja es pot aplicar.',
  },
  dying: [
    'Desconnectant els sensors…',
    'Convencent els braços…',
    'Cancel·lant 3.412 subscripcions…',
    'Tornant-li les ulleres…',
    'Deixant anar la cadernera…',
    'Traient la cadira a la fresca…',
  ],
  dyingDone: 'Tot a punt. Ja pot apagar el cortijo.',
  tasks: {
    sadness: { name: 'tristesa.exe', cpu: '', time: '2.000 anys' },
    dontSweatIt: {
      name: 'no_et_ratllis.exe',
      cpu: 'No respon',
      time: '1.985 anys',
    },
    fringe: { name: 'serrell.dll', cpu: '50 %', time: 'mitja cara' },
    valves: { name: 'valvules_front.sys', cpu: '1 %', time: 'estètica' },
  },
  titles: {
    notes: 'notes.txt',
    photos: 'Fotos',
    memories: 'Records',
    popup: 'Records Premium',
    popupAgain: 'ENHORABONA!!!',
    upgrades: 'Gestor de millores',
    diary: 'Diari',
    bin: 'Paperera',
    tasks: 'Administrador de tasques',
    dying: 'Aplicant la mort',
    users: 'Canvia d’usuari',
  },
  ui: {
    heading: (user) => `escriptori ${of(user)}`,
    start: 'Inici',
    openWindows: 'Finestres obertes',
    language: 'Idioma',
    backToAlbum: 'Torna al disc',
    shutDown: 'Apaga el cortijo',
    minimize: (title) => `Minimitza ${title}`,
    maximize: (title) => `Maximitza ${title}`,
    restoreSize: (title) => `Restaura ${title}`,
    close: (title) => `Tanca ${title}`,
    upTo: (folder) => `Puja a ${folder}`,
    count: (n) => `${n} ${n === 1 ? 'objecte' : 'objectes'}`,
    printNotice: 'Imprimeix el ban',
    percent: (n) => `${n} %`,
    plan: '. El seu pla inclou 12 × 8 píxels per record.',
    madeWithAi: '. Fotos fetes amb IA.',
    activate: 'Activa',
    deactivate: 'Desactiva',
    renew: 'Renova',
    apply: 'Aplica',
    on: (action, item) => `${action}: ${item}`,
    adapterOk: 'Connectat. Es nota.',
    adapterMissing: 'No trobat :( Darrera ubicació coneguda: cortijo.exe',
    next: 'Continua',
    diaryOwner: 'Aquest diari és de la Paquita.',
    username: 'Usuari',
    password: 'Contrasenya',
    logIn: 'Entra',
    notStored: 'El que escrigui aquí no es desa ni s’envia.',
    restore: 'Restaura',
    emptyBin: 'Buida la paperera',
    view: 'Visualització',
    processes: 'Processos',
    performance: 'Rendiment',
    processesOf: (user) => `Processos ${of(user)}`,
    endTask: 'Finalitza la tasca',
    performanceNow: 'Rendiment: 0 %.',
    notPerformative: 'No és performatiu.',
    loggedIn: 'Sessió iniciada',
    noPassword: 'Sense contrasenya',
    thanks: 'Gràcies pel teu temps',
  },
  popup: {
    shout: 'Aquest record no està inclòs en el seu pla',
    text: 'Per veure’l en resolució completa, imprimeixi el cupó i enviï’l per correu postal amb un xec.',
    shoutAgain: 'ENHORABONA!!!',
    textAgain:
      'Vostè és el visitant número 1.000.000 dels seus propis records. Ha guanyat aquest cupó, que és el mateix d’abans.',
    print: 'Imprimeix el cupó',
    no: 'No, gràcies',
    noAgain: 'Ja no vull recordar',
  },
  coupon: {
    label: 'Cupó de recuperació de records',
    cut: 'Retalli per la línia de punts',
    title: ['CUPÓ DE RECUPERACIÓ', 'DE RECORDS'],
    subtitle: 'Per a estats i records perduts per no poder pagar',
    stamp: 'ENGANXI AQUÍ EL SEGELL',
    stampNote: '(si en troba cap)',
    yes: 'SÍ! Vull que em tornin això:',
    claims: [
      ['Un record solt, a triar per l’empresa', '9.995 ptes.'],
      ['Olor de gessamí (requereix nas)', '14.995 ptes.'],
      ['La cadernera, light ad edition', '4.995 ptes.'],
      ['Duende, llicència mensual', 'a consultar'],
      ['La mort', 'exhaurida'],
    ],
    fields: [
      'Nom o número de sèrie',
      'Com es deia abans de les millores',
      'Últim record del qual està segur',
    ],
    installed: 'Millores instal·lades:',
    parts: [
      'sensors',
      'braços tensors',
      'vàlvules al front',
      'no me’n recordo',
    ],
    sendTo: 'Enviï aquest cupó i el xec a:',
    address: ['Hostal del Josete l’humanoide, s/n', 'Darrere de la boira'],
    signature: 'Signatura del titular (o de qui quedi a dins)',
    smallPrint:
      'Termini de lliurament: 28 segles laborables. Els records se serveixen en baixa resolució i no admeten devolució, encara que no siguin seus. No s’accepta efectiu, targeta ni pena. Oferta vàlida fins al 31 de febrer del 4095.',
    number: 'Cupó núm.',
    credit: [
      'Això és part d’un disc. No enviï diners a ningú.',
      'O sí, jo no soc ningú per dir-li què ha de fer.',
    ],
  },
  game: {
    verse: 'Vers',
    time: 'Temps',
    bones: 'Ossos',
    sound: 'So',
    jump: 'Salta',
    other: 'Caga',
    otherHint: 'Espai: cagar',
    label: 'Joc: fletxes per moure’s, espai per saltar',
    loop: 'Un altre vers en bucle',
    intro:
      'El déu del temps et té ficat en un vers que no s’acaba. Puja al cortijo abans que el rebobini.',
    clocks:
      'Els rellotges són els seus morts. Trepitja’ls: allarguen el vers i deixen els ossos perquè et facis una escala. Si els trepitges a contratemps, quan s’encenen, valen el doble.',
    keys: 'Fletxes per moure’t, espai per saltar.',
    start: 'Puja al cortijo',
    wonTitle: 'El temps s’ha aturat',
    result: (verses, time) => `Versos: ${verses}. Temps: ${time}.`,
    won: 'Darrere de la mare de tots els rellotges hi ha un cable. Va a un adaptador de càrrega ortopèdic-universal.',
    unplug: 'Desendolla’l',
    left: 'Esquerra',
    right: 'Dreta',
  },
}
