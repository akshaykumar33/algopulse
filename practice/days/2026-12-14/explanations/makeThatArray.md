# Make that Array! (CodeChef CC-SWAPGAME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SWAPGAME](https://www.codechef.com/problems/SWAPGAME)
- **Difficulty / Rating:** 2323
- **Solution File:** `makeThatArray.js`

## 2. Core Intuition
Define the potential function $\Phi(A) = \sum_{k=1}^N k \cdot A_k$. Swapping adjacent elements $A_i$ and $A_{i+1}$ changes $\Phi(A)$ by $(i \cdot A_{i+1} + (i+1) \cdot A_i) - (i \cdot A_i + (i+1) \cdot A_{i+1}) = A_i - A_{i+1}$, which equals the exact points gained on that move. Thus every valid sequence of swaps from $A$ to $B$ yields the exact same total score $\Phi(B) - \Phi(A) = \sum_{k=1}^N k (B_k - A_k)$. Accumulate using `BigInt` chunks because intermediate sums can approach $1.25 \cdot 10^{16} > 2^{53}-1$.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.
