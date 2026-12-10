# Complete MST (CodeChef CC-MSTCOMP)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MSTCOMP](https://www.codechef.com/problems/MSTCOMP)
- **Solution File:** `completeMST.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Let $E = \frac{N(N-1)}{2}$ and $Z = E - M$ be the number of weight-$0$ edges.
In Kruskal's algorithm, we take all possible acyclic weight-$0$ edges first. If the weight-$0$ subgraph has $c$ connected components, the MST uses $c - 1$ weight-$1$ edges, giving $W = c - 1$.
1. **Minimum Weight $W_{\min}$:** Maximally connecting vertices with $Z$ edges gives $c_{\min} = \max(1, N - Z)$, so $W_{\min} = \max(0, N - 1 - Z)$.
2. **Maximum Weight $W_{\max}$:** Minimally connecting vertices (packing all $Z$ weight-$0$ edges into one clique of size $k$ and leaving $N - k$ isolated vertices) requires $\frac{k(k-1)}{2} \ge Z$. Let $k_{\min}$ be the smallest integer $\ge 1$ satisfying $\frac{k(k-1)}{2} \ge Z$; then $c_{\max} = N - k_{\min} + 1$ and $W_{\max} = N - k_{\min}$.
3. **Contiguous Achievability:** For every $c \in [c_{\min}, c_{\max}]$, we have $N - c \le Z \le \frac{(N-c+1)(N-c)}{2}$, so a spanning tree on $N - c + 1$ vertices plus extra intra-component edges and $c - 1$ isolated vertices achieves $W = c - 1$. Thus all integers in $[W_{\min}, W_{\max}]$ are valid, and their sum is $\frac{(W_{\min} + W_{\max})(W_{\max} - W_{\min} + 1)}{2}$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(\log N)$ per test case via binary search for $k_{\min}$.
- **Space Complexity:** $O(1)$ using `BigInt`.

---

## 4. Edge Cases & Boundary Conditions
- $M = 0$ ($Z = E$): $W_{\min} = W_{\max} = 0$, sum $0$.
- $M = E$ ($Z = 0$): $k_{\min} = 1$, $W_{\min} = W_{\max} = N - 1$.
- $N \le 10^9 \implies E \le 5 \cdot 10^{17}$: exceeds JS safe integer `9e15`, requires `BigInt` throughout.

---

## 5. Reference Implementation
`solutions/completeMST.js`
