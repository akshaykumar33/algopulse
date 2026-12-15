# Slow Start (CodeChef CC-SLOWSTART)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SLOWSTART](https://www.codechef.com/problems/SLOWSTART)
- **Difficulty / Rating:** 1031
- **Tags:** codechef
- **Solution File:** `slowStart.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
The first $5$ turns deal $X/2$ damage each (up to $5X/2$ total). If $H \le 5X/2$, $\lceil H / (X/2) \rceil$ turns suffice; otherwise $5 + \lceil (H - 5X/2) / X \rceil$ turns are needed.

## 3. Complexity
- **Time:** $O(1)$ per test case.
- **Space:** $O(1)$.
