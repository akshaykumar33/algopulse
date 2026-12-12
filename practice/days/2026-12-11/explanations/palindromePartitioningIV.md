# Palindrome Partitioning IV (LeetCode LC-1745)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1745](https://leetcode.com/problems/palindrome-partitioning-iv/)
- **Difficulty:** Hard
- **Tags:** Dynamic Programming, String
- **Solution File:** `palindromePartitioningIV.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **All-Pairs Palindrome Table:** Precompute `pal[i][j]` for all $0 \le i \le j < N$ in a flat `Uint8Array(N * N)` via bottom-up DP (`s[i] == s[j]` and (`j == i + 1` or `pal[i+1][j-1]`)).
2. **Two-Cut Enumeration:** A 3-part partition splits `s` at indices $i$ and $j$ ($0 \le i < j < N - 1$) into `s[0..i]`, `s[i+1..j]`, and `s[j+1..N-1]`. Checking if all three are palindromes takes $O(1)$ per pair $(i, j)$.

```mermaid
flowchart TD
    A[Precompute flat Uint8Array pal i*n+j] --> B[Loop prefix cut i from 0 to n-3]
    B --> C{pal 0..i == 1?}
    C -- No --> B
    C -- Yes --> D[Loop middle cut j from i+1 to n-2]
    D --> E{pal i+1..j and pal j+1..n-1?}
    E -- Yes --> F[Return true]
    E -- No --> D
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | Both DP precomputation and cut search visit at most $\binom{N}{2}$ pairs ($N \le 2000$). |
| **Space Complexity** | $O(N^2)$ | Single `Uint8Array` of size $N^2 \le 4 \text{ MB}$. |

---

## 4. Edge Cases & Boundary Conditions
- **Minimum length ($N = 3$):** `i = 0, j = 1` splits into 3 single characters, always `true`.
- **Non-empty constraint:** Loop bounds `0 <= i < n - 2` and `i + 1 <= j < n - 1` guarantee every part has length $\ge 1$.

---

## 5. Idiomatic Implementation
Reference: `solutions/palindromePartitioningIV.js`
