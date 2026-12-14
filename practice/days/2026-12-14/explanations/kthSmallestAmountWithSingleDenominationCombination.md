# Kth Smallest Amount With Single Denomination Combination (LeetCode LC-3116)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-3116](https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `kthSmallestAmountWithSingleDenominationCombination.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Amounts formed by single denominations are positive integers divisible by at least one coin $c \in \text{coins}$.
- Sort `coins` and discard any coin that is a multiple of a smaller coin.
- By Inclusion-Exclusion over non-empty subsets $S$, the count of valid amounts $\le x$ is $\sum_{S \neq \emptyset} (-1)^{|S|-1} \lfloor x / \text{lcm}(S) \rfloor$.
- Precompute `(lcm, sign)` pairs via DFS, pruning any branch where `lcm > k * minCoin`. Binary search $x \in [1, k \cdot \text{minCoin}]$ for the smallest $x$ with count $\ge k$.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(2^m \log(k \cdot c_{\min}))$ | $m \le 15$ coins, pruned by `high`; $\le 36$ binary search steps. |
| **Space Complexity** | $O(2^m)$ | Precomputed `(lcm, sign)` arrays of valid subsets. |
| **Numeric Range** | $\le 6.7 \cdot 10^{11}$ | $\text{lcm}(1 \dots 25) \approx 2.67 \cdot 10^{10}$ and $k \cdot 25 \le 5 \cdot 10^{10}$, safely within JS exact integers ($\le 9 \cdot 10^{15}$); `Math.floor((lo + hi) / 2)` avoids 32-bit `>> 1` overflow. |

---

## 4. Edge Cases
- **Coin `1` present:** Redundant filtering reduces `base` to `[1]`, returning `k` immediately.
- **Large $k = 2 \cdot 10^9$:** Avoid bitwise `>> 1` on `lo + hi` since sums exceed $2^{31} - 1$.
