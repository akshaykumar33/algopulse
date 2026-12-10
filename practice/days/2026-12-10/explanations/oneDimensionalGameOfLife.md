# One Dimensional Game of Life (CodeChef CC-LIFE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-LIFE](https://www.codechef.com/problems/LIFE)
- **Difficulty / Rating:** 1902
- **Tags:** codechef, math, linear-algebra-gf2
- **Solution File:** `oneDimensionalGameOfLife.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Linearity over $\mathbb{F}_2$:** Cell $i$ toggles its state iff it has **exactly one** living neighbor among cells $(i-1)\bmod N$ and $(i+1)\bmod N$, which is equivalent to $x_{i-1} \oplus x_{i+1} = 1$. Therefore, for $N \ge 3$, the transition from preceding state $x$ to given state $y$ is:
   $$y_i = x_{(i-1)\bmod N} \oplus x_i \oplus x_{(i+1)\bmod N}$$
2. **4-State Seed Enumeration:** Rearranging gives the recurrence:
   $$x_{i+1} = y_i \oplus x_i \oplus x_{i-1} \quad (1 \le i \le N-2)$$
   Fixing $(x_0, x_1) \in \{0, 1\}^2$ (4 possibilities) uniquely determines $x_2, \dots, x_{N-1}$.
3. **Wrap-around Verification:** Each candidate is valid iff the two cyclic boundary equations hold at $i = N-1$ and $i = 0$. Count valid candidates: `0` $\to$ `No solution`, `1` $\to$ output $x$, $\ge 2$ $\to$ `Multiple solutions`.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ per test case | 4 constant-factor linear simulations of length $N$. |
| **Space Complexity** | $O(N)$ | `Uint8Array` of size $N$. |

---

## 4. Edge Cases & Boundary Conditions
- **$N$ divisible by $3$:** All-$0$ state `000` yields 4 valid predecessors (`000`, `011`, `101`, `110`) $\to$ `Multiple solutions`. Unbalanced parity sums modulo $3$ yield `No solution`.
- **$N \le 2$:** Handled cleanly as degenerate ring sizes.
