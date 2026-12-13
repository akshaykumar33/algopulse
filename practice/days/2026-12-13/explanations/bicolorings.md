# Bicolorings (Codeforces 1051D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1051D](https://codeforces.com/problemset/problem/1051/D)
- **Difficulty / Rating:** 1700
- **Tags:** bitmasks, dp
- **Solution File:** `bicolorings.js`

## 2. Core Intuition & Algorithm
Column DP over the 4 column colorings (`WW`, `WB`, `BW`, `BB`) tracking component count $c \le k$. Transition adds `0`, `1`, or `2` new components depending on matching adjacent colors across columns, modulo `998244353`.

## 3. Complexity
- **Time:** $O(n k)$
- **Space:** $O(k)$ (`Int32Array`)

## 4. Edge Cases & Numeric Safety
- $n = 1$, $k = 1$, $k = 2n$.
