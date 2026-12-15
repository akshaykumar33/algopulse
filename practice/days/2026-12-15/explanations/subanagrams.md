# Subanagrams (CodeChef CC-SUBANAGR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SUBANAGR](https://www.codechef.com/problems/SUBANAGR)
- **Difficulty / Rating:** 1239
- **Tags:** codechef
- **Solution File:** `subanagrams.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
A string is an anagram of a subsequence of every input string iff for each letter $c \in \{a \dots z\}$, its count does not exceed $\min_i \text{cnt}(S_i, c)$. Taking exact minimum counts for every letter maximizes length, and emitting letters in `a`..`z` order gives the lexicographically smallest string.

## 3. Complexity
- **Time:** $O(\sum |S_i| + 26)$.
- **Space:** $O(26)$.
