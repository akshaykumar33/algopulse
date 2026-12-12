# Waiting (Hard) (CodeChef CC-WAIT2)

- **Platform:** CodeChef ([CC-WAIT2](https://www.codechef.com/problems/WAIT2)) | **Rating:** 1876 | **File:** `waitingHard.js`

## Core Intuition
- Person $i$ enters at $P_i = \max_{1 \le j \le i} A_j$, incurring wait time $P_i - A_i$.
- Changing $A_k$ to $M_k = (k == 1 ? 1 : P_{k-1})$ eliminates wait at $k$ and minimizes $P'_i$ for all $i > k$ simultaneously (setting $A_k < M_k$ cannot lower $P'_i$ for $i > k$, while setting $A_k > M_k$ can only increase $P'_i$).
- If $A_k$ is **not** a strict prefix maximum ($A_k \le P_{k-1}$), changing $A_k \leftarrow P_{k-1}$ affects no $i > k$ and saves exactly $P_{k-1} - A_k$.
- If $A_k$ **is** a strict prefix maximum (a record), it only affects $P_i$ on the disjoint interval $(k, r)$ until the next strict record $r > k$. Scanning each disjoint interval $(k, r)$ once computes all record savings in $O(N)$ total time.

## Complexity
- **Time:** $O(N)$ per test case ($\sum N \le 2 \cdot 10^5$).
- **Space:** $O(N)$.

## Edge Cases
- Total wait time can reach $2 \cdot 10^5 \cdot 10^9 = 2 \cdot 10^{14} < 2^{53}-1$, safe in JS `Number`.
- Equal values $A_r = A_k$ are not strict records, which preserves correctness when changing $A_k$.
