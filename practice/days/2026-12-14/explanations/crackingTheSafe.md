# Cracking the Safe (LeetCode LC-753)

- **Platform / ID:** LeetCode [LC-753](https://leetcode.com/problems/cracking-the-safe/) (`Hard`)
- **Solution File:** `crackingTheSafe.js`

## Core Intuition
The minimum-length string containing every $n$-digit password over alphabet $\{0, \dots, k-1\}$ is a De Bruijn sequence of length $k^n + n - 1$.

Model the problem as a directed Eulerian graph where vertices are $(n-1)$-digit states (`0 .. k^(n-1)-1`) and each vertex has $k$ outgoing edges labeled $0 \dots k-1$ transitioning to `(u * k + d) % k^(n-1)`. Run iterative Hierholzer's algorithm from state `0`, reverse the collected edge digits, and prepend `'0'.repeat(n - 1)`.

## Complexity
- **Time:** $O(k^n)$.
- **Space:** $O(k^n)$.
