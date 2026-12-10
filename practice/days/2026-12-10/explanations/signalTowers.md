# Signal Towers (CodeChef CC-SIGTOW)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SIGTOW](https://www.codechef.com/problems/SIGTOW)
- **Difficulty / Rating:** 1793
- **Tags:** codechef, greedy, prefix-suffix
- **Solution File:** `signalTowers.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Nearest Tower Dominance:** A signal from a tower at $j \le i$ reaches position $i$ at time $t$ iff $\max_{j \le k \le i} A_k \le t \cdot P$. Any tower farther to the left ($j' < j$) must pass through every barrier between $j$ and $i$ plus additional barriers, so its bottleneck strength is at least as large. Thus, only the **nearest tower to the left** and the **nearest tower to the right** can minimize the required strength for position $i$.
2. **Two-Pass Prefix/Suffix Maximum:**
   - Left-to-right pass maintains `curMax`, resetting to $0$ at every tower ($A_i = 0$) and taking $\max(\text{curMax}, A_i)$ at barriers (or $\infty$ before the first tower).
   - Right-to-left pass symmetrically computes the minimum strength needed from the nearest tower on the right.
3. **Time Calculation:** For minimum required strength $S_i = \min(L_i, R_i)$, the earliest integer time is $0$ if $S_i = 0$ and $\lceil S_i / P \rceil = \lfloor (S_i + P - 1) / P \rfloor$ otherwise.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ per test case ($O(\sum N)$ total) | Two linear scans over $A$. |
| **Space Complexity** | $O(N)$ | Typed `Int32Array` buffers for $A$ and required strength. |

---

## 4. Edge Cases & Boundary Conditions
- **Only one tower ($N = 1$):** $A_1 = 0$, answer is `0`.
- **No tower on one side:** Before the first tower (left pass) or after the last tower (right pass), the directional requirement is $\infty$; at least one tower exists so $\min(L_i, R_i)$ is always finite.
- **Large values:** $A_i, P \le 10^9 \implies A_i + P - 1 \le 2 \cdot 10^9$, safe in JS `Number` and `Int32Array` (`INF = 2e9 < 2^31 - 1`).
