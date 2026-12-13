# GCD Discount (CodeChef CC-GCDISCOUNT)

## Core Intuition
- Precompute prefix GCD `pref[i]` and suffix GCD `suff[i]` of array $A$.
- Using no coupon gives `pref[N - 1]`; using the coupon on item $i$ replaces $A_i$ with $B_i$, giving $\gcd(\text{pref}[i - 1], B_i, \text{suff}[i + 1])$.
- Take the maximum across all choices.

## Complexity
- **Time:** $O(N \log(\max A_i))$ per test case
- **Space:** $O(N)$

## Edge Cases
- $N = 1$: since $B_0 \le A_0$, skipping the coupon yields $A_0$.
- Best answer can be skipping the coupon entirely.
