# League of Leesins (Codeforces 1255C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1255C](https://codeforces.com/problemset/problem/1255/C)
- **Difficulty / Rating:** 1600
- **Tags:** constructive algorithms, implementation
- **Solution File:** `leagueOfLeesins.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Endpoint Frequencies ($n \ge 5$):** Across all $n - 2$ consecutive triples $(p_i, p_{i+1}, p_{i+2})$:
   - $p_1$ and $p_n$ appear in **1** triple each.
   - $p_2$ and $p_{n-1}$ appear in **2** triples each.
   - Every interior element $p_3, \dots, p_{n-2}$ appears in **3** triples.
2. **Anchoring the Start:** Pick either element with frequency $1$ as $p_1$. Its unique triple contains $p_1$ (freq $1$), $p_2$ (freq $2$), and $p_3$ (freq $3$), uniquely determining the first three elements up to permutation reversal.
3. **Chain Reconstruction:** Once $p_0, \dots, p_{i-1}$ and the first $i - 2$ triples are placed, element $p_{i-2}$ belongs to at most $3$ triples, all of which except $(p_{i-2}, p_{i-1}, p_i)$ have already been marked used. Taking the unique unused triple in `adj[p[i-2]]` and selecting its single unvisited element gives $p_i$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ | Each element appears in $\le 3$ triples, so locating the next unused triple is $O(1)$. |
| **Space Complexity** | $O(n)$ | Storing $n - 2$ triples and incidence lists of total size $3(n - 2)$. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 5$ (minimum):** Guaranteed $p_3$ has frequency $3$, so `(freq 1, freq 2, freq 3)` still holds strictly.
- **Reversal symmetry:** Both $p$ and its reverse are consistent with the same multiset of triples; either is valid.
