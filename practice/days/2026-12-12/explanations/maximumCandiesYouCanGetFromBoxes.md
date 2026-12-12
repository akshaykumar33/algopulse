# Maximum Candies You Can Get from Boxes (LeetCode LC-1298)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1298](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumCandiesYouCanGetFromBoxes.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. A box `i` can be opened as soon as both `hasBox[i]` and `open[i]` (initially open or key acquired) hold simultaneously.
2. Use an index-pointer BFS queue (`head++`) and `used[i]` guard so each box is enqueued and processed at most once regardless of whether the box or its key arrives first.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N + \sum |keys| + \sum |containedBoxes|)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- Empty `initialBoxes` returns `0`.
- Key arrives before the box, or box arrives before the key; duplicate entries in `initialBoxes` guarded by `used[b]`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/maximumCandiesYouCanGetFromBoxes.js
```
