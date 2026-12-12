# [CC-TANGDIV — Divide the Tangerine](https://www.codechef.com/problems/TANGDIV)

**Platform:** CodeChef | **Rating / Difficulty:** 1840 | **Tags:** codechef

## 1. Intuition & Core Invariant
Each contiguous partition of the $n$-segment circle is uniquely determined by the set of gaps where cuts are placed immediately after the segment $r_i$ (or $b_j$). Because Chef can only cut existing pieces and never merge them, his target partition is achievable if and only if every cut already made by the boy is also present in Chef's desired cut set.

## 2. Algorithm Walkthrough
1. Store all $k$ cut endpoints $r_i$ in a `Set`.
2. Check whether every boy endpoint $b_j$ belongs to that `Set`.
3. Print `Yes` if all belong, otherwise `No`.

## 3. Complexity
- **Time Complexity:** $O(k + p)$ per test case.
- **Space Complexity:** $O(k)$.

## 4. Reference Solution
See [divideTheTangerine.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/divideTheTangerine.js).
