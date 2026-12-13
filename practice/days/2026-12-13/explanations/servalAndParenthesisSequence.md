# Serval and Parenthesis Sequence (Codeforces 1153C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1153C](https://codeforces.com/problemset/problem/1153/C)
- **Difficulty / Rating:** 1700
- **Tags:** greedy, strings
- **Solution File:** `servalAndParenthesisSequence.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- A bracket string of even length $n$ is a valid parenthesis sequence with no valid strict prefix if and only if its prefix balance (`(` minus `)`) stays strictly positive ($> 0$) for all $0 \le i < n - 1$ and reaches $0$ at $i = n - 1$.
- Exactly $n / 2$ characters must be `'('`. Greedily placing all needed `'('` replacements in the leftmost `'?'` positions maximizes every prefix balance, strictly dominating any other placement.
- Finally verify the balance condition across all indices in one pass; if violated, output `:(`.

## 3. Complexity
- **Time Complexity:** $O(n)$.
- **Space Complexity:** $O(n)$.
