# Number of Subarrays That Match a Pattern II (LeetCode LC-3036)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-3036](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `numberOfSubarraysThatMatchAPatternII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- A subarray `nums[i..i+m]` matches `pattern` iff the adjacent comparison signs `sign(nums[k+1] - nums[k]) ∈ {-1, 0, 1}` match `pattern[0..m-1]`.
- Compute the KMP prefix function `lps` on `pattern` and stream `nums[i+1]` vs `nums[i]` directly through the KMP automaton without materializing the length `n - 1` sign array.
- Increment the match counter whenever `j === m` and fall back to `lps[j - 1]`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n + m)$ | Linear KMP preprocessing and single streaming pass over `nums`. |
| **Space Complexity** | $O(m)$ | Only `lps` `Int32Array` of size `m` is allocated. |
| **Numeric Range** | $\le 10^9$ | Only pairwise comparisons are made between `nums[i]` and `nums[i + 1]`. |

---

## 4. Edge Cases
- **Overlapping matches:** Falling back via `j = lps[j - 1]` counts overlapping subarrays properly.
- **Large `n = 10^6`:** Streaming avoids an extra $O(n)$ array allocation.
