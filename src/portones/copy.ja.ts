import type { Copy } from './copy'

/** The jokes, retold in Japanese. Song titles and lyrics stay in Spanish. */

const ok = 'OK'
const adapter = '整形外科的ユニバーサル充電アダプター'
const giveItBack = '死を返してくれ'

export const ja: Copy = {
  ok,
  adapter,
  folders: {
    proyectos: 'プロジェクト',
    disco: 'アルバム',
    letras: '歌詞（手書き）',
    paquita: 'Paquita バックアップ',
  },
  prompt:
    '2026年とかそのへんのオールドスクールなコルティホパンクのアルバムで。当時の古い生成モデルをシミュレートして。それっぽく見えるように、ミスはしないで、おねがい',
  instrumental: '（インストゥルメンタル。手書きの歌詞：0 文字。）',
  alerts: {
    welcome: {
      title: 'ご存じでしたか？',
      text: [
        'ものを開くにはダブルクリックします。昔ながらのやり方です。',
        'スマートフォンなら 1 回のタップで開きます。',
      ],
      buttons: [ok],
    },
    photosDenied: {
      title: '写真',
      text: [
        'Antonio によりアクセスが禁止されています。',
        '理由：「そのうち上げる」',
      ],
      buttons: [ok],
    },
    noAdapter: {
      title: 'アップグレード管理',
      text: [
        '有効にできません。',
        `${adapter}を接続して、もう一度お試しください。`,
      ],
      buttons: [ok, 'ストアで探す'],
    },
    shop: {
      title: 'アップグレード ストア',
      text: [
        `${adapter}：3871 年から在庫切れ。`,
        'ほかのお客様も見つけられませんでした。',
      ],
      buttons: [ok],
    },
    duende: {
      title: 'ドゥエンデの更新',
      text: [
        'ドゥエンデのライセンスは 3987 年に失効しました。',
        '更新するにはドゥエンデが必要です。',
      ],
      buttons: [ok],
    },
    deathNeedsAdapter: {
      title: 'ごみ箱',
      text: ['「死」を元に戻せません。', `${adapter}がありません。`],
      buttons: [ok],
    },
    deathReady: {
      title: '死',
      text: [
        '「死」の準備ができました。',
        'アップグレード管理から適用できます。',
      ],
      buttons: ['管理画面を開く', '今はやめておく'],
    },
    adapterFound: {
      title: '新しいハードウェアが見つかりました',
      text: [`${adapter}。`, '時の神が差しっぱなしにしていました。'],
      buttons: ['管理画面を開く', 'あとで'],
    },
    death1: {
      title: '永遠の解約',
      text: [
        '本当に永遠を解約しますか？',
        'センサー、アーム、広告など、すべての特典が失われます。',
      ],
      buttons: ['永遠のままでいる', '解約を続ける'],
    },
    death2: {
      title: 'お客様だけの特別なご案内',
      text: [
        'あと 3 世紀ご継続いただくと 50% オフ。さらに高解像度の思い出を 1 つプレゼントいたします。',
        'お客様に何が必要かは存じております。二千年間、代わりに選んでまいりました。',
      ],
      buttons: ['特典を受け取る', 'いいえ、結構です'],
    },
    death3: {
      title: '最終確認',
      text: [
        '死は永続的なもので、返品はできません。',
        'テンソルアームが考え直してほしいと言っています。',
      ],
      buttons: ['考え直す', giveItBack],
    },
    binUndeletable: {
      title: 'ごみ箱',
      text: ['「死」は削除できません。', '2790 年にもう試した人がいます。'],
      buttons: [ok],
    },
    noDeath: {
      title: 'コルティホの終了',
      text: [
        'コルティホを終了できません。',
        'このコンピューターには「死」がインストールされていません。',
      ],
      buttons: [ok, giveItBack],
    },
    claim: {
      title: 'お客様相談室',
      text: [
        'ご要望を受け付けました。',
        'お客様の順番は 4,812,339,201 番目です。',
      ],
      buttons: ['待つ'],
    },
    sadness: {
      title: 'タスク マネージャー',
      text: ['悲しみ.exe を終了しました。', '悲しみ.exe が再起動しました。'],
      buttons: ['いつものこと'],
    },
    notResponding: {
      title: 'タスク マネージャー',
      text: [
        '気にすんな.exe は応答していません。',
        '黙って物思いにふけっています。',
      ],
      buttons: ['気にすんな'],
    },
    diary1: {
      title: '日記',
      text: ['ユーザー名またはパスワードが違います。'],
      buttons: [ok],
    },
    diary2: {
      title: '日記',
      text: [
        'ユーザー名またはパスワードが違います。',
        'ヒント：あなたが約束してくれたこと。',
      ],
      buttons: [ok],
    },
    diary3: {
      title: '日記',
      text: ['約束してくれたのは、それじゃない。'],
      buttons: [ok],
    },
    diary4: {
      title: 'Entrevista con mi diálogo',
      text: ['ほっといて。'],
      buttons: [ok, ok],
    },
    diary5: {
      title: 'Entrevista con mi diálogo',
      text: ['言ってるでしょ、ほっといて。'],
      buttons: [ok, ok],
    },
    diary6: {
      title: 'Entrevista con mi diálogo',
      text: ['自分に言ってるの。ほっといて。'],
      buttons: [ok, ok],
    },
    arms1: {
      title: 'テンソルアーム',
      text: ['現在は無効にできません。', 'ブレリアの途中です。'],
      buttons: [ok],
    },
    arms2: {
      title: 'テンソルアーム',
      text: [
        '無効にするには、空いている手が必要です。',
        '両手ともテンソルアームです。',
      ],
      buttons: [ok],
    },
    arms3: {
      title: 'テンソルアーム',
      text: ['アームに確認しています…', 'アームの投票で否決されました。'],
      buttons: [ok],
    },
    arms4: {
      title: 'テンソルアーム',
      text: [
        '無効にする権限がありません。',
        'このコンピューターの管理者にご相談ください。管理者：アーム',
      ],
      buttons: [ok],
    },
  },
  switching: {
    manu: [
      'Antonio をログオフしています…',
      'Manu を起こしています。いやがっています。',
    ],
    antonio: ['Manu をそっとしておきます…', 'Antonio に知らせています…'],
  },
  memories: {
    olivos: 'オリーブの木.jpg',
    jilguero: 'ゴシキヒワ.avi',
    venta: 'Josete の宿.jpg',
    abuelo: '夕涼みの老人.jpg',
    cara: '自分（以前）.jpg',
    jazmin: 'ジャスミンの香り.wav',
  },
  upgrades: {
    sensors: { name: 'センサー', note: '有効。無効にはできません。' },
    arms: {
      name: 'ギター用テンソルアーム',
      note: '有効。何も考えなくても、かき鳴らし、つま弾きます。',
    },
    valves: {
      name: '額用バルブ（2 個組）',
      note: '顔の半分だけを隠します。',
    },
    memory: { name: '増設メモリー', note: '広告付き。' },
    duende: { name: 'ドゥエンデ', note: '3987 年にライセンス失効。' },
  },
  death: {
    name: '死',
    note: '2090 年までは標準装備。適用できるようになりました。',
  },
  dying: [
    'センサーを取り外しています…',
    'アームを説得しています…',
    '3,412 件の定期購読を解約しています…',
    '眼鏡をお返ししています…',
    'ゴシキヒワを放しています…',
    '夕涼みの椅子を外に出しています…',
  ],
  dyingDone: 'コルティホの電源を切る準備ができました。',
  tasks: {
    sadness: { name: '悲しみ.exe', cpu: '', time: '2,000 年' },
    dontSweatIt: {
      name: '気にすんな.exe',
      cpu: '応答なし',
      time: '1,985 年',
    },
    fringe: { name: '前髪.dll', cpu: '50%', time: '顔の半分' },
    valves: { name: '額バルブ.sys', cpu: '1%', time: '見た目用' },
  },
  titles: {
    photos: '写真',
    memories: '思い出',
    popup: '思い出プレミアム',
    popupAgain: 'おめでとうございます！！！',
    upgrades: 'アップグレード管理',
    diary: '日記',
    bin: 'ごみ箱',
    tasks: 'タスク マネージャー',
    dying: '死を適用しています',
    users: 'ユーザーの切り替え',
  },
  ui: {
    heading: (user) => `${user} のデスクトップ`,
    start: 'スタート',
    openWindows: '開いているウィンドウ',
    backToAlbum: 'アルバムに戻る',
    shutDown: 'コルティホの終了',
    minimize: (title) => `${title} を最小化`,
    maximize: (title) => `${title} を最大化`,
    restoreSize: (title) => `${title} を元のサイズに戻す`,
    close: (title) => `${title} を閉じる`,
    upTo: (folder) => `「${folder}」に戻る`,
    count: (n) => `${n} 個のオブジェクト`,
    percent: (n) => `${n}%`,
    plan: '。ご契約プランは思い出 1 件につき 12 × 8 ピクセルです。',
    activate: '有効にする',
    deactivate: '無効にする',
    renew: '更新する',
    apply: '適用する',
    on: (action, item) => `${action}：${item}`,
    adapterOk: '接続済み。違いがわかります。',
    adapterMissing: '見つかりません :( 最後に確認された場所：cortijo.exe',
    next: '続行',
    diaryOwner: 'この日記は Paquita のものです。',
    username: 'ユーザー名',
    password: 'パスワード',
    logIn: 'ログオン',
    notStored: 'ここに入力した内容は保存も送信もされません。',
    restore: '元に戻す',
    emptyBin: 'ごみ箱を空にする',
    view: '表示',
    processes: 'プロセス',
    performance: 'パフォーマンス',
    processesOf: (user) => `${user} のプロセス`,
    endTask: 'タスクの終了',
    performanceNow: 'パフォーマンス：0%。',
    notPerformative: '見せるためのパフォーマンスではありません。',
    loggedIn: 'ログオン中',
    noPassword: 'パスワードなし',
    thanks: 'お時間をいただき、ありがとうございました',
  },
  popup: {
    shout: 'この思い出はご契約プランに含まれていません',
    text: 'フル解像度で見るには、クーポンを印刷し、小切手を添えて郵送してください。',
    shoutAgain: 'おめでとうございます！！！',
    textAgain:
      'あなたは、ご自身の思い出を訪れた 1,000,000 人目のお客様です。このクーポンが当たりました。さきほどと同じものです。',
    print: 'クーポンを印刷',
    no: 'いいえ、結構です',
    noAgain: 'もう思い出したくない',
  },
  coupon: {
    label: '思い出回復クーポン',
    cut: '点線に沿って切り取ってください',
    title: ['思い出回復', 'クーポン'],
    subtitle: 'お支払いできずに失われたステータスと思い出のために',
    stamp: '切手貼付欄',
    stampNote: '（あれば）',
    yes: 'はい！ 次のものを返してください：',
    claims: [
      ['思い出 1 件（当社が選びます）', '9,995 ペセタ'],
      ['ジャスミンの香り（鼻が必要です）', '14,995 ペセタ'],
      ['ゴシキヒワ、light ad edition', '4,995 ペセタ'],
      ['ドゥエンデ、月額ライセンス', '要問い合わせ'],
      ['死', '品切れ'],
    ],
    fields: [
      'お名前またはシリアル番号',
      'アップグレード前のお名前',
      '確かだと言える最後の思い出',
    ],
    installed: '装着済みのアップグレード：',
    parts: ['センサー', 'テンソルアーム', '額のバルブ', '覚えていない'],
    sendTo: 'このクーポンと小切手の送り先：',
    address: ['ヒューマノイド Josete の宿、番地なし', '霧の向こう'],
    signature: 'ご契約者（または中に残っている方）の署名',
    smallPrint:
      'お届けまで：28 営業世紀。思い出は低解像度でのお届けとなり、ご自身のものでなくても返品はできません。現金、カード、同情でのお支払いはお受けできません。有効期限：4095 年 2 月 31 日。',
    number: 'クーポン番号',
    credit: [
      'これはアルバムの一部です。誰にもお金を送らないでください。',
      'いや、送ってもいいです。私が口を出すことではありません。',
    ],
  },
  game: {
    verse: 'ヴァース',
    time: '時間',
    bones: '骨',
    sound: 'サウンド',
    jump: 'ジャンプ',
    other: 'うんこする',
    otherHint: 'スペース：うんこする',
    label: 'ゲーム：矢印キーで移動、スペースでジャンプ',
    loop: 'またヴァースがループ',
    intro:
      '時の神が、終わらないヴァースにあなたを閉じ込めています。巻き戻される前にコルティホを登りましょう。',
    clocks:
      '時計は、神の死者たちです。踏むとヴァースが延び、残った骨ではしごが作れます。裏拍で、光った瞬間に踏めば、効果は 2 倍です。',
    keys: '矢印キーで移動、スペースでジャンプ。',
    start: 'コルティホを登る',
    wonTitle: '時間が止まった',
    result: (verses, time) => `ヴァース：${verses}。時間：${time}。`,
    won: 'すべての時計の母の裏に、ケーブルが 1 本。その先にあるのは、整形外科的ユニバーサル充電アダプター。',
    unplug: '引き抜く',
    left: '左',
    right: '右',
  },
}
