# Password (Codeforces 126B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [126B](https://codeforces.com/problemset/problem/126/B)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, dp, hashing, string suffix structures, strings
- **Solution File:** `password.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **KMP Border Chain:** Compute the prefix function $\pi[0..n-1]$. Every substring that is both a proper prefix and a proper suffix of $s$ has length in the border chain $L_1 = \pi[n - 1], L_2 = \pi[L_1 - 1], \dots$.
2. **Longest Candidate $L_1$:** If $L_1 = 0$, no non-empty border exists (`Just a legend`). If $\pi[i] = L_1$ for any interior index $1 \le i \le n - 2$, then `s[0 .. L_1 - 1]` occurs ending at $i$ (neither at index $0$ nor at index $n - L_1$), so $L_1$ is the optimal answer.
3. **Second Candidate $L_2 = \pi[L_1 - 1]$:** If $L_1$ does not occur strictly inside, $L_2$ is guaranteed to appear inside `s` (at the start of the suffix of length $L_1$, spanning $[n - L_1, n - L_1 + L_2 - 1] \subseteq [1, n - 2]$). Thus if $L_2 > 0$, `s[0 .. L_2 - 1]` is the longest valid answer; otherwise print `Just a legend`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ | Standard KMP $\pi$-array construction + single scan over $\pi[1..n-2]$ ($n \le 10^6$). |
| **Space Complexity** | $O(n)$ | `Int32Array(n)` for $\pi$. |

---

## 4. Edge Cases & Boundary Conditions
- **$n < 3$:** Impossible for any non-empty substring to appear at prefix, suffix, and strictly interior simultaneously (`Just a legend`).
- **Repeated characters (`aaaaa`):** $L_1 = n - 1$ does not appear in $\pi[1..n-2]$? Actually $\pi[n - 2] = n - 2$, wait: for `aaaaa` ($n=5$), $\pi = [0,1,2,3,4]$, $L_1 = 4$, no $\pi[i] = 4$ in $i \in [1, 3]$, so $L_2 = \pi[3] = 3$ (`aaa`).
- **Periodic strings (`abababa`):** $L_1 = 5$ fails interior check, $L_2 = 3$ (`aba`) succeeds.
