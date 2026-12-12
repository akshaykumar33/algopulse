# Painting a Grid With Three Different Colors (LeetCode LC-1931)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1931](https://leetcode.com/problems/painting-a-grid-with-three-different-colors/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `paintingAGridWithThreeDifferentColors.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Since `m <= 5`, a single column has at most $3 \cdot 2^{m-1} \le 48$ valid colorings (no two vertically adjacent cells equal).
2. Precompute all valid column states and their pairwise horizontal compatibility list (no matching colors in any row).
3. Run column-by-column DP for `n` columns modulo `10^9 + 7`.

```mermaid
flowchart TD
    A["Enumerate <= 48 valid column states"] --> B["Precompute compatible transitions"]
    B --> C["Initialize dp[s] = 1 for col 1"]
    C --> D["For col = 2..n: ndp[j] += dp[i] mod 1e9+7"]
    D --> E["Sum dp mod 1e9+7"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n \cdot S^2)$ | `S <= 48`, `n <= 1000` yields at most `2.3 * 10^6` additions. |
| **Space Complexity** | $O(S^2)$ | Compatibility lists and two rolling `Int32Array(S)` DP arrays. |

---

## 4. Edge Cases & Boundary Conditions
- `m = 1, n = 1` returns `3`; `n = 1` with larger `m` returns $3 \cdot 2^{m-1}$.
- Addition-only modulo stays `< 2 * MOD < 2^31`, safe in `Int32Array`.
- Max `m = 5, n = 1000` runs in `~15ms`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/paintingAGridWithThreeDifferentColors.js
```
