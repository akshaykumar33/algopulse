# [1760G — SlavicG's Favorite Problem](https://codeforces.com/problemset/problem/1760/G)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, dfs and similar, graphs, hashing, trees

## 1. Intuition & Core Invariant
Traversing an edge twice cancels its XOR contribution, so any walk from $a$ to $u$ without entering $b$ yields XOR equal to the simple-path XOR $d_a(u)$.
Similarly, after teleporting to any vertex $v \ne b$, walking from $v$ to $b$ yields XOR $d_b(v)$. Thus we can win iff there exist $u$ (reachable from $a$ without passing through $b$) and $v \ne b$ such that $d_a(u) = d_b(v)$. (If $d_a(b) = 0$ without teleporting, every node $u$ on the $a \to b$ path satisfies $d_a(u) = d_b(u)$, which is automatically detected.)

## 2. Algorithm Walkthrough
1. Build an adjacency list using flat typed arrays (CSR) to avoid recursion or GC overhead.
2. Run an iterative DFS from $a$ blocking entry into $b$, recording all reachable `d_a(u)` values (including `0` at $a$) in a `Set`.
3. Run an iterative DFS from $b$; for every $v \ne b$, if `set.has(d_b(v))`, answer `YES`; otherwise `NO`.

## 3. Complexity
- **Time Complexity:** $O(n)$ average per testcase; $O(\sum n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/slavicGSFavoriteProblem.js`.
