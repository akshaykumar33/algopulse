# Minimum Obstacle Removal to Reach Corner (LeetCode LC-2290)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2290](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/)
- **Difficulty:** Hard
- **Tags:** 0-1 BFS, Shortest Path, Grid
- **Solution File:** `minimumObstacleRemovalToReachCorner.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **0-1 Weighted Grid Graph:** Moving into an empty cell (`0`) has cost `0`, while moving into an obstacle (`1`) has cost `1`.
2. **Layered 0-1 BFS:** Instead of a priority queue ($O(MN \log(MN))$) or circular deque, maintain two layer arrays: `cur` for all cells at current distance `d`, and `nxt` for cells discovered at distance `d + 1`. Zero-weight edges append to `cur` (visited in the same wave via index loop), while unit-weight edges append to `nxt`.

```mermaid
flowchart TD
    A[Init dist 0 = 0, cur = 0, nxt = empty, d = 0] --> B[Iterate u in cur]
    B --> C{u == target?}
    C -- Yes --> D[Return d]
    C -- No --> E[Relax 4 neighbors v with w = grid nr nc]
    E --> F{w == 0?}
    F -- Yes --> G[Push v to cur]
    F -- No --> H[Push v to nxt]
    B --> I[Swap cur = nxt, nxt = empty, d++]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(M \cdot N)$ | Each cell is relaxed and expanded at most once per distance decrease; zero-cost and unit-cost queues run in $O(1)$ per step. |
| **Space Complexity** | $O(M \cdot N)$ | Flat `Int32Array(M * N)` distance table and layer queues. |

---

## 4. Edge Cases & Boundary Conditions
- **Obstacle-free path exists:** Immediately finishes at `d = 0`.
- **Single row or column (`1 x N` / `M x 1`):** Boundary checks handle all dimensions with $M \cdot N \ge 2$.

---

## 5. Idiomatic Implementation
Reference: `solutions/minimumObstacleRemovalToReachCorner.js`
