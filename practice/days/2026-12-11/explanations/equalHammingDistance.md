# Equal Hamming Distance (CodeChef CC-EQUALHAMMING)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-EQUALHAMMING](https://www.codechef.com/problems/EQUALHAMMING)
- **Rating:** 1873
- **Solution File:** `equalHammingDistance.js`

## 2. Core Intuition & Algorithm
Let $d$ be the number of indices $i$ where $A_i \neq B_i$, and $s = N - d$ be the number of indices where $A_i = B_i$.

- At any index with $A_i = B_i$, setting $C_i = 0$ or $C_i = 1$ contributes identically to both $H(A, C)$ and $H(B, C)$, giving $2^s$ choices.
- At any index with $A_i \neq B_i$, setting $C_i = A_i$ increments $H(B, C)$ by 1, while setting $C_i = B_i$ increments $H(A, C)$ by 1. To achieve $H(A, C) = H(B, C)$, exactly half of these $d$ positions must match $A$ and the other half must match $B$.

Thus, if $d$ is odd the answer is `0`; otherwise the answer is:
$$2^s \cdot \binom{d}{d/2} \pmod{10^9 + 7}$$

Factorials, modular inverse factorials, and powers of $2$ up to $2 \cdot 10^5$ are precomputed once globally using `BigInt` modular arithmetic.

## 3. Complexity
- **Time Complexity:** $O(\text{MAXN})$ precomputation + $O(N)$ per test case.
- **Space Complexity:** $O(\text{MAXN})$ auxiliary.
