# Sign Wave (CodeChef CC-SIGNWAVE)

## Core Intuition
- Parameterize $x = 2\pi t$ with $t \in [0, 1]$. At $t \in \{0, 1\}$, all $S$ sines vanish and $0$ cosines vanish; add $2$ if $S \ge K$.
- For interior reduced dyadic rationals $t = p / 2^q$ ($p$ odd, $q \ge 1$), there are $2^{q-1}$ such points in $(0, 1)$.
- $\sin(2^i \cdot 2\pi p / 2^q) = 0$ iff $i + 1 \ge q$ (count $\max(0, S - q + 1)$).
- $\cos(2^j \cdot 2\pi p / 2^q) = 0$ iff $q = j + 2$, i.e. $2 \le q \le C + 1$ (at most $1$ cosine vanishes per $q$).
- Sum $2^{q-1}$ over all $1 \le q \le \max(S, C + 1)$ where total count $\ge K$.

## Complexity
- **Time:** $O(\max(S, C))$ per test case
- **Space:** $O(1)$

## Edge Cases
- $S = 0$ or $C = 0$ or $K > S + 1$.
- $C = 50$ gives $2^{50}$ points, handled cleanly with `BigInt`.
