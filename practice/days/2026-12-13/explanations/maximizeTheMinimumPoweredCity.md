# Maximize the Minimum Powered City (LeetCode LC-2528)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2528](https://leetcode.com/problems/maximize-the-minimum-powered-city/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximizeTheMinimumPoweredCity.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Compute each city's initial power `base[i]` in $O(n)$ with a sliding window of radius `r`.
- Feasibility of achieving minimum power `target` is monotonic, so we binary search `target` in `[min(base), min(base) + k]`.
- In `canAchieve(target)`, scan left-to-right using a difference array `diff`: whenever `base[i] + curAdd < target`, greedily place `need = target - (base[i] + curAdd)` stations at `min(n - 1, i + r)` (covering `[i, min(n - 1, i + 2 * r)]`), updating `diff[min(n, i + 2 * r + 1)] -= need`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log(\text{sum} + k))$ | Binary search over $\le 34$ bits, each check doing one $O(n)$ scan. |
| **Space Complexity** | $O(n)$ | Preallocated `base` and reusable `diff` typed arrays (`Float64Array`). |
| **Numeric Range** | $\le 1.1 \cdot 10^{10}$ | Exceeds $2^{31}$ (avoid bitwise shifts in binary search `mid`), safe in plain JS numbers ($\le 9 \cdot 10^{15}$). |

---

## 4. Edge Cases
- **`r = 0` or `n = 1`:** Handled seamlessly; each station only covers itself.
- **Large values ($> 2^{31}$):** Using `Math.floor((low + high + 1) / 2)` instead of `>> 1` prevents 32-bit signed overflow during binary search.
