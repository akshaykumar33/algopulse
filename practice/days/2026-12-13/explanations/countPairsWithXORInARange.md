# Count Pairs With XOR in a Range (LeetCode LC-1803)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1803](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, trie, bit-manipulation
- **Solution File:** `countPairsWithXORInARange.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Prefix Inclusion-Exclusion:** The number of pairs with $\text{low} \le (a \oplus b) \le \text{high}$ is $\text{countLess}(\text{high} + 1) - \text{countLess}(\text{low})$.
2. **Bitwise Trie Query (`(x ^ y) < limit`):** Process elements one by one, querying previously inserted numbers in a 16-bit binary trie (`bits 15..0`, covering values up to $2 \cdot 10^4 + 1$). At bit $b$:
   - If bit $b$ of `limit` is `1`, taking the branch matching `xb` yields XOR bit `0 < 1`, so add the entire subtree count of `xb`, then descend into `xb ^ 1`.
   - If bit $b$ of `limit` is `0`, must descend into `xb` to keep XOR bit `0`.
3. **Flat Typed Arrays:** Storing trie children and counts in `Int32Array` (`ch0`, `ch1`, `cnt`) eliminates object allocation overhead.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N \log V)$ | Each element performs two 16-step queries and one 16-step insertion ($V \le 2 \cdot 10^4$). |
| **Space Complexity** | $O(N \log V)$ | At most $16N$ trie nodes stored in three `Int32Array`s. |
| **Recursion Depth** | $O(1)$ | Fully iterative bit loop. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** No pairs; returns `0`.
- **Duplicate values with `low = 0` or `high = 20000`:** Duplicate values have XOR `0`; handled accurately when `low <= 0` or `high + 1` reaches up to `20001` (bit 14..0, `b = 15` covers up to $65535$).
- **Max pairs ($2 \cdot 10^8$):** Fits safely in JS integers.
