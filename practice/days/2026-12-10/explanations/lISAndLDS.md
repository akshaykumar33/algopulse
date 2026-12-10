# LIS and LDS (CodeChef CC-LISLDS7)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-LISLDS7](https://www.codechef.com/problems/LISLDS7)
- **Difficulty / Rating:** 1822
- **Tags:** codechef, greedy, constructive, lis-lds
- **Solution File:** `lISAndLDS.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Strictness & Intersection Bound:** Both LIS and LDS are **strictly** monotone, so each value $X$ appears at most once in an LIS $I$ and at most once in an LDS $D$. Moreover, $I$ and $D$ can share at most **one** index in the array.
2. **Upper Bound:** Let $c_2 = \#\{X : F_X \ge 2\}$ and $c_1 = \#\{X : F_X = 1\}$. Values with $F_X \ge 2$ can appear in both $I$ and $D$, contributing up to $2$ to $|I| + |D|$. Values with $F_X = 1$ contribute at most $1$ to $|I| + |D|$, except at most one shared pivot element contributing $2$. Hence:
   $$|I| + |D| \le 2 c_2 + c_1 + 1 \implies \min(|I|, |D|) \le c_2 + \left\lfloor \frac{c_1 + 1}{2} \right\rfloor$$
3. **Achievability:** If $c_1 = 0$, placing $[1 \dots N, N \dots 1]$ achieves $c_2$. If $c_1 \ge 1$, pick any $x^* \in S_1$ as the shared middle pivot; every element $< x^*$ placed before $x^*$ extends LIS and placed after $x^*$ extends LDS (vice versa for $> x^*$), while one copy of each $z \in S_2$ goes on each side of $x^*$. Splitting $S_1 \setminus \{x^*\}$ evenly achieves the exact upper bound.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ per test case ($O(\sum N)$ total) | Single pass counting $F_i = 1$ vs $F_i \ge 2$. |
| **Space Complexity** | $O(1)$ auxiliary | Only two integer counters. |

---

## 4. Edge Cases & Boundary Conditions
- **$N = 1, F_1 = 1$:** $c_1 = 1, c_2 = 0 \implies 1$.
- **All $F_i \ge 2$ ($c_1 = 0$):** Answer is $N$.
- **All $F_i = 1$ ($c_2 = 0$):** Answer is $\lceil N / 2 \rceil$.
