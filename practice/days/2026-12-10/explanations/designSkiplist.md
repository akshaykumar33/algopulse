# Design Skiplist (LeetCode LC-1206)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1206](https://leetcode.com/problems/design-skiplist/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `designSkiplist.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain a hierarchy of sorted singly-linked lists up to `maxLevel = 16`, where each node promotes to the next level independently with probability $1/2$.
2. For `search`, `add`, and `erase`, traverse top-down from the highest active level, advancing right while `next[i].val < target` and recording predecessor pointers in a reusable `update` array.
3. Duplicates are supported by storing repeated values as separate nodes in order; `erase(num)` checks `update[0].next[0]` and unlinks that single node across all levels it spans.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\log N)$ expected per operation | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative pointer traversal) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Deleting an element not present (`erase` returns `false` without mutating the structure).
- Inserting duplicate values and erasing only one copy at a time.
- Shrinking `this.level` when erasing the tallest node leaves upper levels empty.

---

## 5. Implementation Reference
- Solution: [`designSkiplist.js`](../solutions/designSkiplist.js)
- Tests: [`designSkiplist.json`](../tests/designSkiplist.json)
