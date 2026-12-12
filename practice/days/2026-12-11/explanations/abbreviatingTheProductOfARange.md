# Abbreviating the Product of a Range (LeetCode LC-2117)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2117](https://leetcode.com/problems/abbreviating-the-product-of-a-range/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `abbreviatingTheProductOfARange.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Count total factors of 2 (`c2`) and 5 (`c5`) across `[left, right]` to determine exact trailing zero count `zeros = min(c2, c5)`.
2. Strip `zeros` factors of 2 and 5 during a second pass while tracking: (a) exact `BigInt` product up to `10^10` to detect `d <= 10`, (b) last 5 digits modulo `100000`, and (c) leading digits via high-precision `BigInt` capped at `10^30`.
3. Using `BigInt` capped at `10^30` avoids IEEE-754 `log10` rounding drift across `10^4` multiplications.

```mermaid
flowchart TD
    A["Count c2, c5 -> zeros = min(c2, c5)"] --> B["Multiply x in [left..right] stripping zeros 2s & 5s"]
    B --> C["Update suf mod 10^5, exact (<10^10), pre (<10^30)"]
    C --> D{"exact < 10^10?"}
    D -- Yes --> E["Return exact + 'e' + zeros"]
    D -- No --> F["Return pre[0..4] + '...' + suf(5) + 'e' + zeros"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O((R - L) \log R)$ | Up to `10^4` iterations with bounded 30-digit `BigInt` arithmetic (`~5ms`). |
| **Space Complexity** | $O(1)$ | Constant scalar variables and small `BigInt` accumulators. |

---

## 4. Edge Cases & Boundary Conditions
- Boundary `d === 10` (e.g. `[371, 375]`) must NOT abbreviate with `...`.
- Leading zeros in `<suf>` (e.g. `00012`) preserved via `.padStart(5, "0")`.
- `left === right === 1` returns `"1e0"`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/abbreviatingTheProductOfARange.js
```
