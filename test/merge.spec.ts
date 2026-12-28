import { merge } from '../src/merge';

describe('merge', () => {
  it.each([
    ['three collections', [9, 5, 1], [0, 2, 6], [0, 3, 7, 10], [0, 0, 1, 2, 3, 5, 6, 7, 9, 10]],
    ['all empty', [], [], [], []],
    ['only collection_1', [3, 2, 1], [], [], [1, 2, 3]],
    ['only collection_2', [], [1, 2, 3], [], [1, 2, 3]],
    ['only collection_3', [], [], [1, 2, 3], [1, 2, 3]],
    ['duplicates', [2, 2, 1], [1, 2], [2], [1, 1, 2, 2, 2, 2]],
    ['negative numbers', [4, -1, -5], [-3, 0], [-2, 8], [-5, -3, -2, -1, 0, 4, 8]],
    ['ranges that do not overlap', [9, 8], [0, 1], [4, 5], [0, 1, 4, 5, 8, 9]],
  ])('merges %s', (_name, first, second, third, expected) => {
    expect(merge(first, second, third)).toEqual(expected);
  });

  it('does not change the inputs', () => {
    const first = [3, 1];
    const second = [0, 2];
    const third = [4];
    merge(first, second, third);
    expect([first, second, third]).toEqual([[3, 1], [0, 2], [4]]);
  });

  it('merges 300,000 items in ascending order', () => {
    const ascending = Array.from({ length: 100_000 }, (_, n) => n);
    const descending = Array.from({ length: 100_000 }, (_, n) => 99_999 - n);
    const result = merge(descending, ascending, ascending);
    expect(result).toHaveLength(300_000);
    expect(result.every((value, n) => value === Math.floor(n / 3))).toBe(true);
  });
});
