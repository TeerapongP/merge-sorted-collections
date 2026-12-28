/**
 * Merges three sorted collections into one ascending array.
 * Time O(n), where n is the total number of items. The inputs are not changed.
 *
 * @param collection_1 sorted from max to min
 * @param collection_2 sorted from min to max
 * @param collection_3 sorted from min to max
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const result: number[] = [];
  let i = collection_1.length - 1; // read backwards, so it is ascending too
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection_2.length || k < collection_3.length) {
    // A finished collection counts as Infinity, so it is never the smallest.
    const a = collection_1[i] ?? Infinity;
    const b = collection_2[j] ?? Infinity;
    const c = collection_3[k] ?? Infinity;

    if (a <= b && a <= c) {
      result.push(a);
      i--;
    } else if (b <= c) {
      result.push(b);
      j++;
    } else {
      result.push(c);
      k++;
    }
  }

  return result;
}
