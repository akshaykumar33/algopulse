# Set Intersection Size At Least Two (LeetCode LC-757)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-757](https://leetcode.com/problems/set-intersection-size-at-least-two/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `setIntersectionSizeAtLeastTwo.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Sort `intervals` by `end` ascending, breaking ties by `start` descending (`a[1] - b[1] || b[0] - a[0]`).
- Greedily track the two largest chosen integers `p1 < p2`:
  - If `s <= p1`, the interval already contains `p1` and `p2`.
  - Else if `s <= p2`, it contains `p2` only; add `e` (`p1 = p2, p2 = e`). Tie-breaking ensures `e > p2`.
  - Else (`s > p2`), add `e - 1` and `e` (`p1 = e - 1, p2 = e`).
- Picking the rightmost integers inside each interval maximizes overlap with all subsequent intervals.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log n)$ | Sorting `intervals` followed by a single linear greedy scan. |
| **Space Complexity** | $O(1)$ auxiliary | Only two scalar pointers `p1, p2` and counter `ans`. |
| **Numeric Range** | $\le 10^8$ | Interval endpoints fit in standard integers. |

---

## 4. Edge Cases
- **Intervals sharing the same right endpoint:** Sorting `start` descending handles `[3, 5]` before `[1, 5]`, ensuring `e` is never added twice.
- **Disjoint intervals:** Correctly adds 2 elements per disjoint interval.
