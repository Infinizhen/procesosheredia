type Kind = 'bright' | 'faint' | 'aerial'

const at = (kind: Kind, spots: [x: number, y: number][]) =>
  spots.map(([x, y]) => ({ kind, x, y }))

/**
 * What twinkles in the wallpaper, in its own pixels (384 × 216): only stars it
 * already has, plus the light on top of the aerial. The E2E checks them against
 * the drawing, so redrawing it may mean picking these again.
 */
export const SKY = [
  ...at('bright', [
    [188, 11],
    [327, 18],
    [128, 20],
    [173, 20],
    [359, 23],
    [287, 25],
    [260, 29],
    [207, 34],
    [290, 34],
    [94, 52],
    [202, 78],
    [236, 83],
    [369, 84],
    [337, 87],
    [332, 107],
  ]),
  ...at('faint', [
    [144, 5],
    [179, 33],
    [239, 36],
    [167, 54],
    [247, 57],
    [104, 58],
    [149, 66],
    [224, 71],
    [191, 92],
    [305, 94],
  ]),
  ...at('aerial', [[232, 108]]),
]
