# Maximum Score of a Node Sequence (LeetCode LC-2242)

- **Platform / ID:** LeetCode [LC-2242](https://leetcode.com/problems/maximum-score-of-a-node-sequence/) (`Hard`)
- **Solution File:** `maximumScoreOfANodeSequence.js`

## Core Intuition
Any valid 4-node sequence $a - b - c - d$ is anchored by its middle edge $(b, c)$. For fixed $(b, c)$, we need the highest-scoring neighbor $a$ of $b$ ($a \neq c$) and highest-scoring neighbor $d$ of $c$ ($d \neq b, d \neq a$).

Keeping only the top 3 highest-scoring neighbors for every node guarantees that at least one valid choice remains even if up to two neighbors collide with $b, c,$ or the other endpoint. Checking up to $3 \times 3 = 9$ pairs per edge gives the exact optimum.

## Complexity
- **Time:** $O(n + m)$ where $m = |\text{edges}|$.
- **Space:** $O(n)$.
