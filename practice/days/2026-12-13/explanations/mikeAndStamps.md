# Mike and Stamps (CodeChef CC-MIKE3)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MIKE3](https://www.codechef.com/problems/MIKE3)
- **Difficulty / Rating:** 1903
- **Tags:** bitmasks, dynamic-programming, graphs
- **Solution File:** `mikeAndStamps.js`
- **Starter Template:** `templates/codechef.js`

## 2. Intuition
Model the $M \le 20$ offers as vertices of an undirected conflict graph where two offers share an edge iff they both request at least one common stamp. Using a bitmask `owner[s]` per stamp $s$, each offer's conflict bitmask `adj[i]` is built in $O(\sum K_i)$. Then Maximum Independent Set is computed via subset DP in $O(2^M)$ time using a `Uint8Array` of size $2^M$.

## 3. Complexity
- **Time:** $O(N + \sum K_i + 2^M)$
- **Space:** $O(N + \sum K_i + 2^M)$
