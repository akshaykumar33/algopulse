# Task Times (CodeChef CC-TASKTIME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-TASKTIME](https://www.codechef.com/problems/TASKTIME)
- **Difficulty / Rating:** 2341
- **Solution File:** `taskTimes.js`

## 2. Core Intuition
Within each subject $c$, topics should always be picked in ascending order of time $t_1 \le t_2 \le t_3 \le \dots$ to maximize $\lceil x_c / 2 \rceil$. The marginal time costs to gain the $1$st, $2$nd, $3$rd, $\dots$ mark from subject $c$ are $t_1$, $t_2 + t_3$, $t_4 + t_5$, $\dots$. Since $T_i \ge 1$, these marginal costs are strictly increasing within each subject, so pooling all marginal costs across all subjects, sorting ascending, and greedily taking the cheapest prefix within budget $K$ automatically respects prefix order inside every subject.

## 3. Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N + M)$.
