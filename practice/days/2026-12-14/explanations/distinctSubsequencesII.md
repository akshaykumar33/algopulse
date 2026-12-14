# Distinct Subsequences II (LeetCode LC-940)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-940](https://leetcode.com/problems/distinct-subsequences-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `distinctSubsequencesII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Maintain `dp` = total distinct subsequences (including the empty subsequence, initialized to `1`) and `last[c]` = the `dp` value right before the previous occurrence of character `c`.
- When processing character `c`, appending `c` to all `dp` existing subsequences doubles the count to `2 * dp`, except the `last[c]` subsequences that were already formed when `c` last appeared are duplicated.
- Update `dp = (2 * dp - last[c]) mod (10^9 + 7)` and `last[c] = prevDp`, then subtract `1` at the end to exclude the empty subsequence.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Single pass over `s` ($n \le 2000$). |
| **Space Complexity** | $O(1)$ | Fixed 26-element `Int32Array`. |
| **Numeric Range** | $< 2 \cdot 10^9$ | `dp * 2` fits in standard integers before modulo `1000000007`. |

---

## 4. Edge Cases
- **All identical characters (`"aaa"`):** `dp` grows by `+1` each step (`1 -> 2 -> 3 -> 4`), returning `3`.
- **Modular subtraction:** Adding `MOD` when `dp < 0` prevents negative modulo results.
