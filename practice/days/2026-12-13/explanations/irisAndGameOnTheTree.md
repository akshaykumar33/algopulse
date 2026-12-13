# Iris and Game on the Tree (Codeforces 2006A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [2006A](https://codeforces.com/problemset/problem/2006/A)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, dfs and similar, games, graphs, greedy, trees
- **Solution File:** `irisAndGameOnTheTree.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Along any root-to-leaf path $w_1 w_2 \dots w_m$, each transition contributes $w_i - w_{i+1}$ to $\text{cnt}(10) - \text{cnt}(01)$, which telescopes to $w_1 - w_m$. Thus a leaf $v$ has non-zero weight if and only if $s[v] \ne s[1]$; internal vertices only act as parity-passing moves.
- Count leaves with `'0'` (`c0`), `'1'` (`c1`), `'?'` (`cq`), and non-root internal `'?'` vertices (`otherQ`).
- If `s[1]` is fixed (`'0'` or `'1'`), Iris takes $\lceil cq / 2 \rceil$ of the `?` leaves on top of the fixed opposite leaves.
- If `s[1] == '?'`: when `c0 != c1`, Iris sets the root to score $\max(c_0, c_1) + \lfloor cq / 2 \rfloor$; when `c0 == c1`, Iris only gains the extra move on `cq` if `otherQ` is odd (winning the parity battle without touching `s[1]` first).

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case.
- **Space Complexity:** $O(n)$ reused across test cases.
