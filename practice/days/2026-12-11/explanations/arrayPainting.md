# Array Painting (Codeforces 1849D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1849D](https://codeforces.com/problemset/problem/1849/D)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, greedy, two pointers
- **Solution File:** `arrayPainting.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Maximal Non-Zero Blocks Need 1 Coin Each:** Any maximal contiguous block $[l, r]$ with $a_i > 0$ is bounded by zeros (or array edges). Since zeros can never propagate paint via Operation 2, every maximal non-zero block must receive at least 1 coin directly.
2. **Reach of a Block:**
   - If $[l, r]$ contains at least one `2`, painting that `2` red allows propagation in both directions across the entire block and 1 step past both endpoints ($l - 1$ and $r + 1$).
   - If $[l, r]$ contains only `1`s, paying 1 coin at an endpoint propagates across the block and paints **at most one** adjacent zero (either $l - 1$ or $r + 1$).
3. **Left-to-Right Greedy Matching:** Scanning left to right, each `1`-only block greedily paints $l - 1$ if it is still unpainted, and otherwise paints $r + 1$. Any zero still unpainted after all blocks are processed costs 1 coin.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ | Single linear pass identifying blocks plus one pass counting remaining unpainted zeros. |
| **Space Complexity** | $O(n)$ | `Int32Array` for $a$ and `Uint8Array` for painted status. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Handled cleanly (`[0]` costs 1, `[1]` or `[2]` costs 1).
- **All zeros:** Every element costs 1 coin, giving $n$.
- **Adjacent `1`-block after `2`-block (e.g., `2 0 1 1 0 2`):** The `1`-block sees $l - 1$ already red and extends right instead.
