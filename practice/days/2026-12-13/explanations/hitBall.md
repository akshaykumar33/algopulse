# Hit Ball (Codeforces 203D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [203D](https://codeforces.com/problemset/problem/203/D)
- **Difficulty / Rating:** 1700
- **Tags:** geometry, implementation, math
- **Solution File:** `hitBall.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- By the reflection (unfolding) principle, elastic reflections off the walls ($x = 0, x = a$) and floor/ceiling ($z = 0, z = b$) decouple cleanly from motion along $y$.
- Since $v_y < 0$, the ball reaches $y = 0$ at exact time $t = m / (-v_y)$.
- Unfolded coordinates at time $t$ are $x(t) = a/2 + v_x t$ and $z(t) = v_z t$. Folding any coordinate $u$ into $[0, L]$ via period $2L$ gives $r = ((u \bmod 2L) + 2L) \bmod 2L$, reflected as $2L - r$ if $r > L$.
- Using exact integer numerators over a common denominator avoids floating-point boundary precision issues.

## 3. Complexity
- **Time Complexity:** $O(1)$.
- **Space Complexity:** $O(1)$.
