# My Calendar III (LeetCode LC-732)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-732](https://leetcode.com/problems/my-calendar-iii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `myCalendarIII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Each half-open interval `[startTime, endTime)` adds `+1` active event at `startTime` and `-1` at `endTime`.
- Maintain parallel sorted arrays `times` and `deltas` via binary search insertion (merging deltas on equal timestamps).
- After inserting both endpoints in `book`, perform a sweep-line prefix sum over `deltas` to return the maximum overlap $k$.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N^2)$ total | At most $N \le 400$ `book` calls ($\le 800$ boundary points), so binary-inserted sweep takes $\le 3.2 \cdot 10^5$ ops. |
| **Space Complexity** | $O(N)$ | Stores at most $2N$ distinct boundary timestamps. |
| **Numeric Range** | $\le 10^9$ | Coordinates up to $10^9$ fit in standard integers; overlap counts $\le 400$. |

---

## 4. Edge Cases
- **Touching intervals (`[1, 5)` and `[5, 10)`):** `+1` and `-1` at `5` cancel to `0`, so overlap remains `1`.
- **Large coordinates (`[0, 10^9)`):** Coordinate-free boundary compression handles arbitrary bounds up to $10^9$.
