# A puzzle game (CodeChef CC-H1)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-H1](https://www.codechef.com/problems/H1)
- **Difficulty / Rating:** 1848
- **Tags:** codechef
- **Solution File:** `aPuzzleGame.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Minimum prime-sum adjacent swaps on a `3 x 3` grid to sort `[1..9]` into row-major order.

### Key Observations
1. Total states are only $9! = 362880$.
2. Precompute all shortest paths once via BFS backward from the sorted identity state (`rank 0`) using Lehmer factoradic indexing over the 12 grid adjacency edges whose sums are in `{2, 3, 5, 7, 11, 13, 17}`.
3. Answer every test case in $O(1)$ table lookup `dist[rank(arr)]`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Precompute 9! BFS distance table from identity state"]
    B --> C["Restrict transitions to prime-sum grid neighbors"]
    C --> D["Answer queries via O(1) Lehmer rank lookup"]
```

---

## 3. Complexity
- **Time Complexity:** $O(9! \cdot 12)$ precomputation + $O(1)$ per query
- **Space Complexity:** $O(9!)$ bytes

---

## 4. Edge Cases & Boundary Conditions
- Unreachable states return `-1` directly from `dist` initialization
- Already-sorted board returns `0`

---

## 5. Reference Implementation
- Practice solution: [solutions/aPuzzleGame.js](../solutions/aPuzzleGame.js)
- Standalone mirror: [`solutions/aPuzzleGame.js`](../../../../solutions/aPuzzleGame.js)
