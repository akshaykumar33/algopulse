# Xor Scheduler (CodeChef CC-XORSCHED)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-XORSCHED](https://www.codechef.com/problems/XORSCHED)
- **Rating:** 1856
- **Solution File:** `xorScheduler.js`

## 2. Core Intuition & Algorithm
All arrival times $i \oplus X$ are distinct, so FCFS executes processes in strictly increasing order of arrival time.

Decompose $[0, N + 1)$ into $\le 31$ disjoint dyadic power-of-2 intervals $I_t$ of size $2^{b_t}$. Because $\oplus X$ is a bijection, the arrival-time images $J_t$ of $I_t$ are pairwise disjoint contiguous intervals $[L_t, L_t + 2^{b_t})$.
Inside any block $J_t$:
- Arrival times increase by $+1$ per step: $L_t, L_t + 1, \dots, L_t + 2^{b_t} - 1$.
- Every runtime $(i \oplus Y) + 1 \ge 1$.
Therefore, once the first process of block $J_t$ starts, the CPU never idles inside $J_t$. Moreover, $\{i \oplus Y : i \in I_t\}$ is also a contiguous dyadic block $[M_t, M_t + 2^{b_t})$, so the total runtime of block $J_t$ is:
$$R_t = 2^{b_t} (M_t + 1) + \frac{2^{b_t}(2^{b_t} - 1)}{2}$$

Sort the $\le 31$ blocks by $L_t$ and simulate `time = max(time, L_t) + R_t` using `BigInt`.

## 3. Complexity
- **Time Complexity:** $O(\log N \log \log N)$ per test case.
- **Space Complexity:** $O(\log N)$ auxiliary.
