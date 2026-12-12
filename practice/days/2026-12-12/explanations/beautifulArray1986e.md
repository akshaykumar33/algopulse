# [1986E — Beautiful Array](https://codeforces.com/problemset/problem/1986/E)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** greedy, math, number theory, sortings

## 1. Intuition & Core Invariant
Adding $k$ preserves $a_i \bmod k$, so paired elements $(b_i, b_{n+1-i})$ must share the same remainder modulo $k$.
Group elements by $a_i \bmod k$ and sort each group:
- If $n$ is even, every group must have even size; if $n$ is odd, at most one group can have odd size (providing the middle element).
- Within an even-sized sorted group, pairing adjacent elements $(v_{2j}, v_{2j+1})$ minimizes $\sum (v_{2j+1} - v_{2j}) / k$.
- Within the unique odd-sized sorted group, we try dropping each even index $j$ as the middle element using prefix/suffix pair sums in $O(m)$.

## 2. Algorithm Walkthrough
1. Bucket elements by `v % k` in a `Map`.
2. Check odd-sized group counts (`> 1`, or `> 0` when $n$ is even $\implies -1$).
3. Sort each group ascending; sum adjacent differences `/ k` for even groups, and take the minimum over even-index removals via prefix/suffix pair sums for the odd group.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$ per testcase; $O(\sum n \log n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/beautifulArray1986e.js`.
