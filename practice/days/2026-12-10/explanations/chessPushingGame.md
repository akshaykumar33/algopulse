# Chess Pushing Game (CodeChef CC-CHESSGM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CHESSGM](https://www.codechef.com/problems/CHESSGM)
- **Difficulty / Rating:** 1892
- **Solution File:** `chessPushingGame.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Let the first coordinates of pawns $0, 1, 2$ be $x_0, x_1, x_2$.
1. **State Compression:** Only the adjacent gaps $a = x_0 - x_1$ and $b = x_1 - x_2$ matter for validity: $0 \le a \le D$ and $0 \le b \le D$. That gives at most $(D + 1)^2 \le 64$ states.
2. **Parity / Modulo-3 Partition:** Notice $x_0 + x_1 + x_2 = K$ after $K$ moves, and $x_0 + x_1 + x_2 = 3x_2 + a + 2b$. Every move increases $a + 2b \pmod 3$ by $1$:
   - Move pawn $0$: $(a+1, b) \implies (a+2b) + 1 \pmod 3$
   - Move pawn $1$: $(a-1, b+1) \implies (a+2b) + 1 \pmod 3$
   - Move pawn $2$: $(a, b-1) \implies (a+2b) - 2 \equiv (a+2b) + 1 \pmod 3$.
   Thus $K$ must be divisible by $3$, and taking $M^3$ restricts transitions strictly to the $\le 22$ states with $(a + 2b) \equiv 0 \pmod 3$.
3. **Matrix Exponentiation:** Compute $M^3$ directly via 3-step paths from each valid state and raise it to $K / 3$ modulo $10^9 + 7$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(S^3 \log K)$ where $S \le 22$ is the number of modulo-3 valid states ($S \approx (D+1)^2 / 3$).
- **Space Complexity:** $O(S^2)$ for the $22 \times 22$ `BigInt` transition matrix.

---

## 4. Edge Cases & Boundary Conditions
- $K = 0$: $1$ valid sequence (no moves, all pawns already at coordinate $0$).
- $K \bmod 3 \neq 0$: immediately $0$.
- $D = 0, K > 0$: no valid first move exists, so $0$.
- Modulo $10^9 + 7$ products can reach $10^{18}$, handled cleanly with `BigInt`.

---

## 5. Reference Implementation
`solutions/chessPushingGame.js`
