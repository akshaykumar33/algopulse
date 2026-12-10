# GCD Duel (CodeChef CC-GCDDUEL)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-GCDDUEL](https://www.codechef.com/problems/GCDDUEL)
- **Difficulty / Rating:** 1647
- **Tags:** codechef, game-theory, number-theory, bitmask-dp
- **Solution File:** `gCDDuel.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Exact Move Condition:** Choosing $x \in [1, K]$ legally turns $A_i \to 1$ while leaving all other $A_j$ unchanged iff $\text{lcm}_{j \neq i}(A_j) \mid x$ and $\gcd(A_i, x) = 1$. Equivalently, $\gcd(A_i, \text{lcm}_{j \neq i}(A_j)) = 1$ and $\text{lcm}_{j \neq i}(A_j) \le K$ (taking $x = \text{lcm}_{j \neq i}(A_j)$).
2. **Deadlocked Elements:** If any two distinct indices $i \neq j$ satisfy $\gcd(A_i, A_j) > 1$, neither element can ever be turned into $1$ in any line of play. Thus they remain permanently fixed with combined LCM $L_{\text{dead}}$.
3. **Tiny Active Set ($|P| \le 8$):** Every remaining element $> 1$ in $P$ is pairwise coprime to all other elements. If $|P| \ge 9$, removing any single element leaves at least $8$ pairwise coprime integers $\ge 2$, whose product is at least $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13\cdot 17\cdot 19 = 9{,}699{,}690 > 10^6 \ge K$, so no move is legal (`Bob`). Otherwise $|P| \le 8$, and exact bitmask game DP over $2^{|P|} \le 256$ states solves the game.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N^2 + 2^8 \cdot 8^2)$ per test case ($\sum N^2 \le 4 \cdot 10^6$) | Pairwise GCD check to identify deadlocked elements plus constant-size DP. |
| **Space Complexity** | $O(N)$ | Typed arrays for $A$, `dead`, and 256-state `dp`. |

---

## 4. Edge Cases & Boundary Conditions
- **$A_i = 1$ initially:** Already $1$, cannot be changed to $1$, contributes $1$ to LCM.
- **$L_{\text{dead}} > K$:** Even without active elements, no move is feasible $\implies$ `Bob`.
- **Overflow prevention:** LCM and products are capped at `K + 1` at every step (intermediate products $\le 10^{12} \ll 2^{53}-1$).
