import type { Copy } from './copy'

/** The jokes, retold in Basque. Song titles and lyrics stay in Spanish. */

const ok = 'Ados'
const adapter = 'Kargatzeko egokigailu ortopediko-unibertsala'
const giveItBack = 'Itzul iezadazu heriotza'

export const eu: Copy = {
  ok,
  adapter,
  folders: {
    proyectos: 'Proiektuak',
    disco: 'diskoa',
    letras: 'hitzak (eskuz)',
    criatura: 'izakiaren ikerketa',
    paquita: 'Paquitaren backupa',
    fotos: 'Argazkiak',
    casting: 'superidol castinga paquita jaen',
  },
  prompt:
    'cortijo-punk disko oldschool bat, 2026 ingurukoa edo. garai hartako eredu sortzaile zaharrak simulatu. sinesgarria izan dadila, ez egin akatsik mesedes',
  instrumental: '(Instrumentala. 0 hitz, eskuz idatziak.)',
  alerts: {
    welcome: {
      title: 'Ba al zenekien…?',
      text: [
        'Gauzak irekitzeko, bi aldiz sakatu behar dira, garai batean bezala.',
        'Mugikorrean, behin nahikoa da.',
      ],
      buttons: [ok],
    },
    noAdapter: {
      title: 'Hobekuntzen kudeatzailea',
      text: [
        'Ezin da aktibatu.',
        'Konektatu kargatzeko egokigailu ortopediko-unibertsala eta saiatu berriro.',
      ],
      buttons: [ok, 'Bilatu dendan'],
    },
    shop: {
      title: 'Hobekuntzen denda',
      text: [
        `${adapter}: 3871. urtetik agortuta.`,
        'Beste bezero batzuek ere ez zuten aurkitu.',
      ],
      buttons: [ok],
    },
    duende: {
      title: 'Duendea berritzea',
      text: [
        'Zure duende-lizentzia 3987. urtean iraungi zen.',
        'Berritzeko, duendea behar da.',
      ],
      buttons: [ok],
    },
    deathNeedsAdapter: {
      title: 'Zakarrontzia',
      text: [
        'Ezin da «Heriotza» leheneratu.',
        'Kargatzeko egokigailu ortopediko-unibertsala falta da.',
      ],
      buttons: [ok],
    },
    deathReady: {
      title: 'Heriotza',
      text: [
        '«Heriotza» prest dago.',
        'Hobekuntzen kudeatzailetik aplikatzen da.',
      ],
      buttons: ['Ireki kudeatzailea', 'Orain ez'],
    },
    adapterFound: {
      title: 'Hardware berria aurkitu da',
      text: [`${adapter}.`, 'Denboraren jainkoak zeukan entxufatuta.'],
      buttons: ['Ireki kudeatzailea', 'Gero'],
    },
    death1: {
      title: 'Betikotasunean baja ematea',
      text: [
        'Ziur zaude betikotasunean baja eman nahi duzula?',
        'Abantaila guztiak galduko dituzu: sentsoreak, besoak eta iragarkiak.',
      ],
      buttons: ['Jarraitu betikotasunean', 'Jarraitu bajarekin'],
    },
    death2: {
      title: 'Eskaintza bat, zuretzat bakarrik',
      text: [
        'Geratu beste hiru mende % 50eko deskontuarekin, eta oroitzapen bat oparituko dizugu, bereizmen handian.',
        'Badakigu zer komeni zaizun. Bi mila urte daramatzagu zure ordez aukeratzen.',
      ],
      buttons: ['Onartu eskaintza', 'Ez, eskerrik asko'],
    },
    death3: {
      title: 'Azken abisua',
      text: [
        'Heriotza betirako da, eta ez du itzulketarik onartzen.',
        'Beso tenkatzaileek berriz pentsatzeko eskatzen dizute.',
      ],
      buttons: ['Berriz pentsatuko dut', giveItBack],
    },
    binUndeletable: {
      title: 'Zakarrontzia',
      text: ['Ezin da «Heriotza» ezabatu.', '2790. urtean ere saiatu ziren.'],
      buttons: [ok],
    },
    noDeath: {
      title: 'Cortijoa itzaltzea',
      text: [
        'Ezin da cortijoa itzali.',
        '«Heriotza» ez dago ordenagailu honetan instalatuta.',
      ],
      buttons: [ok, giveItBack],
    },
    claim: {
      title: 'Erreklamazioak',
      text: ['Zure eskaera jaso dugu.', 'Ilaran 4.812.339.201. zenbakia zara.'],
      buttons: ['Itxaron'],
    },
    sadness: {
      title: 'Ataza-kudeatzailea',
      text: ['tristura.exe amaitu da.', 'tristura.exe berrabiarazi da.'],
      buttons: ['Normala da'],
    },
    notResponding: {
      title: 'Ataza-kudeatzailea',
      text: [
        'ez_berotu_burua.exe programak ez du erantzuten.',
        'Isilik eta pentsakor dago.',
      ],
      buttons: ['Ez berotu burua'],
    },
    diary1: {
      title: 'Egunkaria',
      text: ['Erabiltzailea edo pasahitza ez da zuzena.'],
      buttons: [ok],
    },
    diary2: {
      title: 'Egunkaria',
      text: [
        'Erabiltzailea edo pasahitza ez da zuzena.',
        'Pista: hitzeman zenidana.',
      ],
      buttons: [ok],
    },
    diary3: {
      title: 'Egunkaria',
      text: ['Hori ez da hitzeman zenidana.'],
      buttons: [ok],
    },
    diary4: {
      title: 'Entrevista con mi diálogo',
      text: ['Utz nazazu bakean.'],
      buttons: [ok, ok],
    },
    diary5: {
      title: 'Entrevista con mi diálogo',
      text: ['Esaten dizut: utz nazazu bakean.'],
      buttons: [ok, ok],
    },
    diary6: {
      title: 'Entrevista con mi diálogo',
      text: ['Neure buruari esaten diot: utz nazazu bakean.'],
      buttons: [ok, ok],
    },
    arms1: {
      title: 'Beso tenkatzaileak',
      text: ['Orain ezin dira desaktibatu.', 'Bulería baten erdian daude.'],
      buttons: [ok],
    },
    arms2: {
      title: 'Beso tenkatzaileak',
      text: [
        'Desaktibatzeko, esku libre bat behar da.',
        'Biak beso tenkatzaileak dira.',
      ],
      buttons: [ok],
    },
    arms3: {
      title: 'Beso tenkatzaileak',
      text: ['Besoei galdetzen…', 'Besoek ezetz bozkatu dute.'],
      buttons: [ok],
    },
    arms4: {
      title: 'Beso tenkatzaileak',
      text: [
        'Ez duzu desaktibatzeko baimenik.',
        'Eskatu ordenagailuaren administratzaileari: besoei.',
      ],
      buttons: [ok],
    },
  },
  switching: {
    manu: ['Antonioren saioa ixten…', 'Manu esnatzen. Ez zuen nahi.'],
    antonio: ['Manu bere gauzekin uzten…', 'Antoniori abisatzen…'],
  },
  memories: {
    olivos: 'olibondoak.jpg',
    jilguero: 'karnaba.avi',
    venta: 'Joseteren benta.jpg',
    abuelo: 'agurea freskuran.jpg',
    cara: 'ni (lehen).jpg',
    jazmin: 'jasmin usaina.wav',
  },
  photos: {
    bautizo: {
      name: 'nire bataioa 1987.jpg',
      alt: 'Herri zuri bateko elizaren atea. Urdinez jantzitako amabitxi batek haurtxo bat altxatzen du. Haurtxoak bataio-soinekoa darama, eta ile-xerlo beltz batek bekokia estaltzen dio. Norbaiten besoa sartu da kameraren aurrean.',
    },
    comunion: {
      name: 'jaunartzea (ez nuen nahi) 1996.jpg',
      alt: 'Jaunartze-bazkaria. Marinelez jantzitako mutiko bat, flekillo beltzarekin eta oso serio, bere izozkiari begira dago, helduek haren gainetik topa egiten duten bitartean.',
    },
    yo: {
      name: 'ni.jpg',
      alt: 'Manu nerabearen erretratua: txanodun jertse beltza, flekilloa eta lo-aurpegia, hondo grisaren gainean.',
    },
    valvulas: {
      name: 'balbulak (ama utzi bakean) 2002.jpg',
      alt: 'Etxeko sukaldea. Manuk lau balbula ditu bekokian, eta «Mi romance con el Chema» dioen jertsea darama. Amak masailean atximur egiten dio, eta berak jasan egiten du.',
    },
    docu: {
      name: 'nortasun agiria.jpg',
      alt: 'Portones izeneko fikziozko herrialdeko nortasun-agiria, Manuel Pena Morenoren izenean, 1987an Bélmez Viejon jaioa. Manu nerabearen argazkia zuri-beltzean eta haren sinadura.',
    },
    playa: {
      name: 'hondartza berriro 2341.jpg',
      alt: 'Hondartza bat familiaz beteta. Manu, beltzez jantzita eta jertsearen txanoa buruan, eguzkitako baten azpian eserita dago, angurri zati batekin. Hatz batek izkina bat estaltzen du.',
    },
    fiesta: {
      name: 'tere izebaren festa 2987.jpg',
      alt: 'Patio bat gauez, bonbillekin. Manuk Køsekiren kamiseta beltza eta marra gorridun mahukak daramatza, eta erdi irribarrez dago. Atzean, beso ortopediko bat duen andre bat barrez ari da.',
    },
    borrar: {
      name: 'tere izebaren festa 2987 - EZABATU.jpg',
      alt: 'Eszena bera, mugituta: Manuk bi buru dituela dirudi, eta mahukak lausotuta ageri dira.',
    },
    paquita: {
      name: 'paquita patioan 3312.jpg',
      alt: 'Kontzertua patio batean. Paquita la Lenta dantzan ari da, tanto gorriak dituen banderola baten aurrean. Lehen planoan, bizkarrez, Manu saltoka ari da, ukabilak gora eta Bélmez Paquiters taldearen kamiseta jantzita.',
    },
    losDos: {
      name: 'paquita patioan, biok 3312.jpg',
      alt: 'Kontzertu berean, Manu eta haren laguna, izerditan eta besarkatuta, kamerari begira. Laguna barrez ari da; Manu, ia-ia.',
    },
    cumple: {
      name: 'urtebetetzea 1987.jpg',
      alt: 'Sukalde bat ia ilunpetan. Manu, kartoizko txanoa jantzita, oso serio begira dago kandelaz betetako tarta bati, kantuan ari zaizkion bi zaharren artean.',
    },
    plaza: {
      name: 'plaza, ezer ez 4095.jpg',
      alt: 'Herri bateko plaza, iluntzean, euria egin ondoren. Manu, zahartuta eta ilea urdinduta, banku batean erretzen ari da, lurrera begira. Ondoan, ile luzea mototsean bilduta eta Alcoiko kamiseta daramatzan lagun bat zigarro bat egiten ari da, hitz egiten dion bitartean.',
    },
  },
  antonio: {
    brazos: {
      name: 'besoak probatzen.jpg',
      alt: 'Sukalde bat gauez. Antonio, ile luzea mototsean bilduta, mandarina bat zuritzen ari da; bitartean, hezur koloreko beste bi beso mekanikok gitarra jotzen diote. Mahaian frutadun hule bat eta kafesne bat daude.',
    },
    camino: {
      name: 'paquita bidean.jpg',
      alt: 'Paquitaren autoargazkia eguzkitan, olibondo arteko bide batean. Zapi gorri bat darama ilean eta beste bat lepoan, irribarre egiten du eta eskua luzatzen du kamerarantz. Atzean herria ikusten da.',
    },
    venta: {
      name: 'joseteren benta (ez da ezer ikusten).jpg',
      alt: 'Laino itxia, eta flasha tantetan islatzen. Ia ez dira ikusten «VENTA» dioen errotulu gorria eta argia piztuta duen ate bat, norbait zutik duela.',
    },
    jilguero: {
      name: 'karnaba puntutxoa da.jpg',
      alt: 'Zeru hodeitsua olibondoz betetako muino baten gainean. Argindarraren kablean, oso urrun, puntutxo bat dago, eta txori bat da. Hatz batek izkina bat estaltzen du.',
    },
    criticando: {
      name: 'hemen esamesetan.jpg',
      alt: 'Herriko kale-izkina bat, gauez. Lau adineko, freskuran eserita, xuxurlaka eta barrez ari dira. Beltzez jantzitako andre bat, beso ortopediko batekin, oso serio begira dago kamerari. Antonio aulkitik altxatzen ari da, gerturatu eta entzuteko.',
    },
    tere: {
      name: 'tere izeba (ez da konturatu ikusten dudala).jpg',
      alt: 'Auto baten barrutik. Tere izebak, beltzez jantzita, zerbait esaten dio belarrira auzoko bati, eta ahoa estaltzen du esku ortopedikoarekin. Auzokoak, erosketa-poltsarekin, eskua bularrera darama.',
    },
  },
  casting: {
    tractor:
      'Egunsentia da. Traktore baten atzerako ispiluan, Paquita, errulo bat flekilloan eta laneko jaka bat lentejuelen gainean dituela, begi bat makillatzen ari da eta, aldi berean, bere buruari argazkia ateratzen. Atzean oilo bat dago.',
    azada:
      'Larrain bat, atzean antena paraboliko erraldoi bat duela. Paquitak lentejuelazko topa, gona beltza eta laneko botak daramatza. Aitzur baten kirtena mikrofono gisa hartuta kantatzen du, eta kamera seinalatzen du. Lurrean zinta gorriz egindako gurutze bat dago eta, lasto-fardo baten gainean, irrati-kasete bat.',
    remate:
      'Larrain bera. Paquitak bira bat amaitzen du hanka bakarrean, gurutzearen gain-gainean, aitzurra esku batean eta bi hatz V eginda begiaren ondoan.',
    cola: 'Udal-auditorio baten sarrera, egun gris eta busti batean. «Casting Superidol Jaén» dioen pankartaren azpian ilaran daude, bakoitza bere dortsalarekin: robot bat ileordearekin, mutil bat tupearekin, andre bat beltzez, gizon bat txapelarekin eta traje zuriarekin, eta hiru emakume, gona arrosa berdin-berdinekin.',
    dorsal:
      'Eskailera berean, Paquita posatzen ari da: 197 dortsala, jaka gorri motza, tantodun gona turkesa eta landako botak. Plastikozko poltsa batean bota takoidun zuri batzuk daramatza. Hatz batek izkina bat estaltzen du.',
    jurado:
      'Auditorioa, oihalaren atzetik ezkutuan ikusita. Traje zuriko gizona kantari ari da, eskua bularrean. Epaimahaian daude gorriz jantzitako andre bat, ile harrotuarekin; jaka moreko gizon bat, lo dagoela dirudiena; eta ordenagailu zahar bat, pantailan 4 zenbakia duela.',
    actuacion:
      'Agertokia, besaulkietatik ikusita. Paquitak, 197 dortsala eta bota zuriak jantzita, larrainean entseatzen zuen amaiera bera egiten du, mikrofonoaren zutoina eskuan. Epaimahaia hari begira dago, kamerari bizkarra emanda.',
  },
  creature: {
    criatura1: {
      name: 'izakia 01.jpg',
      alt: 'Flashaz ateratako argazkia etxe baten barruan. Izaki erraldoi eta iletsu bat, erdi primate eta erdi pertsona, txano gorriarekin eta harri bat lepoan, jakitokitik ateratzen ari da, husten doan gatz-zaku batekin.',
    },
    criatura2: {
      name: 'izakia 02.jpg',
      alt: 'Izaki bera, gatz-geruzak dituen ibai baten ertzean eserita, bi harri igurzten ari da balde urdin baten gainean. Hatz batek izkina estaltzen du.',
    },
    criatura3: {
      name: 'izakia 03.jpg',
      alt: 'Auto batetik ikusita, bideo-zintaren marrekin. Gatz-zakuz betetako furgoneta baten ondoan, bata arrosa eta erosketa-poltsa daramatzan andre bat tximinoarekin tratuan ari da; tximinoa zain dago, eskua zabalik.',
    },
    bando: {
      name: 'kartela.jpg',
      alt: 'Kartel zahar bat, karez zuritutako horma batean iltzatuta, tximinoaren grabatu batekin. Gaztelaniaz dio: «BANDOA. BILATZEN DA. GLUTAMATO. JAKINARAZTEN DUT: Ibaiko gatzekin trafikatzen duen tximino bat ihesean dabilela mendi hauetan. EZAUGARRIAK: Handia, heldua eta egina. Ile harroa, txano gorria, gatza begietan eta harri bat lepokotzat. Sudurra, arrunta. Mendian ikus dezanak abisua emango du eta ez du gogaituko. 1.000 PEZETA».',
    },
    doctor1: {
      name: 'doktorea 1.jpg',
      alt: 'Kobazulo bat, kanpainako laborategi batekin. Doktore burusoil bizar-beltz bat zur eta lur dago plastikozko aulki batean, bota bat kenduta. Ondoan, tximinoa oharrak hartzen ari da koaderno batean.',
    },
    doctor2: {
      name: 'doktorea 2.jpg',
      alt: 'Kobazulo bera. Orain tximinoak darama bata, eta doktoreari buru soila auskultatzen dio. Doktoreak mihia atera du.',
    },
    era: {
      name: 'Glutamato larrainean.jpg',
      alt: 'Gauez, larrain batean, tximinoa makurtuta dantzan ari da, eta gatza botatzen du sorbaldaren gainetik. Atzean gauza bera egiten dute robot sukaldari batek, doktoreak, andreak eta beltzez jantzitako emakume batek, beso ortopediko batekin. Oilo bat badoa.',
    },
  },
  creatureNotes: `1. eguna
Freskuran zegoen agure batek kontatu dit mendian izaki bat bizi dela. Gauez jaisten dela gatz bila. Atean zaku bat uzten badiozu, goizean harri bat dagoela haren lekuan. Haren aitonari ere kontatzen ziotela.

2. eguna
Bentan galdetu dut. Batzuek diote hartza dela, eta beste batzuek, txikitan galdu zen gizon bat. Inork ez du ikusi, baina denek ezagutzen dute ikusi duen norbait. Ikertuko dut.

5. eguna
Hiru gau daramatzat jakitokia zabalik eta kamera mahai gainean. Ezer ez.

8. eguna
Existitzen da. Izakia 01. Bi metro baino gehiago, ilea alde guztietan eta txano gorri bat. Gatz-zaku bat eraman zuen. Ez zuen korrika egin.

11. eguna
Gatz-arrastoari jarraitu diot mendian gora, ibai bateraino. Izakia 02. Bi harri igurzten ditu balde baten gainean. Lau ordu daramatza horrela. Hatza nirea da.

16. eguna
Izakia 03. Errepide-bazterrean zegoen, furgoneta batekin, andre bati gatza saltzen. Andrea tratuan ari zen.

17. eguna
Andrearekin hitz egin dut. Tximino bat dela dio, Glutamato duela izena, eta urteak daramatzala hari erosten, andre guztiek bezala. Ea nik ez nekien.

18. eguna
Plazan kartel bat dago haren aurpegiarekin. Paperaren itxuragatik, denbora asko darama hor. Egunero pasatzen naiz aurretik.

22. eguna
Doktore batek idatzi dit. Badaki ikertzen ari naizela, andreak esan dio. Berak ere aztertzen du. Harekin geratu naiz.

23. eguna
Doktoreak dakiena kontatu dit. Bakarrik bizi dela, eta ez zaiola gustatzen inork gogaitzea. Esperimentuak egitera igo zela, pote, probeta eta koaderno batekin, eta ordu erdira koadernoa tximinoak zeukala. Lagina kendu eta azukrea jarri ziola haren lekuan, eta doktoreak bi hilabete behar izan zituela konturatzeko. Beste egun batean bata kendu ziola eta kontsulta pasatu ziola, eta asmatu egin zuela. Bi argazki eman dizkit.

24. eguna
Zaku bat utzi dut atean.

25. eguna
Harri bat zegoen haren lekuan.

30. eguna
Ez da ezer geratzen ikertzeko. Mundu guztiak zekien, nik izan ezik. Baina ezin dut burutik kendu. Agian abesti bat egingo diot.

38. eguna
Egin diot abestia. «Glutamato, el mono sódico» du izena. Egiten ari naizen diskoan aterako dut.

40. eguna
Maketa larrainean jarri dut, doktoreak, andreak, Josetek eta Tere izebak entzun dezaten. Bigarren leloan hura agertu da. Inork ez zion abisatu. Aurrean jarri da, makurtu da eta dantzan hasi da, eta besteak atzean, gauza bera egiten, elkarri begiratu gabe. Gero gatza bota du.

Pepinilloak flipatu ditut Dolby Surrounden. Badago argazkia.`,
  upgrades: {
    sensors: {
      name: 'Sentsoreak',
      note: 'Aktibo daude. Ezin dira desaktibatu.',
    },
    arms: {
      name: 'Gitarrarako beso tenkatzaileak',
      note: 'Aktibo daude. Gitarra jotzen dute, zuk pentsatu beharrik gabe.',
    },
    valves: {
      name: 'Bekokiko balbulak (parea)',
      note: 'Aurpegi erdia bakarrik estaltzen dute.',
    },
    memory: { name: 'Memoria handitua', note: 'Iragarkiekin.' },
    duende: { name: 'Duendea', note: 'Lizentzia 3987. urtean iraungi zen.' },
  },
  death: {
    name: 'Heriotza',
    note: '2090. urtera arte jatorriz zetorren. Orain aplika daiteke.',
  },
  dying: [
    'Sentsoreak deskonektatzen…',
    'Besoak konbentzitzen…',
    '3.412 harpidetza bertan behera uzten…',
    'Betaurrekoak itzultzen…',
    'Karnaba askatzen…',
    'Aulkia freskora ateratzen…',
  ],
  dyingDone: 'Dena prest. Orain cortijoa itzal dezakezu.',
  tasks: {
    sadness: { name: 'tristura.exe', cpu: '', time: '2.000 urte' },
    dontSweatIt: {
      name: 'ez_berotu_burua.exe',
      cpu: 'Ez du erantzuten',
      time: '1.985 urte',
    },
    fringe: { name: 'flekilloa.dll', cpu: '% 50', time: 'aurpegi erdia' },
    valves: { name: 'bekokiko_balbulak.sys', cpu: '% 1', time: 'estetika' },
  },
  titles: {
    notes: 'oharrak.txt',
    photos: 'Argazkiak',
    memories: 'Oroitzapenak',
    popup: 'Oroitzapenak Premium',
    popupAgain: 'ZORIONAK!!!',
    upgrades: 'Hobekuntzen kudeatzailea',
    diary: 'Egunkaria',
    bin: 'Zakarrontzia',
    tasks: 'Ataza-kudeatzailea',
    dying: 'Heriotza aplikatzen',
    users: 'Aldatu erabiltzailea',
  },
  ui: {
    heading: (user) => `${user}ren mahaigaina`,
    start: 'Hasi',
    openWindows: 'Leiho irekiak',
    language: 'Hizkuntza',
    backToAlbum: 'Itzuli diskora',
    shutDown: 'Itzali cortijoa',
    // With a colon: the ending of what follows would change with each name.
    minimize: (title) => `Minimizatu: ${title}`,
    maximize: (title) => `Maximizatu: ${title}`,
    restoreSize: (title) => `Leheneratu: ${title}`,
    close: (title) => `Itxi: ${title}`,
    upTo: (folder) => `Igo: ${folder}`,
    count: (n) => (n === 1 ? 'objektu 1' : `${n} objektu`),
    printNotice: 'Inprimatu kartela',
    percent: (n) => `% ${n}`,
    plan: '. Zure planak 12 × 8 pixel ditu oroitzapen bakoitzeko.',
    madeWithAi: '. AA bidez egindako argazkiak.',
    activate: 'Aktibatu',
    deactivate: 'Desaktibatu',
    renew: 'Berritu',
    apply: 'Aplikatu',
    on: (action, item) => `${action}: ${item}`,
    adapterOk: 'Konektatuta. Nabari da.',
    adapterMissing: 'Ez da aurkitu :( Azken kokaleku ezaguna: cortijo.exe',
    next: 'Jarraitu',
    diaryOwner: 'Egunkari hau Paquitarena da.',
    username: 'Erabiltzailea',
    password: 'Pasahitza',
    logIn: 'Sartu',
    notStored: 'Hemen idazten duzuna ez da gordetzen, ezta bidaltzen ere.',
    restore: 'Leheneratu',
    emptyBin: 'Hustu zakarrontzia',
    view: 'Ikuspegia',
    processes: 'Prozesuak',
    performance: 'Errendimendua',
    processesOf: (user) => `${user}ren prozesuak`,
    endTask: 'Amaitu ataza',
    performanceNow: 'Errendimendua: % 0.',
    notPerformative: 'Ez da performatiboa.',
    loggedIn: 'Saioa hasita',
    noPassword: 'Pasahitzik gabe',
    thanks: 'Eskerrik asko zure denboragatik',
  },
  popup: {
    shout: 'Oroitzapen hau ez dago zure planean sartuta',
    text: 'Bereizmen osoan ikusteko, inprimatu kupoia eta bidali postaz, txeke batekin.',
    shoutAgain: 'ZORIONAK!!!',
    textAgain:
      'Zeure oroitzapenen 1.000.000. bisitaria zara. Kupoi hau irabazi duzu: lehengo bera.',
    print: 'Inprimatu kupoia',
    no: 'Ez, eskerrik asko',
    noAgain: 'Ez dut gehiago gogoratu nahi',
  },
  coupon: {
    label: 'Oroitzapenak berreskuratzeko kupoia',
    cut: 'Moztu lerro etenetik',
    title: ['OROITZAPENAK', 'BERRESKURATZEKO KUPOIA'],
    subtitle: 'Ordaindu ezinagatik galdutako egoera eta oroitzapenetarako',
    stamp: 'ITSATSI HEMEN ZIGILUA',
    stampNote: '(baten bat aurkitzen baduzu)',
    yes: 'BAI! Itzul iezadazue honako hau:',
    claims: [
      ['Oroitzapen solte bat, enpresak aukeratua', '9.995 pta.'],
      ['Jasmin usaina (sudurra behar da)', '14.995 pta.'],
      ['Karnaba, light ad edition', '4.995 pta.'],
      ['Duendea, hileko lizentzia', 'galdetu'],
      ['Heriotza', 'agortuta'],
    ],
    fields: [
      'Izena edo serie-zenbakia',
      'Hobekuntzen aurreko izena',
      'Ziur gogoratzen duzun azken gauza',
    ],
    installed: 'Instalatutako hobekuntzak:',
    parts: [
      'sentsoreak',
      'beso tenkatzaileak',
      'balbulak bekokian',
      'ez naiz gogoratzen',
    ],
    sendTo: 'Bidali kupoi hau eta txekea hona:',
    address: ['Josete humanoidearen benta, z.g.', 'Lainoaren atzean'],
    signature: 'Titularraren sinadura (edo barruan geratzen denarena)',
    smallPrint:
      'Entrega-epea: 28 mende baliodun. Oroitzapenak bereizmen txikian ematen dira, eta ez dute itzulketarik onartzen, zureak ez badira ere. Ez da onartzen eskudirurik, txartelik ez penarik. Eskaintza 4095eko otsailaren 31ra arte.',
    number: 'Kupoi-zk.',
    credit: [
      'Hau disko baten zatia da. Ez bidali dirurik inori.',
      'Edo bai, ni ez naiz inor zuri zer egin behar duzun esateko.',
    ],
  },
  game: {
    verse: 'Bertso',
    time: 'Denbora',
    bones: 'Hezur',
    sound: 'Soinua',
    jump: 'Salto',
    other: 'Kaka',
    otherHint: 'Zuriunea: kaka egin',
    label: 'Jokoa: geziak mugitzeko, zuriunea salto egiteko',
    loop: 'Beste bertso bat begiztan',
    intro:
      'Denboraren jainkoak amaitzen ez den bertso batean sartuta zauzka. Igo cortijora, hark birbobinatu baino lehen.',
    clocks:
      'Erlojuak haren hildakoak dira. Zapaldu: bertsoa luzatzen dute, eta hezurrak uzten dizkizute, eskailera bat egiteko. Neurri kontra zapaltzen badituzu, pizten direnean, bikoitza balio dute.',
    keys: 'Geziak mugitzeko, zuriunea salto egiteko.',
    start: 'Igo cortijora',
    wonTitle: 'Denbora gelditu da',
    result: (verses, time) => `Bertsoak: ${verses}. Denbora: ${time}.`,
    won: 'Erloju guztien amaren atzean kable bat dago. Kargatzeko egokigailu ortopediko-unibertsal batean amaitzen da.',
    unplug: 'Desentxufatu',
    left: 'Ezkerra',
    right: 'Eskuina',
  },
}
