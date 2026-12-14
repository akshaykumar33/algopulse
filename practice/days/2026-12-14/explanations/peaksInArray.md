# Peaks in Array (LeetCode LC-3187)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-3187](https://leetcode.com/problems/peaks-in-array/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `peaksInArray.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- An element at index $i$ is a peak in `nums[l..r]` iff $l < i < r$ and `nums[i] > nums[i - 1] && nums[i] > nums[i + 1]`—which depends only on `nums` locally at $i$.
- Maintain a Fenwick tree (BIT) storing `peak[i] ∈ {0, 1}` for $1 \le i \le n - 2$.
- For a query `[1, l, r]`, if `r - l < 2` return `0`; otherwise return the BIT range sum on `[l + 1, r - 1]`.
- For an update `[2, idx, val]`, set `nums[idx] = val` and recompute `peak` at `idx - 1`, `idx`, and `idx + 1`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O((n + q) \log n)$ | Initial BIT build plus $O(\log n)$ per query/update. |
| **Space Complexity** | $O(n)$ | Fenwick tree `Int32Array` and `peak` `Uint8Array`. |
| **Numeric Range** | $\le 10^5$ | Peak counts and values fit in `Int32Array`. |

---

## 4. Edge Cases
- **Short subarray (`r - l < 2`):** A subarray of length 1 or 2 has no interior elements, so peak count is `0`.
- **Boundary updates (`idx = 0` or `n - 1`):** `updatePeak` ignores out-of-range indices `0` and `n - 1`, while still updating adjacent interior index `1` or `n - 2`.
