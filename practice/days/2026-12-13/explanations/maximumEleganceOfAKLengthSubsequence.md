# Maximum Elegance of a K-Length Subsequence (LeetCode LC-2813)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2813](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumEleganceOfAKLengthSubsequence.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Sort `items` in descending order of profit and greedily select the top `k` items first to maximize `total_profit`.
- Track seen categories and push profits of duplicate-category items onto a stack `dupProfits` (ordered from largest to smallest, so `dupProfits.pop()` always yields the smallest duplicate profit).
- Iterate over remaining items $i \ge k$: whenever a brand-new category is encountered and `dupProfits` is non-empty, swap out the smallest duplicate profit to raise `distinct_categories` by 1 and update the maximum elegance.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log n)$ | Dominated by sorting `items` descending by profit. |
| **Space Complexity** | $O(n)$ | Category `Set` and duplicate profit stack. |
| **Numeric Range** | $\le 10^{14} + 10^{10}$ | Safe within plain JS numbers ($\le 9 \cdot 10^{15}$). |

---

## 4. Edge Cases
- **All items same category (`distinct = 1`):** `dupProfits` gets all duplicates, remaining items have already-seen categories so top `k` profits are kept.
- **`k = 1` or `k = n`:** Handled seamlessly without out-of-bounds swaps (`dupProfits.length > 0` check terminates early).
