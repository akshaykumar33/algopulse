# Reducing Dishes (LeetCode LC-1402)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1402](https://leetcode.com/problems/reducing-dishes/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `reducingDishes.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. By rearrangement inequality, selected dishes should be cooked in ascending order of satisfaction.
2. Sorting descending and greedily prepending the next largest dish increases total like-time coefficient by `sum + arr[i]`; stop as soon as `sum + arr[i] <= 0`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \log N)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- All negative dishes yield `0` (cook nothing).
- Negative dishes with small magnitude can still boost later large positive dishes.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/reducingDishes.js
```
