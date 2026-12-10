# Practice (Codeforces 234G)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [234G](https://codeforces.com/problemset/problem/234/G)
- **Difficulty / Rating:** 1600
- **Tags:** constructive algorithms, divide and conquer, implementation
- **Solution File:** `practice.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Information-Theoretic Lower Bound:** Each practice assigns every player to team 1 or team 2, giving each player an $m$-bit binary signature across $m$ practices. Every pair of players must differ in at least one bit, so all $n$ signatures must be distinct, forcing $2^m \ge n \implies m \ge \lceil \log_2 n \rceil$.
2. **Divide and Conquer Construction:** Maintain active intervals of players not yet mutually separated, initially `[[1, n]]`. In each round, split every interval $[l, r]$ ($l < r$) at $mid = \lfloor(l + r)/2\rfloor$, placing $[l, mid]$ in team 1 and $[mid + 1, r]$ in team 2, and recurse on $[l, mid]$ and $[mid + 1, r]$.
3. **Exact Optimality:** Maximum interval size halves ($\lceil s/2 \rceil$) each round, terminating in exactly $\lceil \log_2 n \rceil$ rounds with both teams non-empty in every round.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n \log n)$ | $\lceil \log_2 n \rceil$ rounds, outputting at most $n$ players per round. |
| **Space Complexity** | $O(n \log n)$ | Stores the round descriptions for output. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 2$:** Produces $m = 1$ round with team 1 = `[1]`.
- **Powers of two vs. non-powers of two:** Half-splitting guarantees $1 \le f_i < n$ in every round for all $n \ge 2$.
