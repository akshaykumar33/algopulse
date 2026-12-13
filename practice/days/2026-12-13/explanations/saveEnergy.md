# Save Energy! (Codeforces 936A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [936A](https://codeforces.com/problemset/problem/936/A)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, implementation, math
- **Solution File:** `saveEnergy.js`

## 2. Core Intuition & Algorithm
Each cycle has length $P = \lceil k/d \rceil \cdot d$, with $k$ minutes ON (rate $2/(2t)$) and $P-k$ minutes OFF (rate $1/(2t)$). Scaling progress by $2t$ into `BigInt` makes total progress per cycle $P + k$ and target $2t$, giving exact integer or `.5` output with zero floating-point precision loss.

## 3. Complexity
- **Time:** $O(1)$
- **Space:** $O(1)$

## 4. Edge Cases & Numeric Safety
- $k, d, t$ up to $10^{18}$ exceed IEEE-754 integer precision (`9e15`); `BigInt` avoids all precision error.
