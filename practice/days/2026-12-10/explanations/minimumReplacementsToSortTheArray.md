# Minimum Replacements to Sort the Array (LeetCode LC-2366)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2366](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumReplacementsToSortTheArray.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Scan from right to left (`n - 2` down to `0`), maintaining `limit` as the maximum allowed value at index $i$ (never split the rightmost element).
2. Whenever `x = nums[i] > limit`, we must split `x` into at least $k = \lceil x / \text{limit} \rceil$ parts using $k - 1$ operations.
3. To leave the largest possible upper bound for elements to the left, distribute `x` as evenly as possible into $k$ parts, giving new `limit = floor(x / k)`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(1)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Single element or already sorted array (`0` operations).
- Strictly decreasing large array (`[10^9, ..., 1]` -> total ops up to $\approx 10^{14} < 2^{53}-1$, safe in JS `Number`).
- Exact multiples vs non-multiples (`9` bounded by `3` -> `3, 3, 3`; `7` bounded by `3` -> `2, 2, 3`).

---

## 5. Implementation Reference
- Solution: [`minimumReplacementsToSortTheArray.js`](../solutions/minimumReplacementsToSortTheArray.js)
- Tests: [`minimumReplacementsToSortTheArray.json`](../tests/minimumReplacementsToSortTheArray.json)
