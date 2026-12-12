# Even Subarrays (Codeforces 1731C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1731C](https://codeforces.com/problemset/problem/1731/C)
- **Difficulty / Rating:** 1700
- **Tags:** bitmasks, brute force, hashing, math, number theory
- **Solution File:** `evenSubarrays.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Complement via Perfect Squares:** A non-negative integer $x$ has an odd number of divisors if and only if $x$ is a perfect square ($0 = 0^2$ included by problem definition). Hence we count all $n(n+1)/2$ subarrays minus those whose XOR is a square $s^2$.
2. **Bounded XOR Range:** Since $a_i \le n$, every subarray XOR is strictly less than $M$, the smallest power of 2 strictly greater than $n$ ($M \le 2n$). Thus there are at most $\sqrt{M} \le 512$ reachable squares.
3. **Prefix XOR Frequency Array:** Maintain `cnt[p]` over $p \in [0, M - 1]$ (clearing only $[0, M - 1]$ per testcase so $\sum M \le 4\cdot 10^5$). At prefix XOR `px`, accumulate `cnt[px ^ sq[j]]` over all squares `< M`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n \sqrt{n})$ per testcase | At most $\sqrt{2n} \le 512$ square lookups per element ($\sum n \le 2\cdot 10^5$). |
| **Space Complexity** | $O(n)$ | Single preallocated `Int32Array(524288)` cleared only up to $M \le 2n$ per testcase. |

---

## 4. Edge Cases & Boundary Conditions
- **XOR equal to $0$:** Included in squares ($0^2 = 0$), handled automatically by `sq[0] = 0`.
- **Total subarray count:** $n(n+1)/2 \le 2\cdot 10^{10}$, exact in plain JS `Number`.
- **Multi-testcase isolation:** Clears `cnt.fill(0, 0, m)` per testcase in $O(n)$ total across all testcases.
