# Cherry Pickup II (LeetCode LC-1463)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1463](https://leetcode.com/problems/cherry-pickup-ii/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `cherryPickupII.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Both robots always occupy the same row $r$ simultaneously, so the joint state is fully described by $(r, c_1, c_2)$ where $0 \le c_1 \le c_2 < C$ by robot symmetry.
2. Transitioning from row $r-1$ to row $r$ checks at most $3 \times 3 = 9$ predecessor column pairs $(p_1, p_2)$ and adds $\text{grid}[r][c_1]$ plus $\text{grid}[r][c_2]$ (only once if $c_1 = c_2$).
3. Rolling two flat `Int32Array(C * C)` buffers initialized to `-1` ensures only states reachable from $(0, 0)$ and $(0, C-1)$ are propagated.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(R \cdot C^2)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(C^2)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Minimum grid width $C = 2$ where robots can overlap on row $1$.
- Robots meeting in the same cell $(c_1 = c_2)$ must only count that cell once.
- Unreachable states kept at `-1` so impossible paths never seed valid transitions.

---

## 5. Implementation Reference
- Solution: [`cherryPickupII.js`](../solutions/cherryPickupII.js)
- Tests: [`cherryPickupII.json`](../tests/cherryPickupII.json)
