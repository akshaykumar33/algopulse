# Periodic integer number (Codeforces 1219C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1219C](https://codeforces.com/problemset/problem/1219/C)
- **Difficulty / Rating:** 1700
- **Tags:** implementation, strings
- **Solution File:** `periodicIntegerNumber.js`

## 2. Core Intuition & Algorithm
If $|A|$ is not divisible by $L$, output the smallest periodic number of length $(\lfloor |A|/L \rfloor + 1) L$ (`10...0` repeated). Otherwise test repeating $A[0..L-1]$; if not strictly greater than $A$, increment the $L$-digit prefix by 1 (wrapping `99...9` to `10...0` with one extra period).

## 3. Complexity
- **Time:** $O(|A|)$
- **Space:** $O(|A|)$

## 4. Edge Cases & Numeric Safety
- $|A|$ up to $10^5$ digits; all-9s input wraps to length $|A| + L$.
