# Platforms (Codeforces 18B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [18B](https://codeforces.com/problemset/problem/18/B)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, math
- **Solution File:** `platforms.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Bob visits every multiple of $d$ in order until landing strictly outside all platforms $[(k-1)m, (k-1)m + l]$.
- Scanning platforms $k = 1 \dots n$, the first multiple of $d$ strictly greater than $R_k = (k-1)m + l$ is $x = (\lfloor R_k / d \rfloor + 1) d$.
- At the first $k$ where either $k = n$ or $x < k m$, Bob lands in the gap after platform $k$ (or past the final platform) at coordinate $x$.

## 3. Complexity
- **Time Complexity:** $O(n)$
- **Space Complexity:** $O(1)$
