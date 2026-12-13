# Climbing the Tree (Codeforces 1810D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1810D](https://codeforces.com/problemset/problem/1810/D)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, math
- **Solution File:** `climbingTheTree.js`

## 2. Core Intuition & Algorithm
A snail $(a,b)$ taking $n$ days constrains tree height $h$ to $[1, a]$ for $n=1$ and $[(n-1)(a-b)+b+1, (n-1)(a-b)+a]$ for $n \ge 2$. Adopt type-1 intervals iff intersection with $[lo, hi]$ is non-empty. For type-2 queries, the answer is unique iff `days(lo) === days(hi)` and $hi$ is finite.

## 3. Complexity
- **Time:** $O(q)$ per test case, $O(\sum q)$ total
- **Space:** $O(1)$ auxiliary

## 4. Edge Cases & Numeric Safety
- Heights up to $10^{18}$ require `BigInt`; query before any adopted interval always returns `-1`.
