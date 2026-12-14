# Riverside Curio (Codeforces 924C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [924C](https://codeforces.com/problemset/problem/924/C)
- **Difficulty / Rating:** 1700
- **Tags:** data structures, dp, greedy
- **Solution File:** `riversideCurio.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Let $t_i$ be the total number of marks on the channel after day $i$. On day $i$, $d_i + 1 + m_i = t_i$, so minimizing $\sum d_i$ is equivalent to minimizing $\sum t_i$.
- Since at most one new mark is created per day and marks persist, $t_i$ must satisfy $t_i \ge m_i + 1$, $t_i \le t_{i+1}$, and $t_{i+1} \le t_i + 1$. Any sequence meeting these bounds is realizable because water levels are arbitrary reals.
- Computing $t_i = \max(m_i + 1, t_{i+1} - 1)$ backwards from $n$ to $1$, then $t_i = \max(t_i, t_{i-1})$ forwards from $2$ to $n$, produces the pointwise minimum valid sequence $t$.

## 3. Complexity
- **Time Complexity:** $O(n)$
- **Space Complexity:** $O(n)$
