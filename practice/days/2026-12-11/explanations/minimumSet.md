# Minimum Set (CodeChef CC-MINSET)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MINSET](https://www.codechef.com/problems/MINSET)
- **Rating:** 1837
- **Solution File:** `minimumSet.js`

## 2. Core Intuition & Algorithm
A set $S$ of allowed swaps $(A_i, B_i)$ can sort every permutation of $\{1, \dots, N\}$ if and only if the undirected graph with vertices $\{1, \dots, N\}$ and edges $S$ is connected (since any spanning tree generates all transpositions). Minimizing $\sum (A_i \oplus B_i)$ is therefore the Minimum Spanning Tree (MST) weight of the complete graph on $\{1, \dots, N\}$ with edge weights $u \oplus v$.

Let $g(N)$ be the XOR-MST weight on $\{0, 1, \dots, N\}$ (including `0`):
- Adding vertex $x \ge 1$ to $\{0, \dots, x-1\}$ connects $x$ to $x - \text{lowbit}(x) = x \oplus \text{lowbit}(x) < x$ with minimal XOR $\text{lowbit}(x) = x \ \& \ -x$:
  $$g(N) = \sum_{x=1}^{N} (x \ \& \ -x) = \sum_{b=0}^{\lfloor \log_2 N \rfloor} 2^b \left\lfloor \frac{N + 2^b}{2^{b+1}} \right\rfloor$$
- Excluding `0` leaves $\{1, \dots, N\}$:
  - When $N = 2^k$, vertex $2^k$ has no `0` to connect to and instead connects to `1` with cost $2^k + 1$, giving $f(2^k) = g(2^k)$.
  - Otherwise, vertex `0` in $\{0, \dots, N\}$ only contributes the leaf edge $(0, 1)$ of weight `1`, so $f(N) = g(N) - 1$.

Computing the bit-sum with `BigInt` handles $N \le 10^9$ without 32-bit shift overflow.

## 3. Complexity
- **Time Complexity:** $O(\log N)$ per test case.
- **Space Complexity:** $O(1)$.
