const INTEGER_MIN = -128;
const INTEGER_MAX = 127;

export function integerCacheHit(value: number) {
  return Number.isInteger(value) && value >= INTEGER_MIN && value <= INTEGER_MAX;
}

export type CompareVerdict = {
  equalValue: boolean;
  sameReference: boolean;
};

export function compareAutoboxed(left: number, right: number): CompareVerdict {
  return {
    equalValue: left === right,
    sameReference: left === right && integerCacheHit(left),
  };
}
