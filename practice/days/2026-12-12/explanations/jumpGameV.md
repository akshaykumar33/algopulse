# Jump Game V (LeetCode LC-1340)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1340](https://leetcode.com/problems/jump-game-v/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `jumpGameV.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Every valid jump moves strictly from higher to lower value (`arr[i] > arr[j]`), so sorting indices by `arr[i]` ascending establishes a topological DAG order.
2. For each `i`, scan left and right up to distance `d` and break immediately when encountering `arr[j] >= arr[i]`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \log N + N \cdot d)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- All equal values yield `1` because no jump satisfies `arr[i] > arr[j]`.
- `n = 1` returns `1`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/jumpGameV.js
```
