# Merge Sorted Collections

A TypeScript function that merges three sorted integer collections into one
ascending array, without using any sort function.

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

- `collection_1` is sorted from max to min
- `collection_2` and `collection_3` are sorted from min to max

## Set up

Requires Node.js 20 or later.

```bash
npm ci
```

## Run the code

```bash
npm start
```

## Run the tests

```bash
npm test
npm run test:cov
```

## How it works

`collection_1` is read from the end, so all three collections are read in ascending
order. Each step takes the smallest of the three current values. Every item is
visited once, so the time is O(n) and the result uses O(n) space.
