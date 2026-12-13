# Check If String Is Transformable With Substring Sort Operations (LeetCode LC-1585)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1585](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, string, greedy
- **Solution File:** `checkIfStringIsTransformableWithSubstringSortOperations.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Bubble-Sort Equivalence:** Sorting any substring ascending is equivalent to arbitrarily swapping adjacent inverted pairs (`s[i] > s[j]` with `i < j`). Conversely, a smaller digit can *never* move to the right of a larger digit.
2. **Greedy Position Matching:** Record index queues `pos[0..9]` for every digit in `s` (traversed via a `head[0..9]` `Int32Array` pointer).
3. **Invariant Check:** Processing target characters `t[i] = d` left-to-right, let `idx` be the earliest unused position of `d` in `s`. It can be brought to the front iff no unused smaller digit `sd < d` lies to its left (`pos[sd][head[sd]] < idx`).

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(10 \cdot n) = O(n)$ | For each character of `t`, check at most 9 smaller digit queues. |
| **Space Complexity** | $O(n)$ | Stores all $n$ indices across 10 digit arrays. |
| **Recursion Depth** | $O(1)$ | Fully iterative. |

---

## 4. Edge Cases & Boundary Conditions
- **Different digit counts:** Caught immediately when `head[d] >= pos[d].length`.
- **Single character ($n = 1$):** Returns `s === t`.
- **No `.shift()` overhead:** Uses `head[d]++` index pointer for $O(1)$ queue pops up to $n = 10^5$.
