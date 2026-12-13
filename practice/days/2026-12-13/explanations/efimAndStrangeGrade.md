# Efim and Strange Grade (Codeforces 718A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [718A](https://codeforces.com/problemset/problem/718/A)
- **Difficulty / Rating:** 1700
- **Tags:** dp, implementation, math
- **Solution File:** `efimAndStrangeGrade.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Rounding at a position whose next digit is $< 5$ only truncates digits and strictly decreases the number, so we only ever round to a position whose following digit is $\ge 5$.
- Rounding at an earlier fractional digit $\ge 5$ dominates any rounding further to the right: find the **leftmost** fractional digit $\ge 5$ at index $k$.
- If none exists, output the original grade unchanged. Otherwise spend 1 second to round at $k - 1$; because all digits before $k$ are $\le 4$, incrementing $k - 1$ never carries unless $k = 0$ (which increments the integer part and terminates). If the incremented digit becomes $5$ and $t > 0$, cascade leftwards.

## 3. Complexity
- **Time Complexity:** $O(n)$.
- **Space Complexity:** $O(n)$.
