# k-th equality (Codeforces 1835A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1835A](https://codeforces.com/problemset/problem/1835/A)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, implementation, math
- **Solution File:** `kThEquality.js`

## 2. Core Intuition & Algorithm
For fixed lengths $A, B, C$, lexicographical order of `"a + b = c"` coincides with numerical order of $(a, b)$. Iterate $a \in [10^{A-1}, 10^A-1]$, intersect valid $b \in [10^{B-1}, 10^B-1]$ with $[10^{C-1}-a, 10^C-1-a]$, and subtract the count until reaching $k$.

## 3. Complexity
- **Time:** $O(10^A)$ per test case
- **Space:** $O(1)$

## 4. Edge Cases & Numeric Safety
- Total valid count up to $10^{12}$ fits safely in JS `Number`; at most 5 tests have $A, B, C > 3$.
