# String Deletion (Codeforces 1430D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1430D](https://codeforces.com/problemset/problem/1430/D)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, data structures, greedy, two pointers
- **Solution File:** `stringDeletion.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Group $s$ into maximal runs of identical characters with lengths $g_0, \dots, g_{m-1}$. Each operation removes one chosen character and then deletes the entire first remaining run.
- Processing runs $j = 0 \dots m-1$ from left to right, greedily delete one character from the leftmost remaining run $p \ge j$ with $g_p \ge 2$ so no runs merge.
- Once all remaining runs $j \dots m-1$ have length $1$, each operation eliminates $2$ runs (except possibly the last), yielding $\lceil (m - j) / 2 \rceil$ more operations.

## 3. Complexity
- **Time Complexity:** $O(n)$ per testcase
- **Space Complexity:** $O(n)$
