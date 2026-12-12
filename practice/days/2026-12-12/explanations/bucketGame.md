# Bucket Game (CodeChef CC-BGME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-BGME](https://www.codechef.com/problems/BGME)
- **Difficulty / Rating:** 1802
- **Tags:** codechef, game-theory, parity
- **Solution File:** `bucketGame.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Size-1 Buckets:** Let $c_1$ be the number of buckets with $A_i = 1$ and $m = N - c_1$ be the number of buckets with $A_i \ge 2$. Optimal play greedily claims size-1 buckets alternately: Alice scores $\lceil c_1 / 2 \rceil$ and Bob scores $\lfloor c_1 / 2 \rfloor$, leaving turn parity `turn = c1 & 1` ($0$ for Alice, $1$ for Bob).
2. **All-$\ge 2$ Endgame Parity:** In the remaining $m$ buckets, define $E = \sum_{A_i \ge 2} (A_i - 2)$. Reducing a bucket of size $2$ to $1$ immediately gifts $1$ point to the opponent while keeping the turn on the same player; reducing a bucket of size $\ge 3$ flips both the parity of $E$ and the turn.
3. **Winner of All $m$ Endgame Points:** If $E$ is odd, the player moving first in the all-$\ge 2$ phase wins all $m$ points; if $E$ is even, the other player wins all $m$ points.

```mermaid
flowchart TD
    A[Count c1 buckets of size 1, m buckets >= 2, and E mod 2] --> B[Split c1 points: Alice ceil, Bob floor]
    B --> C{m > 0?}
    C -- Yes --> D[Winner of m points = E odd ? turn : 1 - turn]
    C -- No --> E[Compare Alice and Bob points]
    D --> E
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Single scan tracking $c_1$, $m$, and `ePar`. |
| **Space Complexity** | $O(1)$ auxiliary | Only parity XOR and integer counters used. |

## 4. Edge Cases & Boundary Conditions
- **Large $A_i \le 10^9$:** Only $(A_i - 2) \bmod 2$ is needed, avoiding any overflow.
- **No $\ge 2$ Buckets ($m = 0$):** Alice wins iff $c_1$ is odd; Draw iff $c_1$ is even.
