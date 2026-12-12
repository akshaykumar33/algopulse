# Falling Squares (LeetCode LC-699)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-699](https://leetcode.com/problems/falling-squares/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `fallingSquares.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. With $N \le 1000$, track the landed interval `[lefts[j], rights[j])` and top height `heights[j]` of every previous square.
2. Square `i` covering `[l, l + s)` overlaps square `j` strictly when `lefts[j] < l + s && l < rights[j]`, taking `base = max(base, heights[j])`.
3. Maintain the running global maximum `maxH` after each drop.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^2)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- Squares touching only at an endpoint (`rights[j] === l` or `lefts[j] === r`) do not stack on top of each other.
- Max stacked height $1000 \cdot 10^6 = 10^9$ fits cleanly inside `Int32Array`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/fallingSquares.js
```