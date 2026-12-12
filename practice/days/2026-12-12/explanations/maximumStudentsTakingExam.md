# Maximum Students Taking Exam (LeetCode LC-1349)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1349](https://leetcode.com/problems/maximum-students-taking-exam/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumStudentsTakingExam.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Each row has width $n \le 8$, so bitmask DP over row seatings filters down to at most 55 horizontally non-adjacent masks (`(mask & (mask >> 1)) === 0`).
2. Row `r` mask `cur` is compatible with row `r-1` mask `prev` iff `(cur & rowAvail[r]) === cur` and no diagonal conflicts exist: `(cur & (prev >> 1)) === 0 && (cur & (prev << 1)) === 0`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(M \cdot F_{n+2}^2)$ ($F_{10} = 55$) |
| **Space Complexity** | $O(2^N)$ |

---

## 4. Edge Cases & Boundary Conditions
- All broken seats `#` returns `0`.
- $1 \times 1$ grid with `.` returns `1`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/maximumStudentsTakingExam.js
```
