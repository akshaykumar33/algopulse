# Number of Ways to Stay in the Same Place After Some Steps (LeetCode LC-1269)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1269](https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `numberOfWaysToStayInTheSamePlaceAfterSomeSteps.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. To return to index `0` within `steps` total moves, the pointer can never visit any index beyond `floor(steps / 2)`.
2. Cap the DP state space to `maxPos = min(arrLen - 1, steps >> 1)` and transition via rolling 1D arrays modulo `10^9 + 7`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(steps \cdot \min(arrLen, steps))$ |
| **Space Complexity** | $O(\min(arrLen, steps))$ |

---

## 4. Edge Cases & Boundary Conditions
- `arrLen = 1` restricts movement to staying at `0` (`1` way).
- Large `arrLen = 10^6` is safely bounded to `<= 250` states.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/numberOfWaysToStayInTheSamePlaceAfterSomeSteps.js
```
