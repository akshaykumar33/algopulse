# Tallest Billboard (LeetCode LC-956)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-956](https://leetcode.com/problems/tallest-billboard/)
- **Difficulty:** Hard
- **Tags:** Dynamic Programming
- **Solution File:** `tallestBillboard.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Difference State:** Instead of tracking both support heights $(h_1, h_2)$, track the non-negative difference $d = |h_1 - h_2|$ and let `dp[d]` be the maximum height of the shorter support $\min(h_1, h_2)$.
2. **Transitions for Rod $x$:**
   - **Skip:** `nd[d] = max(nd[d], dp[d])`.
   - **Add to taller:** difference becomes $d + x$, shorter height stays `dp[d]`.
   - **Add to shorter:** difference becomes $|d - x|$, shorter height becomes `dp[d] + min(d, x)`.
3. **Final Answer:** `dp[0]` holds the maximum equal height of both supports.

```mermaid
flowchart TD
    A[Initialize dp 0 = 0, others = -1] --> B[For each rod x]
    B --> C[Copy dp to nd and clear new tail]
    C --> D[For each reachable diff d]
    D --> E[Add to taller: nd d+x = max ..., dp d]
    D --> F[Add to shorter: nd abs d-x = max ..., dp d + min d,x]
    E --> G[Swap dp and nd]
    F --> G
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \cdot S)$ | $N \le 20$ rods, prefix sum $S \le 5000$, at most $10^5$ transitions total. |
| **Space Complexity** | $O(S)$ | Two rolling `Int32Array` buffers of size $S + 1$. |

---

## 4. Edge Cases & Boundary Conditions
- **No valid pair (e.g. `[1, 2]`):** `dp[0]` remains `0`.
- **Stale buffer tail:** Clearing `nd[curMax + 1 .. curMax + x]` with `-1` on each step prevents stale values from earlier iterations.

---

## 5. Idiomatic Implementation
Reference: `solutions/tallestBillboard.js`
