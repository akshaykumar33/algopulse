# Red-Green Tower (CodeChef CC-RGTWR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-RGTWR](https://www.codechef.com/problems/RGTWR)
- **Solution File:** `redGreenTower.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
A tower of height $H$ uses $S = \frac{H(H+1)}{2}$ total blocks. Every integer $x \in [0, S]$ can be written as a subset sum of $\{1, 2, \ldots, H\}$, so the maximum height is the largest $H$ with $\frac{H(H+1)}{2} \le R + G$.
1. **Subset-Sum DP:** Let $dp[x]$ be the number of subsets of $\{1, 2, \ldots, H\}$ summing to $x$ (representing the red levels). Iterate $k = 1..H$ and update $dp[x] \gets (dp[x] + dp[x - k]) \bmod (10^9 + 7)$ backwards from $\min(R, k(k+1)/2)$ down to $k$.
2. **Valid Range:** A subset of sum $x$ uses $x$ red blocks and $S - x$ green blocks, valid iff $\max(0, S - G) \le x \le \min(R, S)$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(H \cdot R)$ where $H \le 893$ and $R \le 2 \cdot 10^5$.
- **Space Complexity:** $O(R)$ using `Int32Array` (since $dp[x] + dp[x-k] < 2 \cdot 10^9 + 14 < 2^{31}$).

---

## 4. Edge Cases & Boundary Conditions
- $R = 0$ or $G = 0$: only $x = 0$ or $x = S$ is valid, yielding $1$ way.
- Single test case format (`R G`).
- Unused leftover blocks are permitted; only $R + G \ge S$ matters for $H$.

---

## 5. Reference Implementation
`solutions/redGreenTower.js`
