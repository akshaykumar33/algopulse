# For I am Doom (CodeChef CC-DOOMSHIFT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DOOMSHIFT](https://www.codechef.com/problems/DOOMSHIFT)
- **Difficulty / Rating:** 1857
- **Tags:** codechef, bitmasks, xor-equations, digit-dp
- **Solution File:** `forIAmDoom.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Decomposition Modulo $K$:** Indexing bits $b_0 \dots b_{N-1}$ from MSB to LSB, $f(x) = Y$ gives for every $i$:
   $$b_{i-K} \oplus b_{i+K} = Y_i$$
   (treating out-of-range indices as $0$). Thus, bit positions split into $K$ independent chains for each residue $r \in [0, K-1]$: $j_0, j_1, \dots, j_{L-1}$ where $j_t = r + tK < N$.
2. **Parity of Chain Length $L$:**
   - **Even $L$:** Even-indexed equations uniquely fix all odd-indexed bits from left to right, and odd-indexed equations uniquely fix all even-indexed bits from right to left. Every bit in the chain is uniquely determined.
   - **Odd $L$:** Odd-indexed bits are uniquely determined from the left, and the final even equation imposes a consistency parity check $\bigoplus_{s} Y_{j_{2s}} = 0$ (if $1$, answer is $0$). Meanwhile, the even-indexed bits $b_{j_0}, b_{j_2}, \dots$ depend on a single free bit $b_r \in \{0, 1\}$ via $b_{j_{2s}} = b_r \oplus c_{j_{2s}}$.
3. **MSB-to-LSB Prefix Counting ($x \le M$):** Every free variable $b_r$ makes its first appearance at index $r < K$. Scanning $i = 0 \dots N-1$:
   - Before index $K$, encountering a free variable $b_r$ when $M_i = 1$ allows setting $b_r = 0$ to drop strictly below $M$ (contributing $2^{\text{remaining free vars}}$) and $b_r = 1$ to remain tight.
   - For $i \ge K$, $b_{i \bmod K}$ is already determined on the tight path, so every bit behaves as a known constant!

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ per test case ($O(\sum N)$ total) | Each index belongs to one chain and is visited once in the MSB scan. |
| **Space Complexity** | $O(N)$ | Linear arrays `fixed`, `isDep`, `diff`, `rootVal`, and precomputed powers of $2$. |

---

## 4. Edge Cases & Boundary Conditions
- **Chain of length $L = 1$ ($r + K \ge N$):** Odd length; requires $Y_r = 0$, leaving $b_r$ completely free.
- **$x = M$ valid:** Accounted for by adding $1$ if `tight` remains `true` after bit $N-1$.
- **Modulo arithmetic:** All counts taken modulo $998244353$.
