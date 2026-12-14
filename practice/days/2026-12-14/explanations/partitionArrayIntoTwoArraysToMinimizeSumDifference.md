# Partition Array Into Two Arrays to Minimize Sum Difference (LeetCode LC-2035)

- **Platform / ID:** LeetCode [LC-2035](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/) (`Hard`)
- **Solution File:** `partitionArrayIntoTwoArraysToMinimizeSumDifference.js`

## Core Intuition
Split `nums` into two halves of size $n \le 15$ (Meet in the Middle). Group all $2^n$ subset sums of each half by subset size $k \in [0, n]$.

Choosing $k$ elements with sum $s_1$ from the left half requires $n - k$ elements with sum $s_2$ from the right half, minimizing $|\text{total} - 2(s_1 + s_2)|$. Sort each right bucket and binary search for $\text{total}/2 - s_1$.

## Complexity
- **Time:** $O(n \cdot 2^n)$.
- **Space:** $O(2^n)$.
