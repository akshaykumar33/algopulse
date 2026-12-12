# [CC-GAMEOFPILES2 — Game of Piles Version 2](https://www.codechef.com/problems/GAMEOFPILES2)

**Platform:** CodeChef | **Rating / Difficulty:** 1905 | **Tags:** codechef

## 1. Intuition & Core Invariant
The game ends when $2$ piles reach $0$. Let $c_1, c_2$ be the counts of piles of size $1$ and $2$, and $S = \sum A_i$. If $N = 2$ or $c_1 = 0$, players avoid creating a second empty pile until forced, so total moves parity equals $S \bmod 2$. If $c_1 \ge 2$, nobody can empty a $1$-pile while any pile $\ge 2$ remains, reducing all piles to $1$ in $S - N$ moves.

## 2. Algorithm Walkthrough
1. If $N = 2$ or $c_1 = 0$: Chef wins iff $S$ is odd.
2. If $c_1 \ge 2$: Chef wins iff $(S - N)$ is odd.
3. If $c_1 = 1$: if $S$ is odd Chef takes the $1$-pile and wins; if $S$ is even Chef wins iff $c_2 \ge 1$ and $N$ is odd (reducing $2 \to 1$ to enter the losing $c_1 = 2$ parity for Chefina).

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See [gameOfPilesVersion2.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/gameOfPilesVersion2.js).
