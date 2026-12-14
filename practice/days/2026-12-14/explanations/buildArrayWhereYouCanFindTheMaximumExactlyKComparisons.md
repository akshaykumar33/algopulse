# Build Array Where You Can Find The Maximum Exactly K Comparisons (LeetCode LC-1420)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1420](https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `buildArrayWhereYouCanFindTheMaximumExactlyKComparisons.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Let `dp[j][c]` be the number of length-$i$ arrays with maximum value $j \in [1, m]$ and search cost $c \in [1, k]$.
- Appending an element $x \le j$ keeps `(j, c)` unchanged ($j$ choices, contributing $j \cdot \text{dp}[j][c]$).
- Appending an element $x > j$ creates a new maximum $x$ and increments cost to $c + 1$, giving $\sum_{p < x} \text{dp}[p][c]$, computed in $O(1)$ via a prefix sum over $p$.
- If $k = 0$, $k > m$, or $k > n$, immediately return `0`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \cdot m \cdot k)$ | Rolling 2D DP table with prefix-sum transitions across $n \le 50, m \le 100, k \le n$. |
| **Space Complexity** | $O(m \cdot k)$ | Two flat `Int32Array` buffers swapped per length step. |
| **Numeric Range** | $\le 10^{11}$ | Intermediate `j * dp[idx]` $\le 100 \cdot 10^9$ fits safely in standard JS numbers before `% 1000000007`. |

---

## 4. Edge Cases
- **$k = 0$ or $k > \min(n, m)$:** Impossible to achieve $k$ strict maximum increases since the first element always sets cost to 1.
- **$n = 1$:** Only $k = 1$ is valid, returning $m$.
