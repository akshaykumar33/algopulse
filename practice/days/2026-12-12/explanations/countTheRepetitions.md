# Count The Repetitions (LeetCode LC-466)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-466](https://leetcode.com/problems/count-the-repetitions/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `countTheRepetitions.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Simulate matching `s1` block by block against `s2` with pointer `p2` (index in `s2`) and completed `s2` counter `cnt2`.
2. By the Pigeonhole Principle over `l2 <= 100` states of `p2`, `p2` at the end of an `s1` block must repeat within at most `l2 + 1` blocks.
3. Once a repeated `p2` is detected at block `b`, jump ahead across `Math.floor((n1 - b) / cycleLen)` full cycles and simulate the remaining `< cycleLen` blocks.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(|s_1| \cdot |s_2|)$ |
| **Space Complexity** | $O(|s_2|)$ |

---

## 4. Edge Cases & Boundary Conditions
- If `s2` contains a character absent from `s1`, `cnt2` stays `0` and the cycle jump completes in 2 blocks.
- Small `n1` smaller than the first cycle runs directly without triggering the jump.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/countTheRepetitions.js
```