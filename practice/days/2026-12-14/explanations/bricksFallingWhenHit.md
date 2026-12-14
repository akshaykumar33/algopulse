# Bricks Falling When Hit (LeetCode LC-803)

- **Platform / ID:** LeetCode [LC-803](https://leetcode.com/problems/bricks-falling-when-hit/) (`Hard`)
- **Solution File:** `bricksFallingWhenHit.js`

## Core Intuition
Apply all hits first to obtain the final surviving grid, then process hits in reverse using Disjoint Set Union (DSU) with a virtual `TOP` node (`m * n`) connected to all row-0 bricks.

When restoring a brick that existed before `hits[i]`, union it with `TOP` (if row 0) and adjacent `1` cells. The number of bricks that fell on `hits[i]` equals $\max(0, \text{size}(\text{TOP})_{\text{after}} - \text{size}(\text{TOP})_{\text{before}} - 1)$.

## Complexity
- **Time:** $O((m \cdot n + |\text{hits}|)\,\alpha(mn))$.
- **Space:** $O(m \cdot n)$.
