# Dinner Plate Stacks (LeetCode LC-1172)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1172](https://leetcode.com/problems/dinner-plate-stacks/)
- **Difficulty:** Hard
- **Tags:** Design, Min-Heap, Stack
- **Solution File:** `dinnerPlateStacks.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Leftmost Available Stack (`push`):** Maintain a min-heap of indices of stacks with `size < capacity`. Before pushing, discard stale indices from the heap top (`idx >= stacks.length` or `stacks[idx].length === capacity`). If empty, append a new stack.
2. **Rightmost Non-Empty Stack (`pop`):** Lazily pop trailing empty arrays from `stacks` until the rightmost stack is non-empty (or `stacks` is empty), then pop its top element and re-add its index to the min-heap if it transitioned from full to `capacity - 1`.
3. **Random Access (`popAtStack`):** Pop directly from `stacks[index]` if valid and non-empty, pushing `index` into the min-heap if it transitioned from `capacity` to `capacity - 1`.

```mermaid
flowchart TD
    A[push val] --> B[Prune full or truncated indices from Min-Heap]
    B --> C{Heap empty?}
    C -- Yes --> D[Append new stack and push idx if cap > 1]
    C -- No --> E[Push to stacks heap 0 and pop if now full]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\log N)$ amortized per operation | Each stack index is pushed to and popped from the min-heap at most once per capacity transition. |
| **Space Complexity** | $O(N)$ | Total elements across stacks and heap entries are bounded by total operations. |

---

## 4. Edge Cases & Boundary Conditions
- **`capacity = 1`:** Newly created stacks are immediately full and not pushed to the heap; popping from any stack makes its size `0 === cap - 1`, adding its index to the heap.
- **Popping from empty system / invalid index:** Returns `-1`.

---

## 5. Idiomatic Implementation
Reference: `solutions/dinnerPlateStacks.js`
