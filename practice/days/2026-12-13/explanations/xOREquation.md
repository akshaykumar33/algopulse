# XOR Equation (Codeforces 627A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [627A](https://codeforces.com/problemset/problem/627/A)
- **Difficulty / Rating:** 1700
- **Tags:** dp, math
- **Solution File:** `xOREquation.js`

## 2. Core Intuition & Algorithm
Using $a + b = (a \oplus b) + 2(a \,\&\, b)$, we require $s \ge x$, $s - x$ even, and $c = (s-x)/2$ disjoint in bits from $x$ (`(c & x) === 0n`). Each bit set in $x$ gives 2 choices for $(a_i, b_i)$, yielding $2^{\text{popcount}(x)}$ non-negative pairs; subtract 2 when $s = x$ to exclude $(0, s)$ and $(s, 0)$.

## 3. Complexity
- **Time:** $O(\log x)$
- **Space:** $O(1)$

## 4. Edge Cases & Numeric Safety
- Up to $10^{12}$ requires `BigInt` bitwise operations (`&`, `>>`, `<<`), since JS 32-bit bitwise ops truncate above $2^{31}-1$.
