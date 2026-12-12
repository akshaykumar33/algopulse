# Contains Duplicate III (LeetCode LC-220)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-220](https://leetcode.com/problems/contains-duplicate-iii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `containsDuplicateIII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Partition integers into buckets of width `w = valueDiff + 1` using `Math.floor(x / w)` so negative values map monotonically to consecutive negative buckets.
2. Any two elements in the same bucket automatically differ by at most `valueDiff`; otherwise only adjacent buckets `b - 1` and `b + 1` can contain a value within `valueDiff`.
3. Keep a sliding window of size `indexDiff` by deleting the bucket of `nums[i - indexDiff]` after each step once `i >= indexDiff`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N)$ |
| **Space Complexity** | $O(\min(N, \text{indexDiff}))$ |

---

## 4. Edge Cases & Boundary Conditions
- Negative values (`-1`, `-valueDiff - 1`) use `Math.floor(x / w)` rather than truncation so bucket `-1` stays contiguous.
- `valueDiff = 0` uses `w = 1` and behaves as exact duplicate detection within `indexDiff`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/containsDuplicateIII.js
```