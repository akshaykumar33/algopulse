# Minimum Cost to Reach Destination in Time (LeetCode LC-1928)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1928](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumCostToReachDestinationInTime.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Time-Expanded DAG DP:** Since every road has travel time `w >= 1`, edges strictly increase time `t`, forming a DAG over states `(time, city)`.
2. **Recurrence:** For `t = 1..maxTime` and each road `(u, v, w)` with `w <= t`, relax `dp[t][v] = min(dp[t][v], dp[t - w][u] + passingFees[v])` and symmetrically `u <- v`.
3. **Answer Extraction:** Minimum cost across all arrival times `0 <= t <= maxTime` at city `n - 1` (`-1` if unreachable).

```mermaid
flowchart TD
    A["Initialize flat dp[(maxTime+1)*n] = INF; dp[0] = passingFees[0]"] --> B["Loop t = 1..maxTime"]
    B --> C["Loop each edge (u, v, w) with w <= t"]
    C --> D["Relax dp[t][v] from dp[t-w][u] + fee[v] and vice versa"]
    D --> B
    B --> E["Take min over t = 0..maxTime of dp[t][n-1]"]
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant T as Time Layer t = 1..maxTime
    participant E as Flat Edge Arrays
    participant DP as dp[t][city]
    DP->>DP: dp[0][0] = passingFees[0]
    loop t = 1 to maxTime
        T->>E: Scan edges with w <= t
        E->>DP: Relax both directions from layer t - w
    end
    DP-->>T: Minimum across dp[0..maxTime][n-1]
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\text{maxTime} \cdot (n + E))$ | With $\text{maxTime} \le 1000$ and $E \le 1000$, at most $10^6$ edge relaxations. |
| **Space Complexity** | $O(\text{maxTime} \cdot n)$ | Flat `Int32Array` of size $\le 1{,}001{,}000$ ints (~4 MB). |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Multiple parallel roads between the same two cities with different times: iterating all edges considers every road automatically.
- Arrival at exact boundary `t === maxTime`: loop includes `maxTime` inclusively.
- Path exceeding `maxTime` is excluded; unreachable destination returns `-1`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/minimumCostToReachDestinationInTime.js
```
