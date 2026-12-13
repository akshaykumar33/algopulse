# Minimize Distinct (CodeChef CC-MINDSTC)

## Core Intuition
- Let $D$ be the number of distinct elements in $A$. Two distinct values $u < v$ present in $A$ collide under $f(L, R)$ iff $v = u + 2$, $u \in [L, R]$, and $v \notin [L, R]$ ($R \in \{u, u + 1\}$).
- Collisions can only occur at values $R$ and $R + 1$, so $C(L, R) \in \{0, 1, 2\}$.
- Sweeping $L$ from $N$ down to $1$, maintain `maxCol` updated whenever both $L$ and $L + 2$ are present (at $R = L + 1$), and output $D - \text{maxCol}$.

## Complexity
- **Time:** $O(N)$ per test case
- **Space:** $O(N)$

## Edge Cases
- $N = 1$ or all identical elements ($D = 1$, answer always $1$).
- Simultaneous double collision when $v, v+1, v+2, v+3$ are all present.
