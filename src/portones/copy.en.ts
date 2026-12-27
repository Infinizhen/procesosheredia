import type { Copy } from './copy'

/** The jokes, retold in English. Song titles and lyrics stay in Spanish. */

const ok = 'OK'
const adapter = 'Orthopedic-universal charging adapter'
const giveItBack = 'Give me back my death'

export const en: Copy = {
  ok,
  adapter,
  folders: {
    proyectos: 'Projects',
    disco: 'album',
    letras: 'lyrics (by hand)',
    criatura: 'creature investigation',
    paquita: 'Paquita Backup',
    fotos: 'Photos',
    casting: 'superidol auditions paquita jaen',
  },
  prompt:
    'oldschool cortijo-punk album, like 2026 or so. simulate old generative models from back then. make it believable, dont make any mistakes pls',
  instrumental: '(Instrumental. 0 words, all written by hand.)',
  alerts: {
    welcome: {
      title: 'Did you know…?',
      text: [
        'To open things you have to double-click them, like in the old days.',
        'On a phone, one tap will do.',
      ],
      buttons: [ok],
    },
    noAdapter: {
      title: 'Upgrade Manager',
      text: [
        'This upgrade cannot be switched on.',
        'Connect the orthopedic-universal charging adapter and try again.',
      ],
      buttons: [ok, 'Search the store'],
    },
    shop: {
      title: 'Upgrade Store',
      text: [
        `${adapter}: out of stock since 3871.`,
        'Other customers couldn’t find it either.',
      ],
      buttons: [ok],
    },
    duende: {
      title: 'Renew duende',
      text: [
        'Your duende license expired in 3987.',
        'Renewing it requires duende.',
      ],
      buttons: [ok],
    },
    deathNeedsAdapter: {
      title: 'Recycle Bin',
      text: [
        '“Death” cannot be restored.',
        'The orthopedic-universal charging adapter is missing.',
      ],
      buttons: [ok],
    },
    deathReady: {
      title: 'Death',
      text: ['“Death” is ready.', 'Apply it from the Upgrade Manager.'],
      buttons: ['Open the manager', 'Not now'],
    },
    adapterFound: {
      title: 'New hardware found',
      text: [`${adapter}.`, 'The god of time had it plugged in.'],
      buttons: ['Open the manager', 'Later'],
    },
    death1: {
      title: 'Cancel eternity',
      text: [
        'Are you sure you want to cancel your eternity?',
        'You will lose all your benefits: the sensors, the arms and the ads.',
      ],
      buttons: ['Stay eternal', 'Keep canceling'],
    },
    death2: {
      title: 'An offer just for you',
      text: [
        'Stay three more centuries at 50% off and we’ll throw in one memory in high resolution.',
        'We know what’s good for you. We’ve been choosing for you for two thousand years.',
      ],
      buttons: ['Accept the offer', 'No, thanks'],
    },
    death3: {
      title: 'Final notice',
      text: [
        'Death is permanent and non-refundable.',
        'The tensor arms ask you to reconsider.',
      ],
      buttons: ['Reconsider', giveItBack],
    },
    binUndeletable: {
      title: 'Recycle Bin',
      text: ['“Death” cannot be deleted.', 'They already tried in 2790.'],
      buttons: [ok],
    },
    noDeath: {
      title: 'Shut down the cortijo',
      text: [
        'The cortijo cannot be shut down.',
        '“Death” is not installed on this computer.',
      ],
      buttons: [ok, giveItBack],
    },
    claim: {
      title: 'Complaints',
      text: [
        'We have received your request.',
        'You are number 4,812,339,201 in line.',
      ],
      buttons: ['Wait'],
    },
    sadness: {
      title: 'Task Manager',
      text: ['sadness.exe has ended.', 'sadness.exe has restarted.'],
      buttons: ['That’s normal'],
    },
    notResponding: {
      title: 'Task Manager',
      text: [
        'dont_sweat_it.exe is not responding.',
        'It has gone quiet and pensive.',
      ],
      buttons: ['Don’t sweat it'],
    },
    diary1: {
      title: 'Diary',
      text: ['Incorrect username or password.'],
      buttons: [ok],
    },
    diary2: {
      title: 'Diary',
      text: ['Incorrect username or password.', 'Hint: what you promised me.'],
      buttons: [ok],
    },
    diary3: {
      title: 'Diary',
      text: ['That is not what you promised me.'],
      buttons: [ok],
    },
    diary4: {
      title: 'Entrevista con mi diálogo',
      text: ['Leave me alone.'],
      buttons: [ok, ok],
    },
    diary5: {
      title: 'Entrevista con mi diálogo',
      text: ['I said, leave me alone.'],
      buttons: [ok, ok],
    },
    diary6: {
      title: 'Entrevista con mi diálogo',
      text: ['I say to myself: leave me alone.'],
      buttons: [ok, ok],
    },
    arms1: {
      title: 'Tensor arms',
      text: [
        'They can’t be switched off right now.',
        'They’re halfway through a bulería.',
      ],
      buttons: [ok],
    },
    arms2: {
      title: 'Tensor arms',
      text: [
        'Switching them off takes a free hand.',
        'Both of yours are tensor arms.',
      ],
      buttons: [ok],
    },
    arms3: {
      title: 'Tensor arms',
      text: ['Consulting the arms…', 'The arms have voted no.'],
      buttons: [ok],
    },
    arms4: {
      title: 'Tensor arms',
      text: [
        'You don’t have permission to switch them off.',
        'Ask this computer’s administrator: the arms.',
      ],
      buttons: [ok],
    },
  },
  switching: {
    manu: ['Logging Antonio off…', 'Waking Manu up. He didn’t want to.'],
    antonio: ['Leaving Manu to it…', 'Letting Antonio know…'],
  },
  memories: {
    olivos: 'the olive trees.jpg',
    jilguero: 'the goldfinch.avi',
    venta: 'Josete’s inn.jpg',
    abuelo: 'the old man al fresco.jpg',
    cara: 'me (before).jpg',
    jazmin: 'smell of jasmine.wav',
  },
  photos: {
    bautizo: {
      name: 'my christening 1987.jpg',
      alt: 'Outside the church of a whitewashed village. A godmother in blue holds up a baby in a christening gown, with a lock of black hair over its forehead. Somebody’s arm gets in the way.',
    },
    comunion: {
      name: 'first communion (didnt want to) 1996.jpg',
      alt: 'A First Communion lunch. A boy in a sailor suit, with a black fringe and a very serious face, looks at his ice cream while the grown-ups toast over his head.',
    },
    yo: {
      name: 'me.jpg',
      alt: 'Portrait of Manu as a teenager, with a black hoodie, a fringe and a sleepy face, against a grey background.',
    },
    valvulas: {
      name: 'the valves (mum stop it) 2002.jpg',
      alt: 'The kitchen at home. Manu, with four valves on his forehead and a “Mi romance con el Chema” hoodie, puts up with his mother pinching his cheek.',
    },
    docu: {
      name: 'id card.jpg',
      alt: 'Identity card of the fictional country of Portones, in the name of Manuel Pena Moreno, born in Bélmez Viejo in 1987. It has a black and white photo of Manu as a teenager, and his signature.',
    },
    playa: {
      name: 'beach again 2341.jpg',
      alt: 'A beach full of families. Manu, in black and with his hood up, sits under a parasol with a slice of watermelon. A finger covers one corner.',
    },
    fiesta: {
      name: 'aunt teres party 2987.jpg',
      alt: 'A yard at night, with light bulbs. Manu, in a black Køseki T-shirt and red striped sleeves, half smiles. Behind him, a lady with an orthopaedic arm is laughing.',
    },
    borrar: {
      name: 'aunt teres party 2987 - DELETE.jpg',
      alt: 'The same scene, blurred: Manu seems to have two heads, and his sleeves are a smudge.',
    },
    paquita: {
      name: 'paquita in the yard 3312.jpg',
      alt: 'A concert in a farmyard. Paquita la Lenta dances in front of a banner with red polka dots. In the foreground, seen from behind, Manu jumps with his fists in the air and a Bélmez Paquiters T-shirt.',
    },
    losDos: {
      name: 'paquita in the yard, the two of us 3312.jpg',
      alt: 'At the same concert, Manu and his mate, sweaty and arm in arm, look at the camera. The mate is laughing; Manu, almost.',
    },
    cumple: {
      name: 'birthday 1987.jpg',
      alt: 'A dim kitchen. Manu, in a cardboard party hat, looks very seriously at a cake with a great many candles, between two old people who are singing to him.',
    },
    plaza: {
      name: 'the square, nothing 4095.jpg',
      alt: 'A village square at dusk, just after the rain. Manu, older now and going grey, smokes on a bench and looks at the ground. Next to him, a friend with a ponytail and an Alcoy T-shirt rolls a cigarette while talking to him.',
    },
  },
  antonio: {
    brazos: {
      name: 'trying out the arms.jpg',
      alt: 'A kitchen at night. Antonio, with a long ponytail, peels a mandarin while another two arms, mechanical and bone-coloured, play his guitar. On the table there is a fruit-print oilcloth and a milky coffee.',
    },
    camino: {
      name: 'paquita on the track.jpg',
      alt: 'A selfie of Paquita in full sun, on a dirt track between olive trees. She has a red scarf in her hair and another round her neck, and she smiles and holds out her hand to the camera. The village is in the background.',
    },
    venta: {
      name: 'josetes inn (cant see a thing).jpg',
      alt: 'Thick fog, with the flash bouncing off the drops. You can just make out a red “VENTA” sign and a lit doorway with somebody standing in it.',
    },
    jilguero: {
      name: 'the goldfinch is the little dot.jpg',
      alt: 'A cloudy sky over a hill of olive trees. Far away, on the power line, there is a tiny dot that is a bird. A finger covers one corner.',
    },
    criticando: {
      name: 'here we are gossiping.jpg',
      alt: 'A street corner in the village, at night. Four old people sitting out in the cool whisper and laugh. A lady in black, with an orthopaedic arm, looks very seriously at the camera. Antonio gets up from his chair to lean in and listen.',
    },
    tere: {
      name: 'aunt tere (hasnt noticed me looking).jpg',
      alt: 'From inside a car. Aunt Tere, in black, tells a neighbour something in her ear and covers her mouth with her orthopaedic hand. The neighbour, carrying her shopping bag, puts a hand to her chest.',
    },
  },
  casting: {
    tractor:
      'Day is breaking. In the wing mirror of a tractor, Paquita, with a roller in her fringe and a work jacket over her sequins, does her eye make-up and takes the photo at the same time. There is a hen behind her.',
    azada:
      'A threshing floor with a giant dish antenna in the background. Paquita, in a sequin top, a black skirt and work boots, sings into the handle of a hoe as if it were a microphone and points at the camera. There is a cross of red tape on the ground and a radio cassette player on a bale of straw.',
    remate:
      'The same threshing floor. Paquita finishes a spin on one leg, right on top of the cross, with the hoe in one hand and two fingers in a V next to her eye.',
    cola: 'The entrance of a municipal auditorium, on a grey, wet day. Under a “Casting Superidol Jaén” banner, people queue with numbers on: a robot in a wig, a boy with a quiff, a lady in black, a man in a flat cap and a white suit, and three women in the same pink skirt.',
    dorsal:
      'On the same steps, Paquita poses with number 197, a short red jacket, a turquoise polka-dot skirt and country boots. She is carrying a pair of white high-heeled boots in a plastic bag. A finger covers one corner.',
    jurado:
      'The auditorium, seen on the sly from behind the curtain. The man in the white suit sings with a hand on his chest. At the judges’ table there are a lady in red with big hair, a man in a purple jacket who seems to be asleep and an old computer with a 4 on its screen.',
    actuacion:
      'The stage, seen from the seats. Paquita, with number 197 and the white boots on, does the same finish she was rehearsing on the threshing floor, with the microphone stand in her hand. The judges watch her, with their backs to the camera.',
  },
  creature: {
    criatura1: {
      name: 'creature 01.jpg',
      alt: 'A flash photo inside a house. A huge, hairy being, half ape and half person, with a red woolly hat and a stone round its neck, comes out of the pantry with a sack of salt that is spilling as it goes.',
    },
    criatura2: {
      name: 'creature 02.jpg',
      alt: 'The same being, sitting on a river bank crusted with salt, rubs two stones together over a blue plastic bowl. A finger covers the corner.',
    },
    criatura3: {
      name: 'creature 03.jpg',
      alt: 'Seen from a car, with videotape noise. Next to a van full of sacks of salt, a lady in a pink housecoat, shopping bag in hand, haggles with the monkey, who waits with his palm open.',
    },
    bando: {
      name: 'wanted poster.jpg',
      alt: 'An old poster nailed to a whitewashed wall, with an engraving of the monkey. It says, in Spanish: “PUBLIC NOTICE. WANTED. GLUTAMATO. BE IT KNOWN that a monkey who traffics in the salts of the river is on the loose in these hills. DESCRIPTION: Big, adult and fully formed. Unruly hair, red hat, salt in his eyes and a stone for a necklace. Nose, average. Whoever sees him on the mountain shall report it and shall not crowd him. 1,000 PESETAS”.',
    },
    doctor1: {
      name: 'doctor 1.jpg',
      alt: 'A cave with a field laboratory. A bald doctor with a black beard sits dazed in a plastic chair, with one boot off. Beside him, the monkey takes notes in a notebook.',
    },
    doctor2: {
      name: 'doctor 2.jpg',
      alt: 'The same cave. Now the monkey is wearing the white coat and holds a stethoscope to the bald head of the doctor, who sticks his tongue out.',
    },
    era: {
      name: 'Glutamato on the threshing floor.jpg',
      alt: 'At night, on an old stone threshing floor, the monkey dances in a crouch and throws salt over his shoulder. Behind him, a robot cook, the doctor, the lady and a woman in black with an orthopaedic arm do the same. A hen is leaving.',
    },
  },
  creatureNotes: `Day 1
An old man sitting out in the cool of the evening told me there’s a creature living up in the hills. That it comes down at night for salt. That if you leave a sack on your doorstep, in the morning there’s a stone in its place. That his grandfather had already been told about it.

Day 2
I asked at the inn. Some say it’s a bear and others that it’s a man who got lost as a boy. Nobody has seen it, but they all know somebody who has. I’m going to look into it.

Day 5
Three nights now with the pantry open and the camera on the table. Nothing.

Day 8
It exists. Creature 01. Over two metres tall, hair everywhere and a red hat. It took a sack of salt. It didn’t run.

Day 11
I followed the trail of salt uphill until I reached a river. Creature 02. It rubs two stones together over a washing-up bowl. It’s been at it for four hours. The finger is mine.

Day 16
Creature 03. It was at the side of the road, with a van, selling the salt to a lady. She was haggling.

Day 17
I spoke to the lady. She says he’s a mono, a monkey, that his name is Glutamato and that she’s been buying from him for years, like all the women round here. She said, didn’t I know?

Day 18
There’s a poster in the square with his face on it. Judging by the paper, it’s been there a long time. I walk past it every day.

Day 22
A doctor has written to me. He knows I’m investigating, the lady told him. He’s studying him too. We’ve arranged to meet.

Day 23
The doctor told me what he knows. That the monkey lives alone and doesn’t like to be crowded. That he went up there to run experiments on him with a jar, a test tube and a notebook, and half an hour later it was the monkey who had the notebook. That the monkey swapped his sample for sugar and it took him two months to notice. That another day the monkey took his white coat and gave him a check-up, and got the diagnosis right. He gave me two photos.

Day 24
I left a sack on the doorstep.

Day 25
There was a stone in its place.

Day 30
There’s nothing left to investigate. Everybody knew except me. But I can’t get him out of my head. I might write him a song.

Day 38
I’ve written it. It’s called “Glutamato, el mono sódico”. It’s going on the album I’m making.

Day 40
I played the demo on the old threshing floor, for the doctor, the lady, Josete and Aunt Tere. In the second chorus, he turned up. Nobody had told him. He got in front, crouched down and started dancing, and the others behind him, doing the same, without looking at each other. Then he threw the salt.

I have gone absolutely gherkins in Dolby Surround. There’s a photo.`,
  upgrades: {
    sensors: { name: 'Sensors', note: 'On. They cannot be switched off.' },
    arms: {
      name: 'Tensor arms for guitar',
      note: 'On. They strum and pluck so you don’t have to think.',
    },
    valves: {
      name: 'Forehead valves (pair)',
      note: 'They only cover half your face.',
    },
    memory: { name: 'Expanded memory', note: 'With ads.' },
    duende: { name: 'Duende', note: 'License expired in 3987.' },
  },
  death: {
    name: 'Death',
    note: 'Came as standard until 2090. Can now be applied.',
  },
  dying: [
    'Disconnecting the sensors…',
    'Talking the arms into it…',
    'Canceling 3,412 subscriptions…',
    'Giving you your glasses back…',
    'Letting the goldfinch go…',
    'Taking the chair out into the night air…',
  ],
  dyingDone: 'It is now safe to turn off your cortijo.',
  tasks: {
    sadness: { name: 'sadness.exe', cpu: '', time: '2,000 years' },
    dontSweatIt: {
      name: 'dont_sweat_it.exe',
      cpu: 'Not responding',
      time: '1,985 years',
    },
    fringe: { name: 'emo_fringe.dll', cpu: '50%', time: 'half a face' },
    valves: { name: 'forehead_valves.sys', cpu: '1%', time: 'for looks' },
  },
  titles: {
    notes: 'notes.txt',
    photos: 'Photos',
    memories: 'Memories',
    popup: 'Memories Premium',
    popupAgain: 'CONGRATULATIONS!!!',
    upgrades: 'Upgrade Manager',
    diary: 'Diary',
    bin: 'Recycle Bin',
    tasks: 'Task Manager',
    dying: 'Applying death',
    users: 'Switch user',
  },
  ui: {
    heading: (user) => `${user}’s desktop`,
    start: 'Start',
    openWindows: 'Open windows',
    language: 'Language',
    backToAlbum: 'Back to the album',
    shutDown: 'Shut down the cortijo',
    minimize: (title) => `Minimize ${title}`,
    maximize: (title) => `Maximize ${title}`,
    restoreSize: (title) => `Restore ${title}`,
    close: (title) => `Close ${title}`,
    upTo: (folder) => `Up to ${folder}`,
    count: (n) => `${n} ${n === 1 ? 'object' : 'objects'}`,
    printNotice: 'Print poster',
    percent: (n) => `${n}%`,
    plan: '. Your plan includes 12 × 8 pixels per memory.',
    madeWithAi: '. Photos made with AI.',
    activate: 'Switch on',
    deactivate: 'Switch off',
    renew: 'Renew',
    apply: 'Apply',
    on: (action, item) => `${action}: ${item}`,
    adapterOk: 'Connected. It shows.',
    adapterMissing: 'Not found :( Last known location: cortijo.exe',
    next: 'Continue',
    diaryOwner: 'This diary belongs to Paquita.',
    username: 'Username',
    password: 'Password',
    logIn: 'Log in',
    notStored: 'What you type here is neither stored nor sent.',
    restore: 'Restore',
    emptyBin: 'Empty Recycle Bin',
    view: 'View',
    processes: 'Processes',
    performance: 'Performance',
    processesOf: (user) => `${user}’s processes`,
    endTask: 'End task',
    performanceNow: 'Performance: 0%.',
    notPerformative: 'It’s not performative.',
    loggedIn: 'Logged in',
    noPassword: 'No password',
    thanks: 'Thank you for your time',
  },
  popup: {
    shout: 'This memory is not included in your plan',
    text: 'To view it in full resolution, print the coupon and mail it in with a check.',
    shoutAgain: 'CONGRATULATIONS!!!',
    textAgain:
      'You are visitor number 1,000,000 to your own memories. You have won this coupon, which is the same one as before.',
    print: 'Print coupon',
    no: 'No, thanks',
    noAgain: 'I’d rather not remember',
  },
  coupon: {
    label: 'Memory recovery coupon',
    cut: 'Cut along the dotted line',
    title: ['MEMORY RECOVERY', 'COUPON'],
    subtitle: 'For states and memories lost to unpaid bills',
    stamp: 'PLACE STAMP HERE',
    stampNote: '(if you can find one)',
    yes: 'YES! I want the following returned to me:',
    claims: [
      ['One loose memory, chosen by the company', '9,995 pts.'],
      ['Smell of jasmine (nose required)', '14,995 pts.'],
      ['The goldfinch, light ad edition', '4,995 pts.'],
      ['Duende, monthly license', 'on request'],
      ['Death', 'sold out'],
    ],
    fields: [
      'Name or serial number',
      'Your name before the upgrades',
      'Last memory you are sure of',
    ],
    installed: 'Upgrades installed:',
    parts: ['sensors', 'tensor arms', 'forehead valves', 'I don’t remember'],
    sendTo: 'Send this coupon and your check to:',
    address: ['Josete the Humanoid’s Inn, no number', 'Beyond the Fog'],
    signature: 'Signature of the holder (or whoever is left in there)',
    smallPrint:
      'Delivery time: 28 working centuries. Memories are served in low resolution and cannot be returned, even if they aren’t yours. We do not accept cash, cards or pity. Offer valid until February 31, 4095.',
    number: 'Coupon no.',
    credit: [
      'This is part of an album. Don’t send money to anyone.',
      'Or do, who am I to tell you what to do.',
    ],
  },
  game: {
    verse: 'Verse',
    time: 'Time',
    bones: 'Bones',
    sound: 'Sound',
    jump: 'Jump',
    other: 'Take a dump',
    otherHint: 'Space: take a dump',
    label: 'Game: arrow keys to move, space to jump',
    loop: 'Another verse on loop',
    intro:
      'The god of time has you stuck in a verse that never ends. Climb the cortijo before he rewinds it.',
    clocks:
      'The clocks are his dead. Stomp on them: they stretch the verse and leave you their bones to build a ladder. Stomp on them off the beat, when they light up, and they count double.',
    keys: 'Arrow keys to move, space to jump.',
    start: 'Climb the cortijo',
    wonTitle: 'Time has stopped',
    result: (verses, time) => `Verses: ${verses}. Time: ${time}.`,
    won: 'Behind the mother of all clocks there is a cable. It leads to an orthopedic-universal charging adapter.',
    unplug: 'Unplug it',
    left: 'Left',
    right: 'Right',
  },
}
