# Find Substring With Given Hash Value (LeetCode LC-2156)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2156](https://leetcode.com/problems/find-substring-with-given-hash-value/)
- **Difficulty:** Hard
- **Tags:** Rolling Hash, Sliding Window
- **Solution File:** `findSubstringWithGivenHashValue.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Non-Invertible Modulo:** Because `power` and `modulo` may share a common factor (e.g. `power = 7, modulo = 20` or `power = 10, modulo = 100`), modular division by `power` may not exist.
2. **Reverse Rolling Hash:** Sliding the window of size $k$ from right to left (`i = n - 1` down to `0`) avoids division completely: `h = (h * p + val(s[i])) % m`, and when `i + k < n`, subtract `val(s[i + k]) * p^k % m`.
3. **Leftmost Tie-Breaking:** Updating `ansIdx = i` whenever `h === target` for `i <= n - k` leaves `ansIdx` at the smallest index matching `hashValue`.

```mermaid
flowchart TD
    A[Precompute pk = power^k mod modulo in BigInt] --> B[Scan i from n-1 down to 0]
    B --> C[Shift hash: h = h * p + val s i mod m]
    C --> D{i + k < n?}
    D -- Yes --> E[Subtract val s i+k * pk mod m]
    D -- No --> F{i <= n - k and h == target?}
    E --> F
    F -- Yes --> G[Record ansIdx = i]
    F -- No --> B
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | $O(k)$ to compute $p^k \bmod m$ and $O(N)$ for the single reverse scan. |
| **Space Complexity** | $O(1)$ | Constant auxiliary BigInt scalars (excluding the returned $k$-char slice). |

---

## 4. Edge Cases & Boundary Conditions
- **Overflow prevention:** `power, modulo <= 10^9` means `h * power` reaches $10^{18} > 2^{53}-1$, requiring `BigInt`.
- **$k = N$:** The single window at `i = 0` is evaluated at the end of the loop and returned.

---

## 5. Idiomatic Implementation
Reference: `solutions/findSubstringWithGivenHashValue.js`
