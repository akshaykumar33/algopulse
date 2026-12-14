# Number Of Ways To Reconstruct A Tree (LeetCode LC-1719)

- **Platform / ID:** LeetCode [LC-1719](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/) (`Hard`)
- **Solution File:** `numberOfWaysToReconstructATree.js`

## Core Intuition
In a valid rooted tree, node $u$'s neighborhood in `pairs` is the set of its ancestors and descendants. Thus:
1. A root must have degree $m - 1$ (connected to all other $m - 1$ nodes).
2. Every non-root node $u$ must pick as parent $p$ a neighbor with minimal $\deg(p) \ge \deg(u)$.
3. Every neighbor of $u$ other than $p$ must also be a neighbor of $p$ ($N[u] \subseteq N[p]$).
4. If $\deg(p) = \deg(u)$ for any node, $p$ and $u$ have identical closed neighborhoods and can swap roles, yielding $\ge 2$ valid trees.

## Complexity
- **Time:** $O(m^2 + |\text{pairs}|)$ where $m \le 500$.
- **Space:** $O(m^2)$.
