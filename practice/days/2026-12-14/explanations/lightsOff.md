# Lights Off (CC-E2)

- **Link:** [E2](https://www.codechef.com/problems/E2)
- **Core Insight:** Fixing the first row's presses $r_0 \in \{0, 1\}^n$ uniquely forces rows $2 \dots n$ to clear all remaining lights above them. By linearity over $GF(2)$, the resulting final row is $F(r_0) = F(0) \oplus \bigoplus_{j} x_j \Delta_j$.
- **Algorithm:** Simulate chasing the board with $r_0 = 0$ and each unit vector $1 \ll j$, solve the $n \times n$ bitmask linear system over $GF(2)$ with Gaussian elimination, then replay the chase with the solved $r_0$ ($\le n^2 \le 900 \le 5000$ presses).
- **Complexity:** $O(n^3)$ time per test case ($n \le 30$), $O(n)$ space.
