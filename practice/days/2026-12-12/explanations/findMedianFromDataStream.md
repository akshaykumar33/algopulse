# Find Median from Data Stream (LeetCode LC-295)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-295](https://leetcode.com/problems/find-median-from-data-stream/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `findMedianFromDataStream.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain two binary heaps: a max-heap `lo` for the smaller half of elements and a min-heap `hi` for the larger half.
2. Keep the size invariant `lo.length === hi.length` or `lo.length === hi.length + 1` by pushing into `lo`, moving `lo` max to `hi`, and rebalancing if `hi.length > lo.length`.
3. Then `findMedian()` returns `lo[0]` for odd counts or `(lo[0] + hi[0]) / 2` for even counts.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(\log N)$ per `addNum`, $O(1)$ per `findMedian` |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- Single element in stream returns `lo[0]` directly.
- Negative numbers and duplicates maintain exact ordering invariants.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/findMedianFromDataStream.js
```