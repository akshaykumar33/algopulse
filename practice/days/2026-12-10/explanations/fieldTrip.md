# Field Trip (CodeChef CC-FTRIP)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-FTRIP](https://www.codechef.com/problems/FTRIP)
- **Difficulty / Rating:** 1878
- **Tags:** codechef, combinatorics, probability
- **Solution File:** `fieldTrip.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Conditioning on Alice Going:** Since Alice is given to be on the trip, $N - 1$ remaining seats are chosen uniformly from $S - 1$ remaining students, among whom $M - 1$ are Alice's friends and $S - M$ are non-friends.
2. **Hypergeometric Sum:** The probability of picking at least $K$ friends among the $N - 1$ other seats is:
   $$P = \sum_{i = \max(K, N - 1 - (S - M))}^{\min(N - 1, M - 1)} \frac{\binom{M-1}{i}\binom{S-M}{N-1-i}}{\binom{S-1}{N-1}}$$
3. **Log-Factorial Precision:** Direct binomial multiplication overflows IEEE-754 `double` ($\binom{1000}{500}^2 > 10^{308}$). Computing each term via $\exp(\ln \binom{M-1}{i} + \ln \binom{S-M}{N-1-i} - \ln \binom{S-1}{N-1})$ avoids overflow while keeping relative error $\sim 10^{-13}$.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(S + T \cdot \min(N, M))$ | Precompute `logFact[0..1000]` once, sum at most $S$ terms per test case. |
| **Space Complexity** | $O(S)$ | `Float64Array` of size $1005$. |

---

## 4. Edge Cases & Boundary Conditions
- **$K > N - 1$ or $K > M - 1$:** Impossible $\implies$ `0.000000`.
- **$K \le N - 1 - (S - M)$:** Guaranteed at least $K$ friends $\implies$ `1.000000`.
- **Very small positive probabilities ($< 10^{-4}$):** Printed in exponential format (`toExponential(9)`) to preserve $10^{-6}$ relative precision.
