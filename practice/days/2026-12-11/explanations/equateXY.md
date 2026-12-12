# Equate XY (CodeChef CC-EQXY)

- **Platform:** CodeChef ([CC-EQXY](https://www.codechef.com/problems/EQXY)) | **Rating:** 1853 | **File:** `equateXY.js`

## Core Intuition
- If $X = Y$, cost is `0`.
- With **two** $C$-operations without changing $Z$: first set $(X_1, Y_1) = (\gcd(X, Z), \text{lcm}(Y, Z))$ (so $X_1 \mid Z \mid Y_1$), then set $(X_2, Y_2) = (\text{lcm}(X_1, Z), \gcd(Y_1, Z)) = (Z, Z)$. Thus $2C$ is always achievable!
- Therefore we only check if **one** $C$-operation can beat $2C$:
  - $\gcd(X, Z') = \text{lcm}(Y, Z') \iff Y \mid Z' \mid X$.
  - $\text{lcm}(X, Z') = \gcd(Y, Z') \iff X \mid Z' \mid Y$.
- This is possible iff $\min(X, Y) \mid \max(X, Y)$, in which case we enumerate divisors $d$ of $\max(X, Y) / \min(X, Y)$ in $O(\sqrt{\max(X, Y)})$, setting $Z' = \min(X, Y) \cdot d$ and taking $\min(2C, C + |Z - Z'|)$.

## Complexity
- **Time:** $O(\sqrt{\max(X, Y)})$ per test case ($T \le 1000$).
- **Space:** $O(1)$.

## Edge Cases
- $X = Y$ returns `0`.
- Note $Z'$ is always $\ge \min(X, Y) \ge 1$, so adjusting $Z$ to $Z'$ never hits $0$.
