# Number of Ways to Paint N × 3 Grid (LeetCode LC-1411)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1411](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `numberOfWaysToPaintN3Grid.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Every valid row of 3 cells with 3 colors falls into one of two symmetry classes: `ABA` (two colors, 6 patterns) or `ABC` (three distinct colors, 6 patterns).
2. Each `ABA` row transitions to `3` valid `ABA` rows and `2` valid `ABC` rows; each `ABC` row transitions to `2` valid `ABA` rows and `2` valid `ABC` rows.
3. Iterating this 2-state recurrence from row $2$ to $n$ modulo $10^9 + 7$ computes the exact count in $O(1)$ memory.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(1)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Base case $n = 1$ (`6 + 6 = 12`).
- Maximum $n = 5000$ (`30228214`).
- Linear combination coefficients `3 * aba + 2 * abc <= 5 * 10^9`, exact in JS `Number` before `% MOD`.

---

## 5. Implementation Reference
- Solution: [`numberOfWaysToPaintN3Grid.js`](../solutions/numberOfWaysToPaintN3Grid.js)
- Tests: [`numberOfWaysToPaintN3Grid.json`](../tests/numberOfWaysToPaintN3Grid.json)
