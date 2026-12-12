# Grid Construction (Odd) (CodeChef CC-GRIDODD)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-GRIDODD](https://www.codechef.com/problems/GRIDODD)
- **Difficulty / Rating:** 1840
- **Tags:** codechef, constructive, math
- **Solution File:** `gridConstructionOdd.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Cyclic Latin Square:** Take any permutation `perm[0..N-1]` of $\{1..N\}$ and set $A_{i, j} = \text{perm}[(i + j) \bmod N]$. Every row and every column is a permutation of $1..N$, so every pair of adjacent rows and every pair of adjacent columns sums to $2S = N(N + 1)$, where $S = N(N+1)/2$.
2. **Main Diagonal Sum $S_1$:** Along $i = j$, $(i + i) \bmod N = 2i \bmod N$. Because $N$ is **odd**, $\gcd(2, N) = 1$, so $2i \bmod N$ visits every index $0..N-1$ once, giving $S_1 = S$.
3. **Anti-Diagonal Sum $S_2$:** Along $j = N - 1 - i$, $(i + j) \bmod N = N - 1$, so every anti-diagonal cell equals `perm[N - 1]`. Setting `perm[N - 1] = (N + 1) / 2` forces $S_2 = N \cdot \frac{N + 1}{2} = S$, yielding $S_1 + S_2 = 2S$.

```mermaid
flowchart TD
    A[Build perm 0..N-1 with perm N-1 = N+1 / 2] --> B[Fill A i,j = perm i+j mod N]
    B --> C[Each row/col = S, S1 = S via gcd 2,N = 1, S2 = N*mid = S]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | Outputs $N \times N$ matrix ($\sum N \le 500$). |
| **Space Complexity** | $O(N)$ | Row buffer of size $N$. |

## 4. Edge Cases & Boundary Conditions
- **$N = 3$:** `perm = [1, 3, 2]` (or `[1, 3, 2]`/`[1, 3, 2]` cyclic shifts) gives valid grid matching sample constraints.
- **Odd $N$:** $\gcd(2, N) = 1$ holds for all odd $N$.
