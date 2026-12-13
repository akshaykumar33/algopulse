# Headquarters (Codeforces 183A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [183A](https://codeforces.com/problemset/problem/183/A)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, math
- **Solution File:** `headquarters.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Rotate coordinates by $45^\circ$: $u = x + y$, $v = x - y$. Each step changes $(u, v)$ by $(\pm 1, \pm 1)$:
  - `"UL"` / `"DR"` fix $\Delta v$ and allow $\Delta u \in \{-1, +1\}$.
  - `"UR"` / `"DL"` fix $\Delta u$ and allow $\Delta v \in \{-1, +1\}$.
  - `"ULDR"` allows both $\Delta u, \Delta v \in \{-1, +1\}$ independently.
- Since $u \equiv v \equiv n \pmod 2$ is automatically satisfied for any reachable $(u, v)$, the two axes decouple completely. If `a - 1` steps vary $u$ and `b - 1` steps vary $v$, there are `a * b` valid starting points.

## 3. Complexity
- **Time Complexity:** $O(n)$.
- **Space Complexity:** $O(1)$ auxiliary.
