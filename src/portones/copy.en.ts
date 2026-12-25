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
    paquita: 'Paquita Backup',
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
    photosDenied: {
      title: 'Photos',
      text: [
        'Access denied by Antonio.',
        'Reason: “I’ll upload them someday”.',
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
    backToAlbum: 'Back to the album',
    shutDown: 'Shut down the cortijo',
    minimize: (title) => `Minimize ${title}`,
    maximize: (title) => `Maximize ${title}`,
    restoreSize: (title) => `Restore ${title}`,
    close: (title) => `Close ${title}`,
    upTo: (folder) => `Up to ${folder}`,
    count: (n) => `${n} ${n === 1 ? 'object' : 'objects'}`,
    percent: (n) => `${n}%`,
    plan: '. Your plan includes 12 × 8 pixels per memory.',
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
