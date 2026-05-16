import _ from 'lodash';

export const DEFAULT_TILE_LIMIT = 7;

export const DEFAULT_TILES = {
    A: { count: 9, points: 1},
    B: { count: 9, points: 1},
    C: { count: 9, points: 1},
    D: { count: 9, points: 1},
    E: { count: 9, points: 1},
    F: { count: 9, points: 1},
    G: { count: 9, points: 1},
    H: { count: 9, points: 1},
    I: { count: 9, points: 1},
    J: { count: 9, points: 1},
    K: { count: 9, points: 1},
    L: { count: 9, points: 1},
    M: { count: 9, points: 1},
    N: { count: 9, points: 1},
    O: { count: 9, points: 1},
    P: { count: 9, points: 1},
    Q: { count: 9, points: 1},
    R: { count: 9, points: 1},
    S: { count: 9, points: 1},
    T: { count: 9, points: 1},
    U: { count: 9, points: 1},
    V: { count: 9, points: 1},
    W: { count: 9, points: 1},
    X: { count: 9, points: 1},
    Y: { count: 9, points: 1},
    Z: { count: 9, points: 1},
    _: { count: 2, points: 0}
}

export function shuffleTiles(tiles) {
  const array = Object.entries(tiles).flatMap(([letter, { count, points }]) =>
    Array.from({ length: count }, () => ({ letter, points }))
  );

  return _.shuffle(array);
}