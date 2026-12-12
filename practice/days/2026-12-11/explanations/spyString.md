# Spy-string (Codeforces 1360F)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1360F](https://codeforces.com/problemset/problem/1360/F)
- **Difficulty / Rating:** 1700
- **Tags:** bitmasks, brute force, constructive algorithms, dp, hashing, strings
- **Solution File:** `spyString.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Anchor on the First String:** Any valid string $s$ must differ from $a_0$ in at most $1$ position.
2. **Bounded Candidate Space:** Therefore, $s$ is either $a_0$ itself, or $a_0$ with one index $j \in [0, m-1]$ replaced by one of `'a'..'z'`.
3. **Direct Verification:** There are at most $1 + 25m \le 251$ candidate strings, and verifying each against all $n$ strings takes $O(nm)$ time.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(26 \cdot n m^2)$ per testcase | With $n, m \le 10$, at most $26,000$ character comparisons per testcase. |
| **Space Complexity** | $O(nm)$ | Stores $n$ strings of length $m$. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$ or $m = 1$:** $a_0$ itself is immediately accepted.
- **No valid string:** Falls through all candidates and outputs `-1`.
