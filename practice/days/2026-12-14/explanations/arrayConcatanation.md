# Array Concatanation (CodeChef CC-ARRCONCAT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ARRCONCAT](https://www.codechef.com/problems/ARRCONCAT)
- **Difficulty / Rating:** 2410
- **Solution File:** `arrayConcatanation.js`

## 2. Core Intuition
Let $n = a + b$ (even). In $B = A_1 + A_2 + \dots + A_n$, element $A[k]$ ($1$-indexed) appears in $A_i$ ($i \ge k$) at $1$-indexed position $i(i-1)/2 + k$. Since $(-1)^{i(i-1)/2}$ has period $4$ (`+1, -1, -1, +1`), every pair $(2j-1, 2j)$ sums to $0$. Because $n$ is even, the odd-minus-even position weight $w_k$ is $0$ for odd $k$, $+1$ for $k \equiv 2 \pmod 4$, and $-1$ for $k \equiv 0 \pmod 4$. Counting arrays with $b$ ones and total weight $0$ reduces to $\sum_{x} \binom{c_+}{x} \binom{c_-}{x} \binom{c_0}{b - 2x} \bmod (10^9+7)$, where $c_0 = n/2$, $c_+ = \lfloor (n+2)/4 \rfloor$, and $c_- = \lfloor n/4 \rfloor$.

## 3. Complexity
- **Time:** $O(\max(a+b))$ precomputation + $O(\min(n, b))$ per test case.
- **Space:** $O(\max(a+b))$.
