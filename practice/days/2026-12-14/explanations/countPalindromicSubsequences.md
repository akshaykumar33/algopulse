# Count Palindromic Subsequences (LeetCode LC-2484)

- **Platform / ID:** LeetCode [LC-2484](https://leetcode.com/problems/count-palindromic-subsequences/) (`Hard`)
- **Solution File:** `countPalindromicSubsequences.js`

## Core Intuition
Any length-5 palindrome has the form `a b c b a` over digits `'0'..'9'`. Fix the middle character at index $i \in [2, n-3]$.

Maintain `lPair[a * 10 + b]` (count of subsequences `ab` strictly before $i$) and precompute `suff[i][a * 10 + b]` (count of subsequences `ba` strictly after $i$). Summing `lPair[p] * suff[i][p]` over all 100 digit pairs `p` at each $i$ yields the exact count modulo $10^9 + 7$.

## Complexity
- **Time:** $O(100 \cdot n)$.
- **Space:** $O(100 \cdot n)$ via `Int32Array`.
