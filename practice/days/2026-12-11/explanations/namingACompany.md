# Naming a Company (LeetCode LC-2306)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2306](https://leetcode.com/problems/naming-a-company/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `namingACompany.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Group all suffixes `idea.slice(1)` into 26 `Set`s indexed by the first character `a..z`.
2. Swapping first letters between group `i` and group `j` produces two valid unseen names iff neither suffix appears in the other group.
3. If `mutual = |groups[i] ∩ groups[j]|`, then `(groups[i].size - mutual) * (groups[j].size - mutual)` unordered pairs work, each giving 2 ordered company names.

```mermaid
flowchart TD
    A["Bucket suffixes into 26 Sets by first char"] --> B["For each pair 0 <= i < j < 26"]
    B --> C["Count mutual suffixes in smaller Set"]
    C --> D["Add 2 * (|Gi| - mutual) * (|Gj| - mutual)"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(26 \cdot N \cdot L)$ | Each suffix is iterated against at most 25 other sets; `L <= 10`. |
| **Space Complexity** | $O(N \cdot L)$ | Stores each unique suffix once across the 26 sets. |

---

## 4. Edge Cases & Boundary Conditions
- All ideas share the same first letter (`ans = 0`).
- All suffixes identical across two letters (`mutual === size`, contribution `0`).
- Maximum `5 * 10^4` ideas gives `ans <= 1.25 * 10^9`, exact in JS `Number`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/namingACompany.js
```
