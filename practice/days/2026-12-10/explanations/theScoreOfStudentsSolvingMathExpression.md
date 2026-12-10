# The Score of Students Solving Math Expression (LeetCode LC-2019)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2019](https://leetcode.com/problems/the-score-of-students-solving-math-expression/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `theScoreOfStudentsSolvingMathExpression.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. The true answer is evaluated directly in $O(|s|)$ by multiplying contiguous `*` terms and summing `+` terms.
2. Interval DP over the $M \le 16$ digits finds all distinct parenthesization results in $[0, 1000]$, plus a single `over` flag tracking whether a subexpression can exceed $1000$ (important because $(>1000) \times 0 = 0 \le 1000$).
3. Sorting each interval list ascending lets inner `+` and `*` loops break early as soon as values exceed $1000$, and timestamped `seen` deduplication avoids re-allocations.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(M^3 \cdot K)$ where $M \le 16$, $K \le 1001$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(M^2 \cdot K)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative bottom-up interval DP) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Subexpression exceeding $1000$ later multiplied by `0` yielding valid answer `0`.
- Wrong parenthesization matching the exact correct answer (must receive `5` points, not `2`).
- Student answers equal to `0` or `1000` (boundary of `[0, 1000]`).

---

## 5. Implementation Reference
- Solution: [`theScoreOfStudentsSolvingMathExpression.js`](../solutions/theScoreOfStudentsSolvingMathExpression.js)
- Tests: [`theScoreOfStudentsSolvingMathExpression.json`](../tests/theScoreOfStudentsSolvingMathExpression.json)
