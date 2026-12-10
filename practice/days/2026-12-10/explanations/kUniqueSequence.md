# K-Unique Sequence (CodeChef CC-KUNIQUE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-KUNIQUE](https://www.codechef.com/problems/KUNIQUE)
- **Solution File:** `kUniqueSequence.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Partition $N$ elements into $M = N / K$ blocks of size $K$, each with $K$ distinct values, minimizing the resulting sequence lexicographically.
1. **Feasibility Condition:** Each value can appear at most once per block, so a valid partition exists iff $\max_v \text{freq}[v] \le M$.
2. **Block-by-Block Greedy:** To minimize lexicographically, at block $b$ (with $rem = M - b$ blocks remaining including the current one):
   - Any value $u$ with remaining frequency `cnt[u] === rem` **must** be included in block $b$ (otherwise its remaining count would exceed $rem - 1$).
   - Fill the remaining slots up to $K$ with the smallest distinct available values (`cnt[u] > 0` not yet used in block $b$).
   - Sort the $K$ values chosen for block $b$ in ascending order.
3. **Efficiency:** Coordinate-compress sorted unique values, track frequency buckets `byFreq[f]` for mandatory elements, and use a min-heap for the smallest available elements. Each value is popped/reinserted at most once per placement, bounding heap operations to $O(N)$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N \log N)$ per test case ($N \le 50000$).
- **Space Complexity:** $O(N)$ for frequency buckets, min-heap, and output buffer.

---

## 4. Edge Cases & Boundary Conditions
- $K = 1$: every element forms a size-$1$ block; simply outputs sorted array.
- $K = N$: single block; feasible iff all elements are distinct.
- Values up to $10^9$: coordinate compression avoids large value-indexed arrays; `Int32Array.sort()` sorts numerically.

---

## 5. Reference Implementation
`solutions/kUniqueSequence.js`
