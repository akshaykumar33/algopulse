# Distinct Echo Substrings (LeetCode LC-1316)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1316](https://leetcode.com/problems/distinct-echo-substrings/)
- **Difficulty:** Hard
- **Tags:** Rolling Hash, String
- **Solution File:** `distinctEchoSubstrings.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Length-Partitioned Deduplication:** Two echo substrings `a + a` and `b + b` with different half-lengths cannot be equal, so a fresh `Set` can be used for each half-length `len = 1 .. floor(N / 2)` (keeping `Set` size $\le N$).
2. **O(1) Equality Check via Match Run:** Scanning `i` from `0` to `N - len - 1`, maintain `cnt` = consecutive positions where `text[i] === text[i + len]`. Whenever `cnt >= len`, `text[i - len + 1 .. i]` equals `text[i + 1 .. i + len]`.
3. **Collision-Safe Double Rolling Hash:** Track dual rolling hashes modulo `M1 = 1000000007` and `M2 = 8388593` packed into a safe integer `h1 * 8388608 + h2` ($\le 8.4 \cdot 10^{15} < 2^{53} - 1$).

```mermaid
flowchart TD
    A[For half-length len = 1 .. N/2] --> B[Slide window i = 0 .. N-len-1]
    B --> C[Update dual rolling hash h1, h2 and match streak cnt]
    C --> D{cnt >= len?}
    D -- Yes --> E[Insert packed h1, h2 into per-len Set]
    D -- No --> B
    E --> F[After loop add seen.size to ans]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | Outer loop runs $N/2$ times; inner sliding window runs $\le N$ steps in $O(1)$ each. |
| **Space Complexity** | $O(N)$ | Per-length `Set` holds at most $N$ packed numeric hashes. |

---

## 4. Edge Cases & Boundary Conditions
- **All identical characters (`'a'.repeat(2000)`):** Only `1` distinct substring per `len`, returning `1000` in ~50ms with zero string-slicing overhead.
- **Length 1 (`N = 1`):** `half = 0`, loop does not execute, returns `0`.

---

## 5. Idiomatic Implementation
Reference: `solutions/distinctEchoSubstrings.js`
