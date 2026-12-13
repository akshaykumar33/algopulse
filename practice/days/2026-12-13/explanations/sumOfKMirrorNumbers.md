# Sum of k-Mirror Numbers (LeetCode LC-2081)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2081](https://leetcode.com/problems/sum-of-k-mirror-numbers/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `sumOfKMirrorNumbers.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Enumerate all base-10 palindromes in strictly increasing order by digit length `len = 1, 2, ...`, constructing each palindrome arithmetically from its left half `h` without string allocations.
- Skip any candidate divisible by `k` (`pal % k === 0` cannot be a base-$k$ palindrome without leading zeros).
- Convert surviving candidates into base-$k$ digits inside a reusable `Int32Array(64)` and verify palindrome symmetry via two pointers until `n` matches are summed.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(P \log_k P)$ | Iterates base-10 palindromes up to the $n$-th $k$-mirror number $P$ ($\le 6.5 \cdot 10^{10}$ for $n \le 30$). |
| **Space Complexity** | $O(\log_k P)$ | Single reusable 64-element `Int32Array` with zero heap churn. |
| **Numeric Range** | $\le 2.41 \cdot 10^{11}$ | Verified safe across all $2 \le k \le 9, n \le 30$ within JS safe integers. |

---

## 4. Edge Cases
- **`n = 1`:** Returns `1` (valid in every base $2 \le k \le 9$).
- **Worst-case `k = 7, n = 30`:** Reaches 11-digit base-10 palindromes; arithmetic construction + `pal % k === 0` pruning keeps runtime under 300ms.
