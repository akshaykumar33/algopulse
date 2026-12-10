# Sliding Window Maximum (LeetCode LC-239)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-239](https://leetcode.com/problems/sliding-window-maximum/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `slidingWindowMaximumlc239.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain a monotonic decreasing deque of indices inside a preallocated `Int32Array(n)` using `head` and `tail` pointers (avoiding $O(N)$ `Array.shift()`).
2. Before pushing index $i$, evict expired front indices $\le i - k$ and pop back indices whose values are $\le \text{nums}[i]$, since they can never become window maximums.
3. Once $i \ge k - 1$, `nums[dq[head]]` is the exact maximum of the current window $[i - k + 1, i]$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Window size $k = 1$ (output equals `nums`) and $k = n$ (single global maximum).
- Strictly decreasing or strictly increasing arrays with negative numbers.
- Duplicate maximum values inside the same window.

---

## 5. Implementation Reference
- Solution: [`slidingWindowMaximumlc239.js`](../solutions/slidingWindowMaximumlc239.js)
- Tests: [`slidingWindowMaximumlc239.json`](../tests/slidingWindowMaximumlc239.json)
