# String Game (Codeforces 778A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [778A](https://codeforces.com/problemset/problem/778/A)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, greedy, strings
- **Solution File:** `stringGame778a.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Monotonicity:** Deleting more letters strictly shrinks the remaining string. If $p$ remains a subsequence after $k$ deletions, it also remains a subsequence after any $k' < k$ deletions.
2. **Deletion Timestamp Array:** Store `rem[idx] = step` ($1$-indexed step when position `idx` is removed). For a candidate prefix of $k$ deletions, position `i` survives iff `rem[i] > k`.
3. **Binary Search + Greedy Subsequence Check:** Binary search the largest $k \in [0, |t| - |p|]$ for which a single linear scan matches all characters of $p$ among surviving indices.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(|t| \log |t|)$ | Binary search over $[0, |t| - |p|]$ with an $O(|t|)$ greedy check per iteration. |
| **Space Complexity** | $O(|t|)$ | `Int32Array(|t|)` storing deletion times. |

---

## 4. Edge Cases & Boundary Conditions
- **$k = 0$:** Lower bound is `0`, valid since $p$ is guaranteed to be a subsequence of $t$.
- **Maximum $k = |t| - |p|$:** Upper bound tightened to `n - m`.
