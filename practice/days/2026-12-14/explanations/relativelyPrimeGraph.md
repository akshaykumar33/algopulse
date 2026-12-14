# Relatively Prime Graph (Codeforces 1009D)

- **ID:** 1009D | **Rating:** 1700 | **File:** `solutions/relativelyPrimeGraph.js`

## Core Insight
For $n = 1$ or $m < n - 1$, no connected simple graph exists (`Impossible`). For $n \ge 2$, vertex $1$ is coprime to every $v \in [2, n]$, giving a spanning star of $n - 1$ edges that guarantees connectivity. We then iterate $u = 1 \dots n$ and $v = u + 1 \dots n$, adding edges with $\gcd(u, v) = 1$ until we collect $m$ edges (or exhaust all pairs). Because coprime density is $6/\pi^2$, collecting $m \le 10^5$ edges inspects $O(m)$ pairs when possible.

## Complexity
- **Time:** $O(\min(n^2, m) \log n)$
- **Space:** $O(m)$
