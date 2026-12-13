# Superhero Battle (Codeforces 1141E)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1141E](https://codeforces.com/problemset/problem/1141/E)
- **Difficulty / Rating:** 1700
- **Tags:** math
- **Solution File:** `superheroBattle.js`

## 2. Core Intuition & Algorithm
Compute prefix sums $p_i$ of one round and the minimum prefix $minPref$ and round sum $S$. If $H + p_i \le 0$ during round 1, return $i$. Otherwise if $S \ge 0$, HP never drops below $H + minPref > 0$, so return `-1`. If $S < 0$, compute full rounds $k = \lceil (H + minPref) / (-S) \rceil$ using `BigInt`, then simulate one final partial round.

## 3. Complexity
- **Time:** $O(n)$
- **Space:** $O(n)$ (`Int32Array`)

## 4. Edge Cases & Numeric Safety
- Total minutes $k \cdot n$ can reach $2 \cdot 10^{17} > 2^{53}-1$, requiring `BigInt`.
