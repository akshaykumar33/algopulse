# Problem with Random Tests (Codeforces 1743D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1743D](https://codeforces.com/problemset/problem/1743/D)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, dp, greedy, probabilities
- **Solution File:** `problemWithRandomTests.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Strip leading zeroes; let $t$ of length $m$ start at the first `'1'`. Choosing $s_1 = t$ achieves the maximum possible bit length $m$.
- Let $z$ be the index of the first `'0'` in $t$. To turn bit $z$ into `'1'` via $s_2$, extending $s_2$ leftward to index $0$ never hurts, so $s_2 = t[0..m-1-\text{sh}]$ for some right shift $1 \le \text{sh} \le z$.
- Filter the $z$ candidate shifts left-to-right across positions $j > z$ where $t[j] = 0$, keeping those with $t[j - \text{sh}] = 1$ whenever at least one matches. On random binary strings, $z$ is tiny (mean 2) and candidates collapse in $O(1)$ checks.

## 3. Complexity
- **Time Complexity:** $O(n)$ expected on random tests.
- **Space Complexity:** $O(n)$.
