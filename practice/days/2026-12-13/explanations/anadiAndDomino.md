# Anadi and Domino (Codeforces 1210A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1210A](https://codeforces.com/problemset/problem/1210/A)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, graphs
- **Solution File:** `anadiAndDomino.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Any valid domino placement assigns a single dot count $c[v] \in \{1..6\}$ to each vertex $v$ that has at least one incident domino.
- For a fixed vertex coloring $c \in \{0..5\}^n$, each edge $(u, v)$ corresponds to the domino type $\{\min(c[u], c[v]), \max(c[u], c[v])\}$. The maximum number of placed dominoes equals the number of distinct domino types present across all edges.
- If $n \le 6$, we can assign distinct colors $0..n-1$ to all vertices, making every edge map to a unique domino, so the answer is $m$.
- If $n = 7$, fix $c[0] = 0$ by symmetry and enumerate all $6^6 = 46{,}656$ assignments using a 21-bit mask over unordered pairs.

## 3. Complexity
- **Time Complexity:** $O(6^{n-1} \cdot m)$ for $n = 7$ ($\approx 10^6$ operations), $O(m)$ for $n \le 6$.
- **Space Complexity:** $O(n + m)$.
