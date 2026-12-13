# About Bacteria (Codeforces 198A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [198A](https://codeforces.com/problemset/problem/198/A)
- **Difficulty / Rating:** 1700
- **Tags:** implementation, math
- **Solution File:** `aboutBacteria.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Intuition
Since $f(x) = kx + b$ is strictly increasing, starting from $1$ gives a strictly increasing sequence $x_0 = 1, x_1, \dots, x_n = z$. If $x_j \le t < x_{j+1}$ for $j \le n$, then applying $n - j$ steps to $t$ yields $f^{n-j}(t) \ge x_n = z$, whereas $n - j - 1$ steps falls strictly short of $z$. Wait-free for $k = 1$ via closed form $j = \min(n, \lfloor(t - 1)/b\rfloor)$ and $O(\log t)$ steps for $k \ge 2$.

## 3. Complexity
- **Time:** $O(\log_k t)$ ($O(1)$ when $k = 1$)
- **Space:** $O(1)$
