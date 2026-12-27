import { LOCALES, type LocaleCode } from '../i18n/locales'
import { ARTIST_NAME, SITE_URL } from './seo'

/**
 * A music release (single, EP or album). This is the single source of truth for
 * the Releases section, the featured slot on the home page, and per-release SEO.
 *
 * `spotifyAlbumId` is the bare album id (the path segment in an
 * `open.spotify.com/album/<id>` URL, ignoring any `?si=` share token), or
 * `null` when there is no published album page yet.
 */
/** One track of a multi-song release. No `lyrics` ⇒ an instrumental. */
export interface Track {
  /** Track title (language-neutral). */
  title: string
  /** Lyrics (verbatim), or omitted for an instrumental track. */
  lyrics?: string
  /** YouTube video id, for a track that has a music video. */
  video?: string
}

export interface Release {
  /** URL-safe identifier used in `/releases/:slug`. */
  slug: string
  /** Display title (language-neutral — track titles aren't translated). */
  title: string
  /** Release date, ISO `YYYY-MM-DD`, or `null` while it isn't decided yet. */
  date: string | null
  /** Spotify album id, or `null` while the release is upcoming. */
  spotifyAlbumId: string | null
  /**
   * All-platforms smart link (a Ditto `ditto.fm/<slug>` URL): streaming once the
   * release is out, a pre-save page while it is upcoming. Omitted when there is
   * no smart link for the release yet.
   */
  smartLink?: string
  /** Cover art served from `public/covers`. */
  cover: string
  /** Short type label key suffix: 'single' | 'ep' | 'album'. */
  kind: 'single' | 'ep' | 'album'
  /** The one release promoted on the home page. Exactly one should be true. */
  featured: boolean
  /**
   * Lyrics for a single (verbatim). For multi-song releases use `tracks`
   * instead; a release should set at most one of `lyrics` / `tracks`.
   */
  lyrics?: string
  /** Path, under the locale, of the release's own toy (e.g. `/portones`). */
  toy?: string
  /** Track list for an EP/album, each track optionally with its own lyrics. */
  tracks?: Track[]
}

/**
 * All releases. Newest entries can go anywhere — helpers sort by date.
 *
 * A release with no `spotifyAlbumId` is upcoming: it renders as "coming soon",
 * with its date only if there is one. Drop the real id in when it's out and its
 * player + Spotify link light up.
 */
export const RELEASES: Release[] = [
  {
    slug: 'permiteme-intentarlo',
    title: 'Permíteme intentarlo',
    date: '2026-05-07',
    spotifyAlbumId: '4aYoKShEeyz101xa5KqgPp',
    smartLink: 'https://ditto.fm/permiteme-intentarlo',
    cover: '/covers/permiteme-intentarlo.jpg',
    kind: 'single',
    featured: false,
    lyrics: `Pensativo sobre mi cama,
ojos cerrao, el cacharro bien configurao,
preparao para el proceso.

Sobre la mesilla de noche una nota te dejao.

No puedo más, no aguanto,
siento no haber podío verte,
aquí hay una salida, que es inevitable,
y yo la quiero tanto...

Los recuerdos en el parque, las caladas tras el muro,
me vienen tientos de las veces que reímos juntos.
Sé que es reprochable, pero de esto estoy seguro.

Y no quiero perderlos, (los recuerdos en el parque)
no sé qué hay más allá, y no quiero verlo. (es inevitable)
Así que permíteme intentarlo. (permíteme intentarlo)

La trascendencia del ser,
de la mente y el cuerpo.
El paso adelante, el futuro que quiero ver.

Sin miedo a morir. (hay un futuro que quiero ver)
En un recipiente nuevo. (sin miedo a morir)

Y por eso, cuando despierte de nuevo, no será aquí. (no será aquí)
La consciencia se transmite por la red y cuando acabe,
estaré muy lejos y me pienso quedar allí. (sin miedo a morir)

Lo siento, lo siento tanto pero...
pero es que esto yo no puedo,
y ya veremo si m'arrepiento pero es que simplemente

NO QUIERO MORIR.`,
  },
  {
    slug: 'lirios-del-apocalipsis',
    title: 'Lirios del Apocalipsis',
    date: '2026-05-29',
    spotifyAlbumId: '5bTOzSrqRUVjmXOFgf7mWp',
    smartLink: 'https://ditto.fm/lirios-del-apocalipsis',
    cover: '/covers/lirios-del-apocalipsis.jpg',
    kind: 'single',
    featured: false,
    lyrics: `Cae la ciudad pero el aire está en calma,
calma en el pecho, pecho sin alma,
arma el silencio, lento me abraza,
abraza el fin, que a todos alcanza.

Arde el reloj pero el pulso no corre,
corre la gente, su mente se rompe,
rompe la prisa, risa en el borde,
borde del todo, el todo se esconde.

Lirios del apocalipsis, que crecen sin prisa.
Libres en el frenesí, estático éxtasis que expone sus pétalos.
Goteando de sangre, les crece otro brote, los mece la brisa.

Esconde el miedo, miedo se apaga,
apaga la llama, llama que engaña,
engaña el ruido, mi oído descansa,
descanso del mundo, el mundo se para.

Para en mis ojos, ojos sin juicio,
juicio disuelto, resuelvo el principio,
reinician las ruinas, y las ruinas bendigo,
bendigo este fin, del cual soy testigo.

Lirios del apocalipsis, que crecen sin prisa.
Libres en el frenesí, estático éxtasis que expone sus pétalos.
Goteando de sangre, les crece otro brote, los mece la brisa.`,
  },
  {
    slug: 'el-increible-viaje-de-paquita',
    title: 'El increíble viaje de Paquita',
    date: '2026-06-05',
    spotifyAlbumId: '4uxVBFrClPf8xRAJsoBTNy',
    smartLink: 'https://ditto.fm/el-increible-viaje-de-paquita',
    cover: '/covers/el-increible-viaje-de-paquita.jpg',
    kind: 'ep',
    featured: false,
    tracks: [
      {
        title: 'Conciliación Familiar',
        lyrics: `Nacida pa ser aidol,
pero tenía que ayudar a mi familia con el campo.
Nacida pa ser aidol,
pero tenía que ayudar.

A la virgen del reinicio doy las gracias
porque tengo una familia generada
por un glitch procedural.
Puedo pasarme, y es que de hecho
ya me paso todo el día,
pero en serio, todo el día,
bailando sin parar.

Bailando K-pop,
bailando K-pop.
Bailando K-pop,
mi familia baila K-pop.
Bailando K-pop,
bailando K-pop.

Bailando K-pop,
bailando K-pop.
Bailando K-pop,
mi familia baila K-pop,
mi familia baila K-pop.
Bailando K-pop,
bailando K-pop.

Te-te-tengo una familia
generada por un glitch procedural.
A la vir-generativa del reinicio,
todo el día, todo el día, todo el día,
bailando K-pop sin parar.

Bailando K-pop sin parar.

Bai-lan-do qué?`,
      },
      {
        title: 'Quejíos',
        lyrics: `Asustao por un segundo,
el cuerpo se congela
por el asco que me da el verte la cara
y tus ojeras.
Un láser desde el carro de caballos la ilumina,
el tiempo del espacio se separa
y ya no puedo más.

Ay, qué angustia das.
Ponte un antifaz,
que eres más feo que pegarle a un padre
y encima tienes pinta de ser capaz.

Quisiera correr pero no puedo,
el demonio que contraté
pa la parálisis del miedo
quiere que escuche su mixtape.

Gírate, surmano, mírate,
que eres más feo que una nevera por detrás,
más pesao que Joseba el de Carglass
y con tó lo que he vomitao
no me queda más.

Cualquiera corre solo
por no volverte a ver.
Buscando callejones sibilinos pa perderte,
esquivo el carro de naranjas,
quiebro la esquina
y me vuelve a aparecer.

Quisiera correr pero no puedo,
el demonio que contraté
pa la parálisis del miedo
quiere que escuche su mixtape.

Quisiera correr pero no puedo,
el demonio que contraté
pa la parálisis del miedo
quiere que escuche su mixtape.`,
      },
      {
        title: 'Reyertas',
      },
      {
        title: 'Ishtar',
        // Music video: youtube.com/watch?v=TqU2PzJXtEc
        video: 'TqU2PzJXtEc',
        lyrics: `Arrebatao de entre mis sueños,
una visión de calma y sosiego.
Intento alcanzarla, no puedo,
y me revuelvo para caer luego.

Si al gritarte que te quiero
me falta el aliento y salgo a por ti,
las fuerzas me abandonan
y te alejas en un bucle sin fin.

Energías infinitas,
terremotos incontables,
el planeta retumbaba a tus pies
y tú lo sabes.

Se me nieblan los recuerdos y te pierdo.
Te juro que no quiero,
pero es cierto.

Si al gritarte que te quiero
me falta el aliento y salgo a por ti,
las fuerzas me abandonan
y te alejas en un bucle sin fin.

Si al buscarte no te encuentro,
desfallezco y me sorprendo
pensando que aún estás junto a mí.

Imaginando que aún estás aquí.
Que aún estás aquí.

Si al gritarte que te quiero
me falta el aliento y salgo a por ti,
las fuerzas me abandonan
y te alejas en un bucle sin fin.`,
      },
      {
        title: 'Señal privá de la primavera',
        lyrics: `Pensaba yo en la antena vieja allá en la era,
sintonías en frecuencia,
recibiendo la señal privá de la primavera,
recibiendo la señal privá de la primavera.

Ay, qué pena tan callá,
que ni el viento la consuela,
se me borran los recuerdos
cuando cambia la marea.

El trigo ya no responde, el río no se estremece,
los molinos giran juntos,
y en el viento se mezclan los sentidos al pasar,
y en el viento se mezclan los sentidos al pasar.

Ay, qué pena tan callá,
que ni el viento la consuela,
se me borran los recuerdos
cuando cambias de cadena.

De noche sube la luna, triste y de cera,
drones que iluminan los jazmines,
los reflejos del dolor dibujan sombras que esperan afuera,
sombras que persisten aunque tus ojos me iluminen.

Ay, qué pena tan callá,
que ni el viento la consuela,
se me borran los recuerdos
cuando fuerzan las banderas.

Antena, faro del campo, tu ritmo en otro tempo,
ya no suenas ni respondes,
solo guardas en tus textos la memoria de otros tiempos,
la memoria de otros tiempos.

Ay, qué pena tan callá,
que ni el viento la consuela,
se me borran los recuerdos
cuando cambia la marea.`,
      },
    ],
  },
  {
    slug: 'glutamato-el-mono-sodico',
    title: 'Glutamato, el mono sódico',
    // Upcoming. On release day set `spotifyAlbumId` and `smartLink`: its page
    // and its home light up by themselves.
    date: '2027-01-15',
    spotifyAlbumId: null,
    cover: '/covers/glutamato-el-mono-sodico.jpg',
    kind: 'album',
    featured: true,
    toy: '/portones',
    tracks: [
      {
        title: 'Cuando subas al cortijo',
        lyrics: `Cuando subas al cortijo, acuérdate de aquellos días
en la venta de Josete el humanoide,
donde se fugaban los chavales tras la niebla
pa cantarle a los muertos, cuando aún quedaban muertos,
y llegaron los clanes con sus planes y sus precios:
el ritual, mensual,
¡¡¡Y APARTE LOS SUEÑOOOOOOOOS!!!.

Me quitaron las gafas, me pusieron sensores, ahora toco la guitarra con unas nuevas expansiones!
Son como unos brazos tensores que la rascan y puntean sin que tenga que pensar.

¡¡¡SIN QUE TENGA QUE PENSAR!!!

DEVUÉLVEME LA MUERTE!
DEVUÉLVEME LA MUERTE!

Ahora ya no tengo duende y duele, y duele y duele porque ya no estoy suscrito y la morralla cibernética me se mezcla con anuncios y pop-ups.

Recuerdos en la nube suben cuando pienso en los olivos y el jilguero que no para de cantar, actualiza los estados con su ritmo peculiar.

Estados y recuerdos que he perdido - ¡¡¡POR NO PO-DER PA-GAAAAAAR!!!

DEVUÉLVEME MI DUENDE!
DEVUÉLVEME MI DUENDE!
DEVUÉLVEME LA MUERTE!!!
DEVUÉLVEME LA MUERTE!!!

OOOOOOOOOLE!!!`,
      },
      {
        title: 'Muriendo al fresco',
        lyrics: `El viejo, con los pliegue de la cara marcao
por siglo de metal ya gastao,
se sentaba muchas noche en el portá,
mirando un cielo que apenas se veía ya,

Ahora, con cá chasquido de engranaje en su pecho,
sentía que algo se le escurría,
como agua para helecho,
evaporándose en sequía.

Ay mare mía, que aún brilla una chispa que no sé nombrar!
ay mare mía, que la memoria corre sin mirar atrá!

Una noche, mientras rezaba a dios el viejo sintió una rara punzá, como un quiebro en el sistema,
quizá un recuerdo rebelde de pasá.

Creyó por un momento oler jazmine, y, sabiendo que no era posible deseaba que todo termine.

Pensó que, si alguna vez pudiera morí de verdad, querría hacerlo en su portón, tomando el fresco y escuchando a lo jilguero del balcón.

Ay mare mía, que aún brilla una chispa que no sé nombrar!
ay mare mía, que la memoria corre sin mirar atrá!
AY, MARE MÍA, QUE NO LA SÉ NOMBRÁ! AYYYY MARE MÍA, QUE SE ME APAGA LA CHISPA Y NO LA PUEDO REINSTALÁ!`,
      },
      {
        title: 'Supernovas',
        lyrics: `Me descubro en un viaje a las estrellas,
viajé lejos y las vi a todas, todas ellas.
Contemplé todo tipo de explosiones y,
De entre todas, las violentas las más bellas.

Cometas que comentan que hace tiempo que lo intentan,
se transportan y revientan y en tu propio firmamento se reinventan y fragmentan en semillas que proyectan vida tras las sombras de la sangre que de tus heridas brota, y

Supernovas vi al pasar, y singularidades devorar,
Luces y formas perfectas para mentes enfermas.

HE VISTO ESPECIES DEVORARSE EN VORÁGINES INDESCRIPTIBLES DE ODIO INDEFINIBLE!
ETERNAS GUERRAS FAMILIARES! ENFRENTÁNDOSE PLANETAS Y SISTEMAS ESTELARES!

Supernovas vi al pasar, y singularidades devorar,
Luces y formas perfectas para mentes enfermas.

Y en la distancia que se rasga entre espacios comprendo...

QUE NO SOY YO SINO EL TIEMPO, Y A LA PROPIA EPIFANÍA ME ENTREGO EN UN BAILE, Y LE TIENTO, CON CADENAS DE SECUENCIAS ABYECTAS, MÁS NUEVAS ESTAS, Y CONCEPTOS CONCRETOS, Y SOMBRAS, FUNCIONES, MODALES CORRECTOS Y LUCES Y FORMAS PERFECTAS...

¡¡¡PARA MENTES ENFERMAS!!!

SUPERNOVAS VI AL PASAR, Y SINGULARIDADES DEVORAR,
LUCES Y FORMAS PERFECTAS PARA MENTES ENFERMAS!

SUPERNOVAS VI AL PASAR, Y SINGULARIDADES DEVORAR,
LUCES Y FORMAS PERFECTAS PA-RA MEN-TES EN-FER-MAAAAAAAAAAAAAAAAS!!!

¡¡¡PARA MENTES ENFERMAS!!!`,
      },
      {
        title: 'Adaptador de cargado ortopédico-universal',
      },
      {
        title: 'Glutamato, el mono sódico',
        lyrics: `Glutamato es un mono, pero no un mono normal,
vive solo en la montaña, junto a un río mineral.
Tiene el pelo alborotao, lleva un gorro colorao,
y trafica con las sales que del agua se ha sacao.

¡Glutamato, Glutamato!
mono sódico del lugar,
con la sal hasta en los ojos
y una piedra por collaaaaAAAAAAAAARRRRRR!!!!!!.

Una tarde apareció un doctor bien despistao,
con un bote, una probeta y un bigote despeinao.
Quiso hacerle experimentos, su cuaderno preparao,
pero el mono dio el cambiazo y se quedó tó atolondrao.

¡Glutamato, Glutamato!
mono sódico del lugar,
si lo ves por la montaña,
no le quieras de agobiar!!!

Glutamato...
se ha escapao...
Glutamato...
¡qué mono más salao!`,
      },
      {
        title: 'Entrevista con mi diálogo',
        lyrics: `Llorando e rabia sobre un charco de alienamiento y frustración,
ondas que ocultan el reflejo de esta rabia que se expresa sin control.
Cruzando el velo, traspasando las fronteras, desgarrándome en mil trozos mi cerebro se despieza!

Déjame en paz, te digo déjame en paz!
Dígome a mí misma, déjame en paz!
DÉJAME EN PAZ, TE DIGO DÉJAME EN PAZ!
DÍGOME A MÍ MISMA, DÉJAME EN PAZ!

Desvaríos ineludibles en lo más profundo de la psique,
Buscando en lo ma hondo las promesas que me hiciste.
Pues me voy con mis demonios, a las sombras que persisten, a vivir con el dolor, y que no me identifiquen!

DÉJAME EN PAZ, TE DIGO DÉJAME EN PAZ!
DÍGOME A MÍ MISMA, DÉJAME EN PAZ!
DÉJAME EN PAZ, TE DIGO DÉJAME EN PAZ!
DÍGOME A MÍ MISMA, DÉJAME EN PAZ!`,
      },
      {
        title: 'Man dicho que...',
        lyrics: `Me ha dicho tu vieja,
que ya no sales de casa,
que la sombra te lleva,
que tu pena no cesa.

Dice Jose Antonia la del bar,
que no sabe quién le ha dicho
que de noche nunca duermes,
y por el día te dedicas a soñar

Me ha dicho el hijo de la Merce,
el más pequeño de los tres,
que si te pilla por la calle
te viste el santo del revés!

Que tu vida les importa ya lo ves,
Aunque sea por el chisme chirguetero y que la gente pase el tiempo si no hay más ná que hacer...

Con las vueltas que hemos dao,
un día en el fresco te vi sentao,
saqué mi silla pa no estar plantao y,
mientras criticábamos a alguien,
recordé de golpe esta canción, que jamás te había cantao.

Y corre, corre la voz,
que nadie sabe quién la empezó,
y pasa de boca en boca,
y cada cual le pone su razón.

Y corre, corre la voz,
que nadie sabe quién la empezó,
y si mañana no hay nada nuevo,
ya inventaremos algo mejor.`,
      },
      {
        title: 'No te rayes',
        lyrics: `Transhumanizao desde los 15 año,
Manu el emo se presenta como el cyborg más audaz,
camina cabizbajo y con desgana,
medio encorvao, mejorao con su tristeza artificial.

Se ha comprao unas válvulas pequeñas que se ha puesto el jambo en to la frente,
Lo usa pa que el fleco tape sólo media cara, cuidando la estética cueste lo que cueste

No te rayes, no te rayes...
Manu el emo sabe bien quejarse pero no es performativo.
No te rayes, no te rayes...
Realmente sufre y se estremece, taciturno y pensativo...

Ya con casi 2 milenios, sigue triste y es normal...
Lleva tanto tiempo queriendo lamentar mejor,
que ha perdío el norte y ya no tiene ideal.

No te rayes, no te rayes...
Manu el emo sabe bien quejarse pero no es performativo.
No te rayes, no te rayes...
No te rayes, Manu, no te rayes...
No te rayes, Manu, no te rayes...
Aunque pa decir gilipolleces tal vez sí que es mejor que calles.`,
      },
      {
        title: 'Compases y contratiempos',
        lyrics: `El alma, que se encuentra a contratiempo
Bailando alegre al son del input recibío,
Advierte de repente que le falta el aliento,
El agobio le estremece y te maldice mal herío

Quisiera dar el paso que le lanza al estribillo
Su verso en bucle, tras un puente, solo un quejío.
Otro verso en bucle. Y ooootro verso en bucle.
Otro verso en bucle. Y ooootro verso en bucle.

Te maldicen, dios del tiempo.

Con los huesos de tus muertos.
Una escalera me fabricaré.
Y encima de tu puta madre
me cagaré

A tenor de los recientes acontecimientos
Rogamos sus mercedes tengan a buen ver
Los desvaríos y malas tendencias decididas
en el corazón más puro de la insolencia y las peores ideas que se puedan tener.

Con los huesos de tus muertos.
Una escalera me fabricaré.
Y encima de tu puta madre
me cagaré

Guitarraso al viento, el eco le devuelve una vez más el mismo verso. No hay razón, no tiene sentío ninguno gritarle a un mundo, si es perverso.

Y aun así se escapa, baila del derecho y del reverso mientras se suceden los compases y de un salto sale a tiempo. El mundo bajo sus pies clipea y él se precipita hacia el vacío, y se ríe ya, pero de puro vicio.

Con los huesos de tus muertos.
Una escalera me fabricaré.
Y encima de tu puta madre
me cagaré

Con los huesos de tus mueeeertos.
Una escalera me fabricaré.
Y encima de tu puta madre
me cagaré

me cagaré!`,
      },
      {
        title: 'Anathema Gitanae',
      },
      {
        title: 'Cuando bajes del cortijo',
        lyrics: `DEVUÉLVEME LA MUERTE!
DEVUÉLVEME LA MUERTE!

Ahora ya no tengo duende y duele, y duele y duele porque ya no estoy suscrito y la morralla cibernética me se mezcla con anuncios y pop-ups.

Recuerdos en la nube suben cuando pienso en los olivos y el jilguero que no para de cantar, actualiza los estados con su ritmo peculiar. Estados y recuerdos que he perdido por no poder pagar!

DEVUÉLVEME MI DUENDE!
DEVUÉLVEME MI DUENDE!
OLE!
DEVUÉLVEME LA MUERTE!
DEVUÉLVEME LA MUERTE!

OOOOOOOOOLE!!!`,
      },
    ],
  },
]

/** The single featured release (promoted on the home page), if any. */
export function getFeaturedRelease(): Release | undefined {
  return RELEASES.find((r) => r.featured)
}

/** Look up a release by its slug. */
export function getReleaseBySlug(slug: string): Release | undefined {
  return RELEASES.find((r) => r.slug === slug)
}

/** Whether a release is still to come (not on Spotify yet). */
export function isUpcoming(release: Release): boolean {
  return release.spotifyAlbumId === null
}

/** Oldest-first comparator; a release with no date yet counts as the newest. */
function byDateAsc(a: Release, b: Release): number {
  return (a.date ?? '9999').localeCompare(b.date ?? '9999')
}

/** A copy of RELEASES sorted newest-first (does not mutate RELEASES). */
export function releasesByDateDesc(): Release[] {
  return [...RELEASES].sort((a, b) => byDateAsc(b, a))
}

/**
 * Chronological "track number" for a slug: the oldest release is 01, counting
 * up by date. Stable regardless of display order, so the home, the stage grid
 * and the detail page all show the same number for a given release.
 */
export function trackNumber(slug: string): number {
  const chrono = [...RELEASES].sort(byDateAsc)
  return chrono.findIndex((r) => r.slug === slug) + 1
}

/** Public Spotify album page URL for an id. */
export function spotifyAlbumUrl(id: string): string {
  return `https://open.spotify.com/album/${id}`
}

/** Embeddable Spotify album player URL for an id. */
export function spotifyAlbumEmbedUrl(id: string): string {
  return `https://open.spotify.com/embed/album/${id}`
}

const MONTHS = {
  ca: 'gener febrer març abril maig juny juliol agost setembre octubre novembre desembre',
  gl: 'xaneiro febreiro marzo abril maio xuño xullo agosto setembro outubro novembro decembro',
  eu: 'urtarrila otsaila martxoa apirila maiatza ekaina uztaila abuztua iraila urria azaroa abendua',
}

/** Basque endings go by how the number is said: 1, 5, 10 and 15 (and the same
    past 20, 40, 60 and 80) end in a consonant. */
const endsInConsonant = (n: number) => [1, 5, 10, 15].includes(n % 20)

/**
 * Format an ISO date for display in the given locale. Catalan, Galician and
 * Basque are written here: Chrome ships without the last two and would silently
 * use the visitor's own language instead.
 */
export function formatReleaseDate(iso: string, locale: LocaleCode): string {
  if (locale === 'ca' || locale === 'gl' || locale === 'eu') {
    const [year, m, day] = iso.split('-').map(Number)
    const month = MONTHS[locale].split(' ')[m - 1]
    if (locale === 'gl') return `${day} de ${month} de ${year}`
    if (locale === 'ca') {
      const of = /^[ao]/.test(month) ? 'd’' : 'de '
      return `${day} ${of}${month} de ${year}`
    }
    const ko = endsInConsonant(year % 100) ? 'eko' : 'ko'
    // 11 (hamaika) and 31 already end in "a".
    return `${year}${ko} ${month}ren ${day}${day % 20 === 11 ? '' : 'a'}`
  }
  return new Intl.DateTimeFormat(LOCALES[locale].htmlLang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`))
}

/** Number of songs in a release: a track list if present, else 1 (a single). */
export function trackCount(release: Release): number {
  return release.tracks?.length ?? 1
}

/** schema.org `MusicAlbum` for a release, linked to the artist entity. */
export function releaseJsonLd(release: Release): Record<string, unknown> {
  const artist = {
    '@type': 'MusicGroup',
    '@id': `${SITE_URL}/#artist`,
    name: ARTIST_NAME,
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicAlbum',
    name: release.title,
    ...(release.date ? { datePublished: release.date } : {}),
    byArtist: artist,
    ...(release.spotifyAlbumId
      ? { url: spotifyAlbumUrl(release.spotifyAlbumId) }
      : {}),
    ...(release.tracks
      ? {
          numTracks: release.tracks.length,
          track: release.tracks.map((t, i) => ({
            '@type': 'MusicRecording',
            position: i + 1,
            name: t.title,
            byArtist: artist,
          })),
        }
      : {}),
  }
}
