# Incremental Game (CodeChef CC-INCGAME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-INCGAME](https://www.codechef.com/problems/INCGAME)
- **Difficulty / Rating:** 1227
- **Tags:** codechef
- **Solution File:** `incrementalGame.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Since $X, Y, K \le 20$, the post-first-turn game state $(x, y, \text{prev})$ has at most $21^3$ states. Precompute exact minimax win/loss states with DP (`win[x][y][prev] = 1` iff some move $m > \text{prev}$ leads to a losing state), then check whether Alice has any first move $1 \le m \le K$ leading to a losing state for Bob.

## 3. Complexity
- **Time:** $O(M^4)$ precomputation ($M = 20$) and $O(K)$ per test case.
- **Space:** $O(M^3)$.
