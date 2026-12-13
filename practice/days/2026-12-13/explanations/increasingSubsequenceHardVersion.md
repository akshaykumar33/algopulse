# Increasing Subsequence (hard version) (Codeforces 1157C2)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1157C2](https://codeforces.com/problemset/problem/1157/C2)
- **Difficulty / Rating:** 1700
- **Tags:** greedy
- **Solution File:** `increasingSubsequenceHardVersion.js`

## 2. Core Intuition & Algorithm
Greedily pick the smaller valid endpoint (`> last`). When both valid endpoints are equal (`a[l] === a[r]`), picking either locks out the other side permanently, so compare the lengths of the strictly increasing runs from `l` rightward and `r` leftward and take the longer run.

## 3. Complexity
- **Time:** $O(n)$
- **Space:** $O(n)$

## 4. Edge Cases & Numeric Safety
- $n = 1$, equal endpoints with differing inward increasing run lengths.
