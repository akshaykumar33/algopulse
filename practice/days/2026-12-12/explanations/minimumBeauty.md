# [CC-MINBEAUTY — Minimum Beauty ](https://www.codechef.com/problems/MINBEAUTY)

**Platform:** CodeChef | **Rating / Difficulty:** 1902 | **Tags:** codechef

## 1. Intuition & Core Invariant
For any $3$ elements $a \le b \le c$, $3 \cdot |\text{mean} - \text{median}| = |(a + b + c) - 3b| = |a + c - 2b|$. Since order in the original array does not affect the multiset of 3 elements, we sort $A$ and fix the middle index $j$.

## 2. Algorithm Walkthrough
1. Sort $A$ using `Int32Array.prototype.sort()`.
2. For each $1 \le j \le N - 2$, use two pointers $l = 0$ and $r = N - 1$ ($l < j < r$) to find the closest $A_l + A_r$ to $2A_j$.
3. Output the minimum absolute difference found.

## 3. Complexity
- **Time Complexity:** $O(N^2)$ per test case ($\sum N \le 5000$).
- **Space Complexity:** $O(N)$.

## 4. Reference Solution
See [minimumBeauty.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/minimumBeauty.js).
