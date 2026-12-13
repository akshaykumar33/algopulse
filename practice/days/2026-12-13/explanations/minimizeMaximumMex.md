# Minimize Maximum Mex (CodeChef CC-MINMAXMEX)

- **ID:** CC-MINMAXMEX | **Rating:** 1847 | **File:** `solutions/minimizeMaximumMex.js`

## Core Insight
A value $v$ can be omitted from **both** $A$ and $B$ iff $v$ never appears in $(A_i, B_i)$ at all (`seen[v] = 0`).
A value $v$ can be omitted from **at least one** of $A$ or $B$ iff there is no index $i$ with $A_i = B_i = v$ (`both[v] = 0`).
Whenever there exist two distinct values $x < y$ both having `both = 0`, we can avoid $x$ in $A$ and avoid $y$ in $B$ simultaneously at every index $i$ (for any pair ${x, y}$, put $y$ in $A$ and $x$ in $B$). Thus $\max(\text{MEX}(A), \text{MEX}(B)) \le y$.
Scanning $v = 0, 1, \dots, N$, the answer is the first $v$ with `seen[v] === 0` or the second $v$ with `both[v] === 0`.

## Complexity
- **Time:** $O(N)$ per test case, $O(\sum N)$ total.
- **Space:** $O(N)$ auxiliary.

## Edge Cases
- $N = 1$ with $A = [0], B = [0]$ returns $1$.
- Missing $0$ immediately returns $0$.
