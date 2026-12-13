# Student Attendance Record II (LeetCode LC-552)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-552](https://leetcode.com/problems/student-attendance-record-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `studentAttendanceRecordII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Track counts of valid prefixes by a 6-state automaton `(a, l)` where $a \in \{0, 1\}$ is the total `'A'` count and $l \in \{0, 1, 2\}$ is the trailing `'L'` streak.
- Appending `'P'` resets `l = 0`; appending `'A'` transitions `(0, *) -> (1, 0)`; appending `'L'` increments `l` if `l < 2`.
- Advancing 6 scalar variables over $n$ days computes the exact count modulo $10^9 + 7$ without allocating any DP table.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Fixed 6-state transition per day up to $n \le 10^5$. |
| **Space Complexity** | $O(1)$ | Uses 6 scalar integer registers. |
| **Numeric Range** | $\le 4 \cdot 10^9$ | Intermediate sums before `% MOD` stay far below $9 \cdot 10^{15}$. |

---

## 4. Edge Cases
- **`n = 1`:** Returns 3 (`"P"`, `"A"`, `"L"`).
- **Large `n = 10^5`:** Constant-memory scalar updates execute in a few milliseconds without GC overhead.
