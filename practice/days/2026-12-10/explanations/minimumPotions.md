# Minimum Potions (CodeChef CC-MPTDE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MPTDE](https://www.codechef.com/problems/MPTDE)
- **Solution File:** `minimumPotions.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
At any prefix $i$ with $k$ skips used ($0 \le k \le K$), track the lexicographically minimum pair $(p, u)$, where:
- $p$ = minimum number of potions used so far,
- $u = S - \text{stamina}$ = stamina consumed since the last potion (or start), $0 \le u \le S$.

**Optimality Proof:** Between two states with the same $(i, k)$, having smaller $p$ always dominates: even if the state with smaller $p$ has $u = S$ ($0$ stamina left) and must drink an extra potion at the next fight, its new state $(p + 1, cost)$ still has $\le$ potions and $\le$ used stamina than $(p', u' + cost)$ for any $p' > p$. Among equal $p$, smaller $u$ means more remaining stamina.

Transitions for enemy $i$ with $c = cost_i$ (iterating $k$ from $K$ down to $0$ in-place):
- **Fight** (only if $c \le S$): if $u + c \le S$, $(p, u + c)$; else drink a potion to reach $(p + 1, c)$.
- **Skip** (from $k - 1$ if $k > 0$): $(p_{k-1}, u_{k-1})$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N \cdot K)$ ($N, K \le 10^3$).
- **Space Complexity:** $O(K)$ auxiliary arrays.

---

## 4. Edge Cases & Boundary Conditions
- Enemies with $cost_i > S$ can never be defeated even after drinking a potion; they must be skipped.
- If more than $K$ enemies require skipping or no valid path reaches the end, output `-1`.
- Single test case input format (`N S K` followed by `N` costs).

---

## 5. Reference Implementation
`solutions/minimumPotions.js`
