# Chef & Cook Game (CodeChef CC-CCGAME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CCGAME](https://www.codechef.com/problems/CCGAME)
- **Solution File:** `chefCookGame.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Each unit coin at $0$-based index $i$ ($0 \le i < N$) can move independently to any index $j > i$.
Let $d = N - 1 - i$ be the distance from the right end. Moving a coin from $i$ to $j$ decreases its distance from $d$ to $d' = N - 1 - j \in [0, d - 1]$.
1. **Equivalence to Nim:** Every single coin at index $i$ behaves identically to a Nim heap of size $d = N - 1 - i$.
2. **Parity Cancellation:** Having $A_i$ identical Nim heaps of size $d$ contributes $d \oplus d \oplus \dots \oplus d$ ($A_i$ times), which is $d$ if $A_i$ is odd and $0$ if $A_i$ is even.
3. **Sprague-Grundy Result:** Total Grundy value is $G = \bigoplus_{i=0}^{N-1} ((A_i \bmod 2) \cdot (N - 1 - i))$. Chef wins iff $G \neq 0$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N)$ per test case ($N \le 100$).
- **Space Complexity:** $O(1)$ auxiliary.

---

## 4. Edge Cases & Boundary Conditions
- $N = 1$: $d = 0$, no moves possible, always `Cook`.
- $A_i = 0$ or all $A_i$ even: $G = 0$, `Cook` wins.
- $A_i$ up to $10^9$: `a & 1` is exact for 32-bit integers.

---

## 5. Reference Implementation
`solutions/chefCookGame.js`
