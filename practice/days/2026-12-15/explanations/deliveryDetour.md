# Delivery Detour (CodeChef CC-DEDET)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DEDET](https://www.codechef.com/problems/DEDET)
- **Difficulty / Rating:** 1250
- **Tags:** codechef
- **Solution File:** `deliveryDetour.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
On an $n \times n$ grid ($n \ge 2$) with one blocked cell $B$, the shortest path equals the Manhattan distance $|s_x - e_x| + |s_y - e_y|$ unless $S, B, E$ lie in the same row or column with $B$ strictly between $S$ and $E$, in which case stepping $1$ unit sideways around $B$ costs $+2$ moves.

## 3. Complexity
- **Time:** $O(1)$ per test case.
- **Space:** $O(1)$.
