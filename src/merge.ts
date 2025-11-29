export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const all = [...collection_1, ...collection_2, ...collection_3];

  for (let i = 1; i < all.length; i++) {
    const key = all[i];
    let j = i - 1;

    while (j >= 0 && all[j] > key) {
      all[j + 1] = all[j];
      j--;
    }
    all[j + 1] = key;
  }

  return all;
}
