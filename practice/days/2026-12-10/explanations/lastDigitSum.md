# Last Digit Sum (CodeChef CC-LASTDIG)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-LASTDIG](https://www.codechef.com/problems/LASTDIG)
- **Difficulty / Rating:** 1910
- **Tags:** codechef, math, number-theory
- **Solution File:** `lastDigitSum.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Prefix Sum Reduction:** $\sum_{N=A}^B D(N) = F(B) - F(A-1)$ where $F(X) = \sum_{N=0}^X D(N)$.
2. **Complete Residue System per Block of 10:** Write $N = 10k + d$ for $d \in \{0, \dots, 9\}$. Then $S(10k + d) = S(k) + w(d)$, where $w(d) = d$ for odd $d$ and $2d$ for even $d$.
   Reducing $w(d) \bmod 10$ across $d = 0 \dots 9$ produces `{0, 1, 4, 3, 8, 5, 2, 7, 6, 9}`, which is a permutation of `{0, 1, ..., 9}`. Adding any constant $S(k) \bmod 10$ preserves the set $\{0, \dots, 9\}$, so **every full decade $[10k, 10k+9]$ contributes exactly $0 + 1 + \dots + 9 = 45$**.
3. **Remainder Tail:** Only at most $9$ values from $10 \lfloor (X+1)/10 \rfloor$ to $X$ need direct evaluation.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(T \log_{10} B)$ | At most $18$ numbers evaluated directly per test case. |
| **Space Complexity** | $O(1)$ | Pure arithmetic. |

---

## 4. Edge Cases & Boundary Conditions
- **$A = 0$:** $F(-1) = 0$ and $D(0) = 0$, handled cleanly.
- **Large sum:** For $B = 4 \cdot 10^8$, $F(B) \le 1.8 \cdot 10^9$, safely within standard JS `Number`.
