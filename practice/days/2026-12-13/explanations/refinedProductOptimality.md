# Refined Product Optimality (Codeforces 2053D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [2053D](https://codeforces.com/problemset/problem/2053/D)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, data structures, greedy, math, schedules, sortings
- **Solution File:** `refinedProductOptimality.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- By an exchange argument, $\prod_{i=1}^n \min(a_i, b_i)$ is maximized when both $a$ and $b$ are sorted non-decreasingly (`sa`, `sb`) and paired element-by-element.
- When element $x$ in $a$ increases from $v$ to $v + 1$, incrementing the **rightmost** occurrence of $v$ in sorted array `sa` (found via `upperBound(sa, v) - 1`) keeps `sa` sorted.
- Only that single pair $(sa[\text{pos}], sb[\text{pos}])$ changes; if $sa[\text{pos}] < sb[\text{pos}]$, the product updates by multiplying by $(v + 1) \cdot v^{-1} \pmod{998244353}$ (since $v \le 5 \cdot 10^8 + 2 \cdot 10^5 < 998244353$, $v$ is always invertible).
- A 15-bit split `mul` keeps modular multiplication within JS safe integers (`< 9e15`) without `BigInt` overhead.

## 3. Complexity
- **Time Complexity:** $O((n + q) \log n + q \log \text{MOD})$ per test case.
- **Space Complexity:** $O(n + q)$.
