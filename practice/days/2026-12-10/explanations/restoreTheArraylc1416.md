# Restore The Array (LeetCode LC-1416)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1416](https://leetcode.com/problems/restore-the-array/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `restoreTheArraylc1416.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Suffix Linear DP:** Let `dp[i]` be the number of valid arrays formed from suffix `s[i..n-1]`, with `dp[n] = 1`.
2. **No Leading Zeros:** If `s[i] === '0'`, no positive integer in `[1, k]` can start at `i`, so `dp[i] = 0`.
3. **Bounded Value Window:** Since $k \le 10^9$, extending `j >= i` stops as soon as the parsed integer exceeds $k$ (at most 10 digits per index).

```mermaid
flowchart TD
    A["Initialize dp[n] = 1"] --> B["Loop i from n - 1 down to 0"]
    B --> C{"s[i] == '0'?"}
    C -- Yes --> D["dp[i] = 0"]
    C -- No --> E["Accumulate num = num * 10 + digit for j >= i"]
    E --> F{"num > k?"}
    F -- Yes --> G["Break inner loop, store dp[i]"]
    F -- No --> H["ways = (ways + dp[j + 1]) % MOD"]
    H --> E
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant S as String s
    participant DP as dp[0..n]
    DP->>DP: Set dp[n] = 1
    loop i = n-1 down to 0
        S->>DP: Read digits starting at i
        loop j = i..n-1 while num <= k
            DP->>DP: ways = (ways + dp[j+1]) mod 1e9+7
        end
        DP->>DP: dp[i] = ways
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log_{10} k)$ | Inner loop runs at most 10 iterations per index since $k \le 10^9$. |
| **Space Complexity** | $O(N)$ | Single `Int32Array(n + 1)` storing values modulo $10^9 + 7$. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Leading zero in a substring: immediately skipped (`dp[i] = 0`).
- String where single digit exceeds `k` (e.g. `s = "2", k = 1`): inner loop breaks immediately, returning `0`.
- `num` grows up to `10^10`, well within JS safe integer range ($2^{53} - 1$).

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/restoreTheArraylc1416.js
```
