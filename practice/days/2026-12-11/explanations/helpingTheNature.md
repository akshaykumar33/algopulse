# [1700C — Helping the Nature](https://codeforces.com/problemset/problem/1700/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, data structures, greedy

## 1. Intuition & Core Invariant
Let $d_i = a_{i+1} - a_i$ for $1 \le i < n$.
- Decreasing prefix $1 \dots i$ ($i < n$) increases $d_i$ by 1 and decreases $a_1$ by 1.
- Decreasing suffix $(i+1) \dots n$ decreases $d_i$ by 1 and leaves $a_1$ unchanged.
- Incrementing all elements or decrementing all elements changes $a_1$ by $\pm 1$ without changing any $d_i$.

Each difference $d_i < 0$ forces at least $-d_i$ prefix-decrease operations at $i$ (also reducing $a_1$ by $-d_i$), and each $d_i > 0$ forces at least $d_i$ suffix-decrease operations at $i+1$. Once all elements are equal to the updated $a_1'$, $|a_1'|$ whole-array operations bring them to 0.

## 2. Algorithm Walkthrough
1. Iterate $i = 1 \dots n - 1$, adding $|a_i - a_{i-1}|$ to `ans`.
2. Whenever $a_i < a_{i-1}$, subtract $(a_{i-1} - a_i)$ from the tracked value of $a_0$.
3. Add $|a_0|$ to `ans` and output `ans`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ overall.
- **Space Complexity:** $O(1)$ extra space.

## 4. Reference Solution
See `solutions/helpingTheNature.js`.
