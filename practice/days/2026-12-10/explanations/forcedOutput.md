# Forced Output (CodeChef CC-YNOUTPUT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-YNOUTPUT](https://www.codechef.com/problems/YNOUTPUT)
- **Difficulty / Rating:** 1901
- **Tags:** codechef, ad-hoc, self-reference
- **Solution File:** `forcedOutput.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Fixed-Point Equation:** Let $C_i \in \{\text{YES}, \text{NO}\}^T$ be the $i$-th candidate vector ($0 \le i < T$) and $O \in \{\text{YES}, \text{NO}\}^T$ be our output vector. The requirement states that for every $j$:
   $$O_j = \text{YES} \iff C_j = O$$
2. **Candidate Verification:**
   - If $O$ contains at least one `YES` (say at index $i$), then $O$ must equal $C_i$. Thus we test each $C_i$: it is consistent iff for all $j$, `(C[i][j] === YES) === (C[i] === C[j])`.
   - If no $C_i$ is consistent, the unique valid output must be all `NO`s.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(T^3)$ worst-case ($T \le 100$) | Comparing pairs of length-$T$ vectors across $T$ candidates ($\le 10^6$ ops). |
| **Space Complexity** | $O(T^2)$ | Storing $T$ boolean rows of length $T$. |

---

## 4. Edge Cases & Boundary Conditions
- **All-`NO` output:** Occurs when no candidate $C_i$ matches itself consistently (and none of $C_i$ is all-`NO`).
- **Tight time limit (0.3s):** `Uint8Array` comparisons keep execution under 5ms.
