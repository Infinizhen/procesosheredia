import type { LocaleCode } from '../i18n/locales'

interface LegalSection {
  heading: string
  body: Array<string | { list: string[] }>
}

export interface LegalDoc {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
  /** Optional note (e.g. "the Spanish version prevails"). */
  note?: string
}

const EMAIL = 'antonio@procesosheredia.com'

/**
 * Privacy & cookies content per locale. Deliberately minimal: this is a
 * personal artist site with no profiling and no tracking cookies. Visits are
 * counted with Cloudflare Web Analytics (cookieless), which Cloudflare injects by
 * itself: it's switched on in its dashboard and leaves no trace in this code.
 * The Spanish text is the legally operative one (controller based in Spain).
 */
export const LEGAL: Record<LocaleCode, LegalDoc> = {
  es: {
    title: 'Privacidad y cookies',
    updated: 'Última actualización: 27 de diciembre de 2026.',
    intro:
      'Esta es la web personal del artista Antonio Procesos Heredia. Está diseñada para recoger los mínimos datos posibles: no elabora perfiles ni instala cookies de seguimiento.',
    sections: [
      {
        heading: 'Responsable',
        body: [
          `Responsable del tratamiento: el titular de procesosheredia.com (Antonio Procesos Heredia). Contacto: ${EMAIL}.`,
        ],
      },
      {
        heading: 'Qué datos tratamos y por qué',
        body: [
          {
            list: [
              'Datos de conexión (incluida la dirección IP): cuando visitas la web, el proveedor de alojamiento (Cloudflare) registra datos técnicos de la conexión para prestar el servicio y garantizar su seguridad. Base jurídica: interés legítimo (seguridad y funcionamiento del sitio).',
              `Correo electrónico: si nos escribes a ${EMAIL}, trataremos los datos de tu mensaje con la única finalidad de responderte. Base jurídica: tu consentimiento al contactarnos.`,
              'Recuento de visitas (Cloudflare Web Analytics): contamos páginas vistas y visitas con datos agregados: página, país, web desde la que se llega, tipo de dispositivo, navegador, sistema operativo y tiempo de carga. No usa cookies, no guarda nada en tu navegador y no sirve para identificarte. Lo usamos solo para saber cuánta gente entra, y podemos consultarlo hasta seis meses atrás. Base jurídica: interés legítimo (conocer el uso del sitio).',
            ],
          },
          'No recopilamos datos para publicidad ni elaboración de perfiles.',
        ],
      },
      {
        heading: 'Proveedores y transferencias',
        body: [
          'Alojamiento, distribución y recuento de visitas: Cloudflare. Puede implicar el tratamiento de datos en servidores fuera del Espacio Económico Europeo (p. ej. EE. UU.) con las garantías adecuadas previstas en el RGPD (cláusulas contractuales tipo / marco de privacidad de datos UE-EE. UU.).',
          'Reproductor de música: si pulsas «Escuchar en Spotify», se carga un reproductor de Spotify que puede instalar sus propias cookies (ver «Cookies»).',
        ],
      },
      {
        heading: 'Conservación',
        body: [
          'Los registros técnicos se conservan el tiempo necesario para la seguridad del servicio. Los correos, mientras dure la comunicación y el plazo legalmente exigible.',
        ],
      },
      {
        heading: 'Tus derechos',
        body: [
          `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${EMAIL}.`,
          'Si consideras que no se han atendido correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (AEPD), www.aepd.es.',
        ],
      },
      {
        heading: 'Cookies',
        body: [
          'Una cookie es un pequeño archivo que un sitio guarda en tu navegador. Esta web no instala cookies propias de seguimiento ni de analítica: las visitas se cuentan sin cookies.',
          {
            list: [
              'Cookies técnicas (Cloudflare): el proveedor puede usar cookies estrictamente necesarias para la seguridad y el funcionamiento del sitio. Están exentas de consentimiento.',
              'Cookies de terceros (Spotify): solo se cargan si pulsas «Escuchar en Spotify». En ese momento, Spotify puede instalar sus propias cookies conforme a su política de privacidad.',
            ],
          },
          'Por eso no mostramos un aviso de cookies: no instalamos cookies no esenciales sin tu acción. Puedes bloquear o eliminar las cookies desde la configuración de tu navegador.',
        ],
      },
      {
        heading: 'Cambios',
        body: [
          'Podemos actualizar esta política. Publicaremos cualquier cambio en esta misma página, indicando su fecha.',
        ],
      },
    ],
  },

  ca: {
    title: 'Privacitat i galetes',
    updated: 'Última actualització: 27 de desembre de 2026.',
    intro:
      'Aquest és el web personal de l’artista Antonio Procesos Heredia. Està dissenyat per recollir tan poques dades com sigui possible: no elabora perfils ni instal·la galetes de seguiment.',
    sections: [
      {
        heading: 'Responsable',
        body: [
          `Responsable del tractament: el titular de procesosheredia.com (Antonio Procesos Heredia). Contacte: ${EMAIL}.`,
        ],
      },
      {
        heading: 'Quines dades tractem i per què',
        body: [
          {
            list: [
              'Dades de connexió (inclosa l’adreça IP): quan visites el web, el proveïdor d’allotjament (Cloudflare) registra dades tècniques de la connexió per prestar el servei i garantir-ne la seguretat. Base jurídica: interès legítim (seguretat i funcionament del lloc).',
              `Correu electrònic: si ens escrius a ${EMAIL}, tractarem les dades del teu missatge amb l’única finalitat de respondre’t. Base jurídica: el teu consentiment en contactar-nos.`,
              'Recompte de visites (Cloudflare Web Analytics): comptem pàgines vistes i visites amb dades agregades: pàgina, país, web des del qual s’arriba, tipus de dispositiu, navegador, sistema operatiu i temps de càrrega. No fa servir galetes, no desa res al teu navegador i no serveix per identificar-te. Ho fem servir només per saber quanta gent entra, i podem consultar-ho fins a sis mesos enrere. Base jurídica: interès legítim (conèixer l’ús del lloc).',
            ],
          },
          'No recopilem dades per a publicitat ni elaboració de perfils.',
        ],
      },
      {
        heading: 'Proveïdors i transferències',
        body: [
          'Allotjament, distribució i recompte de visites: Cloudflare. Pot implicar el tractament de dades en servidors de fora de l’Espai Econòmic Europeu (p. ex., els EUA) amb les garanties adequades previstes en l’RGPD (clàusules contractuals tipus / marc de privacitat de dades UE-EUA).',
          'Reproductor de música: si prems «Escolta-ho a Spotify», es carrega un reproductor de Spotify que pot instal·lar les seves pròpies galetes (vegeu «Galetes»).',
        ],
      },
      {
        heading: 'Conservació',
        body: [
          'Els registres tècnics es conserven el temps necessari per a la seguretat del servei. Els correus, mentre duri la comunicació i el termini legalment exigible.',
        ],
      },
      {
        heading: 'Els teus drets',
        body: [
          `Pots exercir els teus drets d’accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a ${EMAIL}.`,
          'Si consideres que no s’han atès correctament, pots presentar una reclamació davant l’Agència Espanyola de Protecció de Dades (AEPD), www.aepd.es.',
        ],
      },
      {
        heading: 'Galetes',
        body: [
          'Una galeta és un petit fitxer que un lloc desa al teu navegador. Aquest web no instal·la galetes pròpies de seguiment ni d’analítica: les visites es compten sense galetes.',
          {
            list: [
              'Galetes tècniques (Cloudflare): el proveïdor pot fer servir galetes estrictament necessàries per a la seguretat i el funcionament del lloc. Estan exemptes de consentiment.',
              'Galetes de tercers (Spotify): només es carreguen si prems «Escolta-ho a Spotify». En aquell moment, Spotify pot instal·lar les seves pròpies galetes d’acord amb la seva política de privacitat.',
            ],
          },
          'Per això no mostrem cap avís de galetes: no instal·lem galetes no essencials sense la teva acció. Pots bloquejar o eliminar les galetes des de la configuració del navegador.',
        ],
      },
      {
        heading: 'Canvis',
        body: [
          'Podem actualitzar aquesta política. Publicarem qualsevol canvi en aquesta mateixa pàgina i n’indicarem la data.',
        ],
      },
    ],
    note: 'La versió en castellà és la jurídicament vinculant.',
  },

  gl: {
    title: 'Privacidade e cookies',
    updated: 'Última actualización: 27 de decembro de 2026.',
    intro:
      'Esta é a web persoal do artista Antonio Procesos Heredia. Está deseñada para recoller os mínimos datos posibles: non elabora perfís nin instala cookies de seguimento.',
    sections: [
      {
        heading: 'Responsable',
        body: [
          `Responsable do tratamento: o titular de procesosheredia.com (Antonio Procesos Heredia). Contacto: ${EMAIL}.`,
        ],
      },
      {
        heading: 'Que datos tratamos e por que',
        body: [
          {
            list: [
              'Datos de conexión (incluído o enderezo IP): cando visitas a web, o provedor de aloxamento (Cloudflare) rexistra datos técnicos da conexión para prestar o servizo e garantir a súa seguridade. Base xurídica: interese lexítimo (seguridade e funcionamento do sitio).',
              `Correo electrónico: se nos escribes a ${EMAIL}, trataremos os datos da túa mensaxe coa única finalidade de responderche. Base xurídica: o teu consentimento ao contactares connosco.`,
              'Contaxe de visitas (Cloudflare Web Analytics): contamos páxinas vistas e visitas con datos agregados: páxina, país, web desde a que se chega, tipo de dispositivo, navegador, sistema operativo e tempo de carga. Non usa cookies, non garda nada no teu navegador e non serve para identificarte. Usámolo só para saber canta xente entra, e podemos consultalo ata seis meses atrás. Base xurídica: interese lexítimo (coñecer o uso do sitio).',
            ],
          },
          'Non recompilamos datos para publicidade nin elaboración de perfís.',
        ],
      },
      {
        heading: 'Provedores e transferencias',
        body: [
          'Aloxamento, distribución e contaxe de visitas: Cloudflare. Pode implicar o tratamento de datos en servidores fóra do Espazo Económico Europeo (p. ex., os EUA) coas garantías adecuadas previstas no RXPD (cláusulas contractuais tipo / marco de privacidade de datos UE-EUA).',
          'Reprodutor de música: se premes «Escoitar en Spotify», cárgase un reprodutor de Spotify que pode instalar as súas propias cookies (ver «Cookies»).',
        ],
      },
      {
        heading: 'Conservación',
        body: [
          'Os rexistros técnicos consérvanse o tempo necesario para a seguridade do servizo. Os correos, mentres dure a comunicación e o prazo legalmente esixible.',
        ],
      },
      {
        heading: 'Os teus dereitos',
        body: [
          `Podes exercer os teus dereitos de acceso, rectificación, supresión, oposición, limitación e portabilidade escribindo a ${EMAIL}.`,
          'Se consideras que non se atenderon correctamente, podes reclamar ante a Axencia Española de Protección de Datos (AEPD), www.aepd.es.',
        ],
      },
      {
        heading: 'Cookies',
        body: [
          'Unha cookie é un pequeno ficheiro que un sitio garda no teu navegador. Esta web non instala cookies propias de seguimento nin de analítica: as visitas cóntanse sen cookies.',
          {
            list: [
              'Cookies técnicas (Cloudflare): o provedor pode usar cookies estritamente necesarias para a seguridade e o funcionamento do sitio. Están exentas de consentimento.',
              'Cookies de terceiros (Spotify): só se cargan se premes «Escoitar en Spotify». Nese momento, Spotify pode instalar as súas propias cookies conforme á súa política de privacidade.',
            ],
          },
          'Por iso non mostramos un aviso de cookies: non instalamos cookies non esenciais sen a túa acción. Podes bloquear ou eliminar as cookies desde a configuración do teu navegador.',
        ],
      },
      {
        heading: 'Cambios',
        body: [
          'Podemos actualizar esta política. Publicaremos calquera cambio nesta mesma páxina, indicando a súa data.',
        ],
      },
    ],
    note: 'A versión en castelán é a xuridicamente vinculante.',
  },

  eu: {
    title: 'Pribatutasuna eta cookieak',
    updated: 'Azken eguneratzea: 2026ko abenduaren 27a.',
    intro:
      'Hau Antonio Procesos Heredia artistaren webgune pertsonala da. Ahalik eta datu gutxien biltzeko diseinatuta dago: ez du profilik egiten, eta ez du jarraipen-cookierik instalatzen.',
    sections: [
      {
        heading: 'Arduraduna',
        body: [
          `Tratamenduaren arduraduna: procesosheredia.com webgunearen titularra (Antonio Procesos Heredia). Kontaktua: ${EMAIL}.`,
        ],
      },
      {
        heading: 'Zer datu tratatzen ditugun eta zergatik',
        body: [
          {
            list: [
              'Konexio-datuak (IP helbidea barne): webgunea bisitatzen duzunean, ostatatze-hornitzaileak (Cloudflare) konexioaren datu teknikoak erregistratzen ditu, zerbitzua emateko eta haren segurtasuna bermatzeko. Oinarri juridikoa: interes legitimoa (webgunearen segurtasuna eta funtzionamendua).',
              `Posta elektronikoa: ${EMAIL} helbidera idazten badiguzu, zure mezuko datuak zuri erantzuteko bakarrik erabiliko ditugu. Oinarri juridikoa: gurekin harremanetan jartzean ematen duzun adostasuna.`,
              'Bisiten zenbaketa (Cloudflare Web Analytics): ikusitako orriak eta bisitak zenbatzen ditugu, datu agregatuekin: orria, herrialdea, zein webgunetatik iritsi zaren, gailu mota, nabigatzailea, sistema eragilea eta kargatzeko denbora. Ez du cookierik erabiltzen, ez du ezer gordetzen zure nabigatzailean eta ez du balio zu identifikatzeko. Zenbat jende sartzen den jakiteko bakarrik erabiltzen dugu, eta azken sei hilabeteetako datuak kontsulta ditzakegu. Oinarri juridikoa: interes legitimoa (webgunearen erabilera ezagutzea).',
            ],
          },
          'Ez dugu daturik biltzen, ez publizitaterako, ez profilak egiteko.',
        ],
      },
      {
        heading: 'Hornitzaileak eta transferentziak',
        body: [
          'Ostatatzea, banaketa eta bisiten zenbaketa: Cloudflare. Datuak Europako Esparru Ekonomikotik kanpoko zerbitzarietan trata daitezke (adibidez, AEBn), DBEOk aurreikusitako berme egokiekin (kontratuetarako klausula-ereduak / EB-AEB datuen pribatutasun-esparrua).',
          'Musika-erreproduzigailua: «Entzun Spotifyn» sakatzen baduzu, Spotifyren erreproduzigailu bat kargatzen da, eta horrek bere cookieak instala ditzake (ikus «Cookieak»).',
        ],
      },
      {
        heading: 'Datuak gordetzea',
        body: [
          'Erregistro teknikoak zerbitzuaren segurtasunerako behar den denboran gordetzen dira. Mezuak, berriz, komunikazioak irauten duen bitartean eta legeak eskatzen duen epean.',
        ],
      },
      {
        heading: 'Zure eskubideak',
        body: [
          `Datuetara irispidea izateko, datuak zuzentzeko, ezerezteko, aurka egiteko, tratamendua mugatzeko eta datuak transferitzeko eskubideak balia ditzakezu, ${EMAIL} helbidera idatzita.`,
          'Zure eskubideak behar bezala errespetatu ez direla uste baduzu, erreklamazioa aurkez dezakezu Datuak Babesteko Espainiako Agentzian (AEPD), www.aepd.es.',
        ],
      },
      {
        heading: 'Cookieak',
        body: [
          'Cookie bat webgune batek zure nabigatzailean gordetzen duen fitxategi txiki bat da. Webgune honek ez du jarraipeneko edo analitikako cookie propiorik instalatzen: bisitak cookierik gabe zenbatzen dira.',
          {
            list: [
              'Cookie teknikoak (Cloudflare): hornitzaileak webgunearen segurtasunerako eta funtzionamendurako ezinbestekoak diren cookieak erabil ditzake. Ez dute adostasunik behar.',
              'Hirugarrenen cookieak (Spotify): «Entzun Spotifyn» sakatzen baduzu bakarrik kargatzen dira. Une horretan, Spotifyk bere cookieak instala ditzake, bere pribatutasun-politikaren arabera.',
            ],
          },
          'Horregatik ez dugu cookie-oharrik erakusten: ez dugu ezinbestekoa ez den cookierik instalatzen zuk ezer egin gabe. Cookieak blokeatu edo ezaba ditzakezu nabigatzailearen ezarpenetan.',
        ],
      },
      {
        heading: 'Aldaketak',
        body: [
          'Politika hau eguneratu dezakegu. Aldaketak orri honetan bertan argitaratuko ditugu, data adierazita.',
        ],
      },
    ],
    note: 'Gaztelaniazko bertsioa da juridikoki loteslea.',
  },

  en: {
    title: 'Privacy & cookies',
    updated: 'Last updated: 27 December 2026.',
    intro:
      'This is the personal website of the artist Antonio Procesos Heredia. It is built to collect as little data as possible: no profiling and no tracking cookies.',
    sections: [
      {
        heading: 'Data controller',
        body: [
          `Controller: the owner of procesosheredia.com (Antonio Procesos Heredia). Contact: ${EMAIL}.`,
        ],
      },
      {
        heading: 'What data we process, and why',
        body: [
          {
            list: [
              'Connection data (including your IP address): when you visit, the hosting provider (Cloudflare) logs technical connection data to deliver the service and keep it secure. Legal basis: legitimate interest (security and operation of the site).',
              `Email: if you write to ${EMAIL}, we process the data in your message solely to reply. Legal basis: your consent in contacting us.`,
              'Visit counter (Cloudflare Web Analytics): we count page views and visits using aggregate data: page, country, the site you came from, device type, browser, operating system and loading time. It uses no cookies, stores nothing in your browser and cannot be used to identify you. We use it only to know how many people come, and can look back up to six months. Legal basis: legitimate interest (knowing how the site is used).',
            ],
          },
          'We do not collect data for advertising or profiling.',
        ],
      },
      {
        heading: 'Providers & transfers',
        body: [
          'Hosting, delivery and visit counter: Cloudflare. This may involve processing on servers outside the European Economic Area (e.g. the USA) under the appropriate GDPR safeguards (standard contractual clauses / EU–US Data Privacy Framework).',
          'Music player: if you click “Listen on Spotify”, a Spotify player loads which may set its own cookies (see “Cookies”).',
        ],
      },
      {
        heading: 'Retention',
        body: [
          'Technical logs are kept for as long as needed for the security of the service. Emails are kept for the duration of the exchange and any legally required period.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          `You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to ${EMAIL}.`,
          'If you believe your request was not handled properly, you may lodge a complaint with the Spanish Data Protection Agency (AEPD), www.aepd.es.',
        ],
      },
      {
        heading: 'Cookies',
        body: [
          'A cookie is a small file a site stores in your browser. This site sets no first-party tracking or analytics cookies: visits are counted without cookies.',
          {
            list: [
              'Technical cookies (Cloudflare): the provider may use strictly necessary cookies for the security and operation of the site. These are exempt from consent.',
              'Third-party cookies (Spotify): these load only if you click “Listen on Spotify”. Spotify may then set its own cookies under its privacy policy.',
            ],
          },
          'That is why we show no cookie banner: we set no non-essential cookies without your action. You can block or delete cookies in your browser settings.',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'We may update this policy. Any changes will be posted on this page with their date.',
        ],
      },
    ],
    note: 'The Spanish version is the legally binding one.',
  },

  ja: {
    title: 'プライバシーとクッキー',
    updated: '最終更新日：2026年12月27日',
    intro:
      '本サイトはアーティスト Antonio Procesos Heredia の個人サイトです。収集するデータが最小限になるよう設計されており、プロファイリングやトラッキングクッキーは使用していません。',
    sections: [
      {
        heading: '管理者',
        body: [
          `管理者：procesosheredia.com の運営者（Antonio Procesos Heredia）。連絡先：${EMAIL}`,
        ],
      },
      {
        heading: '取得するデータと目的',
        body: [
          {
            list: [
              '接続データ（IP アドレスを含む）：サイト閲覧時、ホスティング事業者（Cloudflare）がサービスの提供と安全確保のために技術的な接続データを記録します。法的根拠：正当な利益（サイトのセキュリティと運用）。',
              `メール：${EMAIL} にご連絡いただいた場合、メッセージに含まれるデータは返信の目的にのみ取り扱います。法的根拠：お問い合わせをもって示されたご本人の同意。`,
              'アクセス数の計測（Cloudflare Web Analytics）：ページビュー数と訪問数を、集計データ（ページ、国、参照元サイト、デバイスの種類、ブラウザ、OS、読み込み時間）で計測します。クッキーは使用せず、ブラウザには何も保存せず、個人の特定にも使えません。どのくらいの方が訪れているかを知るためだけに利用し、過去 6 か月分まで参照できます。法的根拠：正当な利益（サイトの利用状況の把握）。',
            ],
          },
          '広告やプロファイリングのためのデータ収集は行いません。',
        ],
      },
      {
        heading: 'サービス提供事業者と EEA 域外への移転',
        body: [
          'ホスティング、配信およびアクセス数の計測：Cloudflare。欧州経済領域（EEA）域外（米国など）のサーバーでの処理を伴う場合がありますが、GDPR が定める適切な保護措置（標準契約条項／EU・米国データプライバシーフレームワーク）に基づきます。',
          '音楽プレーヤー：「Spotify で聴く」を押すと Spotify のプレーヤーが読み込まれ、独自のクッキーが設定される場合があります（「クッキー」参照）。',
        ],
      },
      {
        heading: '保存期間',
        body: [
          '技術ログはサービスの安全確保に必要な期間保存します。メールはやり取りの期間および法令上必要な期間保存します。',
        ],
      },
      {
        heading: 'ご利用の方の権利',
        body: [
          `アクセス、訂正、消去、取扱いの制限、データポータビリティの権利、および異議を述べる権利は、${EMAIL} への連絡により行使できます。`,
          '対応が適切でないと考える場合、スペインデータ保護庁（AEPD、www.aepd.es）に苦情を申し立てることができます。',
        ],
      },
      {
        heading: 'クッキー',
        body: [
          'クッキーとは、サイトがブラウザに保存する小さなファイルです。本サイトは独自のトラッキング／解析クッキーを使用しません。アクセス数はクッキーなしで計測しています。',
          {
            list: [
              '必須クッキー（Cloudflare）：提供事業者がサイトの安全と動作に必要不可欠なクッキーを使用する場合があります。これらは同意が不要です。',
              'サードパーティクッキー（Spotify）：「Spotify で聴く」を押した場合のみ読み込まれ、その際 Spotify が自社のポリシーに基づきクッキーを設定する場合があります。',
            ],
          },
          'そのため、クッキーのバナーは表示していません。ご利用の方の操作なしに、必須ではないクッキーを設定することはありません。クッキーはブラウザの設定でブロック・削除できます。',
        ],
      },
      {
        heading: '変更',
        body: [
          '本ポリシーは更新される場合があります。変更はこのページに更新日とともに掲載します。',
        ],
      },
    ],
    note: '法的にはスペイン語版が優先されます。',
  },
}
