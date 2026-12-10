# Count Integers in Intervals (LeetCode LC-2276)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2276](https://leetcode.com/problems/count-integers-in-intervals/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `countIntegersInIntervals.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain strictly disjoint sorted intervals `[l, r]` in a randomized Treap where each node stores its subtree integer count `sum`.
2. On `add(left, right)`, split the Treap into `< left` (all `r < left`), overlapping (`l <= right && r >= left`), and `> right` (all `l > right`).
3. Merge `[left, right]` with the minimum `l` and maximum `r` of the overlapping middle subtree in $O(\log N)$ and rejoin the three parts; `count()` returns `root.sum` in $O(1)$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\log N)$ expected per `add`, $O(1)$ per `count` | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(\log N)$ expected (Treap height) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- `count()` called before any `add()` returns `0`.
- Point intervals (`left === right`) and full range (`[1, 10^9]`).
- Intervals completely contained inside an existing interval or bridging multiple disjoint intervals.

---

## 5. Implementation Reference
- Solution: [`countIntegersInIntervals.js`](../solutions/countIntegersInIntervals.js)
- Tests: [`countIntegersInIntervals.json`](../tests/countIntegersInIntervals.json)
