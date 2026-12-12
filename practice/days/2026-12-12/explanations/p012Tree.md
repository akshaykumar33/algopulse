# [1950F — 0, 1, 2, Tree!](https://codeforces.com/problemset/problem/1950/F)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, constructive algorithms, greedy, math, trees

## 1. Intuition & Core Invariant
In any rooted tree with $V = a + b + c$ vertices and $E = 2a + b$ edges, we must have $E = V - 1 \iff c = a + 1$.
When $c = a + 1$, a valid tree always exists. To minimize height, we greedily maximize the branching factor as close to the root as possible: place all $a$ degree-2 vertices first across levels, then all $b$ degree-1 vertices, and finally the $c$ leaves.
At the start of any level with `cur` open slots, the invariant `remC = remA + cur` always holds, guaranteeing we never run out of leaves.

## 2. Algorithm Walkthrough
1. If $c \ne a + 1$, output `-1`.
2. Initialize `cur = 1`, `h = 0`.
3. While $a > 0$ or $b > 0$:
   - Use $u_a = \min(a, \text{cur})$ two-child nodes, and $u_b = \min(b, \text{cur} - u_a)$ one-child nodes (remaining slots become leaves).
   - Decrement $a, b$, set $\text{cur} = 2 u_a + u_b$, and increment $h$.
4. Output $h$.

## 3. Complexity
- **Time Complexity:** $O(a + b)$ per testcase (at most the tree height); $O(\sum (a + b + c))$ total.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See `solutions/p012Tree.js`.
