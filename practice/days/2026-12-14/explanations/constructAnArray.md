# Construct An Array (CodeChef CC-CAARRAY)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CAARRAY](https://www.codechef.com/problems/CAARRAY)
- **Difficulty / Rating:** 2453
- **Solution File:** `constructAnArray.js`

## 2. Core Intuition
Start with $A_j = j$ for $j = 1 \dots N$. Let $h = \lfloor N/2 \rfloor$; the $m = N - h$ integers in $[h+1, N]$ are grouped into $s = \lceil m/6 \rceil$ batches of at most $6$ numbers, and we set $A_g$ ($1 \le g \le s$) to the $\text{lcm}$ of batch $g$ (at most $1000^6 = 10^{18}$). Then:
- For $1 \le i \le s$: $k = \lfloor s/i \rfloor + 1$ gives $ki, (k+1)i \in [s+1, N]$ with $\gcd(A_{ki}, A_{(k+1)i}) = i$.
- For $s < i \le h$: $A_i = i$ and $A_{2i} = 2i$ give $\gcd(A_i, A_{2i}) = i$.
- For $h < i \le N$: $i$ divides some $A_g$ ($g \le s < i$) while $A_i = i$, so $\gcd(A_g, A_i) = i$.

## 3. Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.
