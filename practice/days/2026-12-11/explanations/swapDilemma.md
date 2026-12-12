# [1983D — Swap Dilemma](https://codeforces.com/problemset/problem/1983/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, data structures, divide and conquer, greedy, math, sortings

## 1. Intuition & Core Invariant
Every valid move with $l < r$ and $p < q$ performs one transposition on $a$ and one transposition on $b$, preserving the parity of $\text{inv}(a) \oplus \text{inv}(b)$. Thus $a$ and $b$ must contain the exact same set of distinct elements and their relative permutation must be even (`n - cycles` is even). Conversely, if the relative permutation is even, sorting $a$ into $b$ takes an even number $K$ of adjacent swaps, each paired with swapping `(b[0], b[1])`, which restores $b$.

## 2. Algorithm Walkthrough
1. Record positions of `a[i]` in a reusable `pos` array (`1 <= a_i <= 2e5`).
2. Build `p[i] = pos[b[i]]`, checking all elements match; reset `pos[a[i]] = -1`.
3. Count disjoint cycles in permutation `p`; print `YES` iff `(n - cycles) % 2 === 0`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case.
- **Space Complexity:** $O(\max a_i)$ reusable buffer.

## 4. Reference Solution
See `solutions/swapDilemma.js`.
