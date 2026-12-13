# Iterated Linear Function (Codeforces 678D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [678D](https://codeforces.com/problemset/problem/678/D)
- **Difficulty / Rating:** 1700
- **Tags:** math, number theory
- **Solution File:** `iteratedLinearFunction.js`

## 2. Core Intuition & Algorithm
Closed form: $g^{(n)}(x) = A^n x + B \sum_{i=0}^{n-1} A^i \pmod{10^9+7}$. Handle $A = 1$ separately as $(x + (n \bmod M) B) \bmod M$; for $A > 1$, use `BigInt` modular exponentiation and Fermat inverse of $(A-1)$.

## 3. Complexity
- **Time:** $O(\log n + \log M)$
- **Space:** $O(1)$

## 4. Edge Cases & Numeric Safety
- $A = 1$ avoids division by zero; $n \le 10^{18}$ and products modulo $10^9+7$ require `BigInt`.
