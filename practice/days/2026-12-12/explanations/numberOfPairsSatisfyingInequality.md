# Number of Pairs Satisfying Inequality (LeetCode LC-2426)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2426](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `numberOfPairsSatisfyingInequality.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Rearrange `nums1[i] - nums1[j] <= nums2[i] - nums2[j] + diff` into `(nums1[i] - nums2[i]) <= (nums1[j] - nums2[j]) + diff`.
2. Scan `j` from left to right: query a Fenwick Tree (BIT) for the count of prior indices `i < j` with `val[i] <= val[j] + diff`, then insert `val[j]`.
3. Since `nums1[i], nums2[i], diff` are in `[-10^4, 10^4]`, `val + diff` lies in `[-30000, 30000]`, so offsetting by `+30001` keeps all Fenwick indices in `[1, 60001]`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \log M)$ where $M = 60005$ |
| **Space Complexity** | $O(M)$ |

---

## 4. Edge Cases & Boundary Conditions
- Negative `diff` or negative `nums` shift cleanly via `OFF = 30001`.
- Total pair count up to $5 \cdot 10^9$ exceeds `Int32`, so accumulate into a plain JS `Number` (safe up to $9 \cdot 10^{15}$).

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/numberOfPairsSatisfyingInequality.js
```