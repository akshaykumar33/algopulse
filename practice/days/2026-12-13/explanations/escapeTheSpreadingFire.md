# Escape the Spreading Fire (LeetCode LC-2258)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2258](https://leetcode.com/problems/escape-the-spreading-fire/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, bfs, binary-search, matrix
- **Solution File:** `escapeTheSpreadingFire.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Multi-Source Fire BFS:** Compute `fireTime[r][c]` = earliest minute fire reaches every cell (`INF = 1e9` if unreachable).
2. **Monotonicity & Binary Search:** If waiting $W$ minutes allows reaching the safehouse, any wait $W' < W$ also works.
   - At `(0, 0)`, we must have $W < \text{fireTime}[0][0]$.
   - At any intermediate cell $v$, arriving at time $t$ is safe iff $t < \text{fireTime}[v]$ (since fire spreads *after* our move).
   - At the safehouse $(m - 1, n - 1)$, $t \le \text{fireTime}[\text{target}]$ suffices.
3. **Infinity Check:** Any finite fire path has length $< m \cdot n$, so if `canReach(m * n)` succeeds, fire can never reach any cell on a valid path and we return `10^9`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(mn \log(mn))$ | One fire BFS plus $O(\log(mn))$ feasibility BFS checks on flat `Int32Array`s. |
| **Space Complexity** | $O(mn)$ | `fireTime`, `vis` mark array, and pre-allocated BFS queues. |
| **Recursion Depth** | $O(1)$ | Iterative BFS with `head++` index pointer. |

---

## 4. Edge Cases & Boundary Conditions
- **Fire walled off:** `canReach(m * n)` returns `true` -> `1000000000`.
- **Fire immediately adjacent to `(0, 0)` or blocking all paths:** Returns `-1`.
- **Exact tie at safehouse:** Allowed (`nt <= fireTime[target]`), whereas intermediate cells require strict inequality (`nt < fireTime[nxt]`).
