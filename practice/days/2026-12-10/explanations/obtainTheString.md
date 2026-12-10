# Obtain The String (Codeforces 1295C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1295C](https://codeforces.com/problemset/problem/1295/C)
- **Difficulty / Rating:** 1600
- **Tags:** dp, greedy, strings
- **Solution File:** `obtainTheString.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Greedy Subsequence Matching:** In each operation, we want to consume as long a prefix of the remaining target $t$ as possible using a subsequence of $s$. Greedily matching each next character $c$ of $t$ to its **earliest** occurrence in $s$ at or after the current pointer `pos` leaves the maximal suffix of $s$ available for future characters.
2. **Next-Occurrence Automaton (`nxt`):** Precompute `nxt[i][c]` = smallest index $j \ge i$ with $s[j] = c$ (or $-1$ if none) in $O(26|s|)$ via a backward pass.
3. **Wrap-around Counting:** Starting with `ans = 1, pos = 0`, for each character $c$ in $t$: if `nxt[0][c] === -1`, return `-1`. If `nxt[pos][c] === -1`, we must start a new pass (`ans++`, `pos = nxt[0][c] + 1`); otherwise `pos = nxt[pos][c] + 1`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(26|s| + |t|)$ per test | Flat `Int32Array` DP table over 26 lowercase letters. |
| **Space Complexity** | $O(26|s|)$ | Linear in $|s|$ with constant alphabet factor $26$. |

---

## 4. Edge Cases & Boundary Conditions
- **Missing character:** Any character in $t$ absent from $s$ immediately yields `-1`.
- **`pos === |s|`:** Handled cleanly because row `m` of `nxt` is filled with `-1`, triggering a wrap to `nxt[0][c]`.
