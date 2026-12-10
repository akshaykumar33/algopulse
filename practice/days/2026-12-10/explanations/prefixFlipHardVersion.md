# [1381A2 — Prefix Flip (Hard Version)](https://codeforces.com/problemset/problem/1381/A2)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, data structures, implementation, strings, two pointers

## 1. Intuition & Core Invariant
Solving from right to left ($i = n - 1$ down to $0$), we fix `b[i]` using at most 2 operations per position while leaving `a[i+1..n-1]` untouched. Maintaining a two-pointer window `[l, r]` with boolean `rev` and parity `inv` tracks the active prefix `a[0..i]` in $O(1)$ per step without ever reversing or mutating strings in $O(n)$.

## 2. Algorithm Walkthrough
1. Initialize `l = 0`, `r = n - 1`, `rev = false`, `inv = 0`.
2. For $i = n - 1$ down to $0$:
   - Read current bit at position $i$ (`l` if `rev`, else `r`, XOR `inv`).
   - If it already equals `b[i]`, simply shrink the window (`l++` if `rev`, else `r--`).
   - Otherwise, check current bit at position `0` (`r` if `rev`, else `l`, XOR `inv`). If it equals `b[i]`, emit operation `1` so position `0` becomes `b[i] ^ 1`.
   - Emit operation `i + 1` (flipping and reversing `[0..i]`), toggle `rev = !rev` and `inv ^= 1`, and shrink the window (`l++` if `rev`, else `r--`).
3. Output `ops.length` followed by the operations.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ overall.
- **Space Complexity:** $O(n)$.
- **Edge Cases:** $a = b$ (`0` operations, no trailing space); $n = 1$; guarantees $\le 2n$ operations.

## 4. Reference Solution
See `solutions/prefixFlipHardVersion.js`.
