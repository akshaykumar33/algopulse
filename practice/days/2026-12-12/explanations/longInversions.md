# [1955E — Long Inversions](https://codeforces.com/problemset/problem/1955/E)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, greedy, implementation, sortings

## 1. Intuition & Core Invariant
Flipping the same length-$k$ segment twice cancels out, and operations commute. For a fixed $k$, scanning left to right leaves only one valid choice at index $i$: if the current bit at $i$ is `0`, we must flip $[i, i + k - 1]$ (which is impossible if $i + k > n$); otherwise we must not flip starting at $i$.

## 2. Algorithm Walkthrough
1. Iterate $k$ downward from $n$ to $2$.
2. Simulate the greedy left-to-right pass in $O(n)$ using a parity difference array `diff` and running flip parity `cur`.
3. If an effective `0` occurs at $i$ with $i + k > n$, abort $k$; otherwise toggle `cur` and `diff[i + k]`.
4. Return the first valid $k$ (falling back to $1$, which is always valid).

## 3. Complexity
- **Time Complexity:** $O(n^2)$ per test case, $O(\sum n^2)$ total ($\sum n^2 \le 25 \cdot 10^6$).
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [longInversions.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/longInversions.js).
