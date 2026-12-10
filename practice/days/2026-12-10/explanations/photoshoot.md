# Photoshoot (CodeChef CC-PHOTOSHT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-PHOTOSHT](https://www.codechef.com/problems/PHOTOSHT)
- **Difficulty / Rating:** 1712
- **Tags:** codechef, constructive, greedy
- **Solution File:** `photoshoot.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Boundary Pair Forcing:** At position $1$, there are $0$ students to the left, so at most $1$ taller student can stand to its right $\implies P_1 \in \{N, N-1\}$. Symmetrically, at position $N$, there are $0$ students to the right $\implies P_N \in \{N, N-1\}$. Thus $\{P_1, P_N\} = \{N, N-1\}$.
2. **Outside-In Induction:** Removing $P_1$ and $P_N$ subtracts exactly $1$ from both the left taller count and the right taller count of every remaining student in positions $2 \dots N-1$. By induction, each symmetric pair $(l, r) = (1+k, N-k)$ must receive $\{N - 2k, N - 2k - 1\}$, and for odd $N$ the center position must receive $1$.
3. **Checking Fussy Students:** For each pair $(l, r)$, verify any nonzero $A_l, A_r$ belong to `{hi, lo}` and orient `(hi, lo)` or `(lo, hi)` accordingly.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ per test case ($O(\sum N)$ total) | Single two-pointer pass from ends to center. |
| **Space Complexity** | $O(N)$ | Typed `Int32Array` buffers for $A$ and result. |

---

## 4. Edge Cases & Boundary Conditions
- **$N = 1$:** Center position must be `1` (valid if $A_1 \in \{0, 1\}$, else `-1`).
- **Odd $N$ with $A_{\text{mid}} > 1$:** Immediately `-1`.
- **Distinctness of positive $A_i$:** Guaranteed by input constraints, so $A_l$ and $A_r$ cannot both demand the same value.
