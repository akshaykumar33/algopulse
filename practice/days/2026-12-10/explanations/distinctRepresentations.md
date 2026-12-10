# Distinct Representations (CodeChef CC-DIREP)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DIREP](https://www.codechef.com/problems/DIREP)
- **Difficulty / Rating:** 1922
- **Tags:** codechef, strings, dp, combinatorics
- **Solution File:** `distinctRepresentations.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Difference-String Transform:** Define the binary difference array $T$ of length $N-1$ by $T_i = [S_i \neq S_{i+1}]$.
   - Both operations (`0101 -> 0011` and `1010 -> 1100`) correspond to finding a substring `111` in $T$ and replacing it with `010`, leaving $S_1$ and all other entries of $T$ unchanged.
   - Because $S_1$ is invariant, distinct reachable strings $S'$ correspond bijectively to distinct reachable strings $T'$.
2. **Independence of `1`-Runs:** Existing `0`s in $T$ never turn into `1`s, so maximal contiguous blocks of `1`s in $T$ evolve independently. Total count is $\prod_j f(L_j) \bmod 998244353$.
3. **Bijection to Disjoint 3-Blocks:** Replacing `111 -> 010` prevents the middle `1` and both flanking `0`s from ever participating in another `111`. Scanning left to right uniquely recovers every `010` block from the resulting string, so $f(L)$ equals the number of ways to place disjoint blocks of length $3$ in $\{1, \dots, L\}$:
   $$f(0) = f(1) = f(2) = 1, \quad f(L) = f(L-1) + f(L-3)$$

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(\max N + \sum N)$ | Precompute `dp` table once, then single pass per string. |
| **Space Complexity** | $O(\max N)$ | Single `Int32Array` of size $2 \cdot 10^5$. |

---

## 4. Edge Cases & Boundary Conditions
- **$N < 4$:** No operations possible; all `1`-runs have length $\le 2$, giving `1`.
- **Safe Modular Multiplication:** Uses 15-bit split multiplication so products stay well under $2^{53}-1$.
