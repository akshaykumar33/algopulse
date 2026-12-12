# Super Palindromes (LeetCode LC-906)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-906](https://leetcode.com/problems/super-palindromes/)
- **Difficulty:** Hard
- **Tags:** Math, Palindromes, Enumeration
- **Solution File:** `superPalindromes.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Square Root Bound:** For $P^2 < 10^{18}$, the root palindrome satisfies $P < 10^9$ (at most 9 digits).
2. **Palindrome Root Construction:** Every palindrome $< 10^9$ is constructed either as an odd-length palindrome from a half $k \in [1, 99999]$ or an even-length palindrome from a half $k \in [1, 9999]$.
3. **Exact BigInt Squaring:** Square each candidate $P$ as `BigInt(P) * BigInt(P)` (avoiding 53-bit precision loss for squares up to $10^{18}$) and check if `sq` is inside `[L, R]` and palindromic.

```mermaid
flowchart TD
    A[Parse L, R as BigInt] --> B[Generate odd-length palindromes for k = 1..99999]
    B --> C[Check BigInt sq in L..R and isPal sq]
    A --> D[Generate even-length palindromes for k = 1..9999]
    D --> E[Check BigInt sq in L..R and isPal sq]
    C --> F[Sum total valid super-palindromes]
    E --> F
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(R^{1/4} \log R)$ | Enumerates at most $\sim 1.1 \times 10^5$ roots, checking each in $O(\log R)$ digit ops. |
| **Space Complexity** | $O(\log R)$ | Stores digit string of `sq` ($\le 18$ characters). |

---

## 4. Edge Cases & Boundary Conditions
- **Precision up to $10^{18}-1$:** Using `BigInt` for `L`, `R`, and `P * P` avoids JS `Number` rounding above $2^{53} - 1$.
- **Single-digit ranges (e.g. `["1", "2"]`):** Correctly counts `1 = 1^2`.

---

## 5. Idiomatic Implementation
Reference: `solutions/superPalindromes.js`
