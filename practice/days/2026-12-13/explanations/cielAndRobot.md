# Ciel and Robot (Codeforces 321A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [321A](https://codeforces.com/problemset/problem/321/A)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, implementation, math
- **Solution File:** `cielAndRobot.js`

## 2. Core Intuition & Algorithm
After $c \ge 0$ full command cycles and $i$ steps ($0 \le i < |s|$), position is $(px_i + c \cdot dx, py_i + c \cdot dy)$. For each prefix $(px_i, py_i)$, solve for integer $c \ge 0$ handling $dx = 0$ and/or $dy = 0$ separately.

## 3. Complexity
- **Time:** $O(|s|)$
- **Space:** $O(|s|)$

## 4. Edge Cases & Numeric Safety
- Target $(0,0)$ reached at $c=0, i=0$; zero total cycle displacement $(dx, dy) = (0,0)$.
