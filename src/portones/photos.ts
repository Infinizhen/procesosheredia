import brazos from './antonio/brazos.jpg'
import camino from './antonio/camino.jpg'
import criticando from './antonio/criticando.jpg'
import jilguero from './antonio/jilguero.jpg'
import tere from './antonio/tere.jpg'
import venta from './antonio/venta.jpg'
import actuacion from './antonio/casting/actuacion.jpg'
import azada from './antonio/casting/azada.jpg'
import cola from './antonio/casting/cola.jpg'
import dorsal from './antonio/casting/dorsal.jpg'
import jurado from './antonio/casting/jurado.jpg'
import remate from './antonio/casting/remate.jpg'
import tractor from './antonio/casting/tractor.jpg'
import bautizo from './manu/bautizo.jpg'
import borrar from './manu/borrar.jpg'
import comunion from './manu/comunion.jpg'
import cumple from './manu/cumple.jpg'
import docu from './manu/docu.jpg'
import fiesta from './manu/fiesta.jpg'
import losDos from './manu/los-dos.jpg'
import paquita from './manu/paquita.jpg'
import playa from './manu/playa.jpg'
import plaza from './manu/plaza.jpg'
import valvulas from './manu/valvulas.jpg'
import yo from './manu/yo.jpg'
import criatura1 from './criatura/01.jpg'
import criatura2 from './criatura/02.jpg'
import criatura3 from './criatura/03.jpg'
import bando from './criatura/bando.jpg'
import bandoPrint from './criatura/bando-imprimir.png'
import doctor1 from './criatura/doctor-1.jpg'
import doctor2 from './criatura/doctor-2.jpg'
import era from './criatura/era.jpg'

/*
 * The files are aged on purpose — small, compressed, dithered, with the sizes of
 * around 2000 — so never recompress or enlarge them. Names and descriptions live
 * in copy.*.ts.
 */

/**
 * Manu's "Fotos", in his order: two thousand years of not wanting to be in the
 * picture.
 */
export const PHOTOS = [
  { id: 'bautizo', src: bautizo, width: 480, height: 322 },
  { id: 'comunion', src: comunion, width: 560, height: 418 },
  { id: 'yo', src: yo, width: 640, height: 478 },
  { id: 'valvulas', src: valvulas, width: 478, height: 640 },
  { id: 'docu', src: docu, width: 800, height: 564 },
  { id: 'playa', src: playa, width: 640, height: 357 },
  { id: 'fiesta', src: fiesta, width: 429, height: 640 },
  { id: 'borrar', src: borrar, width: 429, height: 640 },
  { id: 'paquita', src: paquita, width: 478, height: 640 },
  { id: 'losDos', src: losDos, width: 640, height: 478 },
  { id: 'cumple', src: cumple, width: 720, height: 483 },
  { id: 'plaza', src: plaza, width: 800, height: 537 },
] as const

/**
 * What Antonio found out about Glutamato, in the order of his diary. The notice
 * prints from `print`, a clean copy with no wall or nails that weighs more than
 * all the photos together: load it only then.
 */
export const CREATURE = [
  { id: 'criatura1', src: criatura1, width: 640, height: 478 },
  { id: 'criatura2', src: criatura2, width: 640, height: 429 },
  { id: 'criatura3', src: criatura3, width: 640, height: 480 },
  { id: 'bando', src: bando, width: 537, height: 800, print: bandoPrint },
  { id: 'doctor1', src: doctor1, width: 560, height: 560 },
  { id: 'doctor2', src: doctor2, width: 560, height: 560 },
  { id: 'era', src: era, width: 640, height: 480 },
] as const

/** Antonio's "Fotos": whatever was in front of him. */
export const ANTONIO = [
  { id: 'brazos', src: brazos, width: 800, height: 600 },
  { id: 'camino', src: camino, width: 800, height: 600 },
  { id: 'venta', src: venta, width: 800, height: 600 },
  { id: 'jilguero', src: jilguero, width: 640, height: 480 },
  { id: 'criticando', src: criticando, width: 800, height: 533 },
  { id: 'tere', src: tere, width: 480, height: 640 },
] as const

/**
 * Paquita's audition, straight from the camera and in its order. It stops at her
 * number on purpose: nobody knows how it went.
 */
export const CASTING = [
  { id: 'tractor', src: tractor, width: 800, height: 600 },
  { id: 'azada', src: azada, width: 800, height: 600 },
  { id: 'remate', src: remate, width: 800, height: 600 },
  { id: 'cola', src: cola, width: 800, height: 600 },
  { id: 'dorsal', src: dorsal, width: 600, height: 800 },
  { id: 'jurado', src: jurado, width: 800, height: 600 },
  { id: 'actuacion', src: actuacion, width: 800, height: 600 },
] as const

export type ManuPhotoId = (typeof PHOTOS)[number]['id']
export type CreaturePhotoId = (typeof CREATURE)[number]['id']
export type AntonioPhotoId = (typeof ANTONIO)[number]['id']
export type CastingPhotoId = (typeof CASTING)[number]['id']
export type PhotoId =
  | ManuPhotoId
  | CreaturePhotoId
  | AntonioPhotoId
  | CastingPhotoId

export const photoById = (id: PhotoId) =>
  [...PHOTOS, ...CREATURE, ...ANTONIO, ...CASTING].find((p) => p.id === id)!
