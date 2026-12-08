# Connecting Soldiers (CodeChef CC-NOKIA)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-NOKIA](https://www.codechef.com/problems/NOKIA)
- **Difficulty / Rating:** 1831
- **Tags:** codechef
- **Solution File:** `connectingSoldiers.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Find minimum unused wire `M - S` across achievable recursive partition lengths for `N <= 30` soldiers.

### Key Observations
1. Placing a soldier at position `p` in a segment of length `len` consumes wire `len + 1` and splits into subproblems of size `p - 1` and `len - p`.
2. Because `N <= 30` and total distinct achievable wire sums fit in tiny sets, precompute `sets[len]` for all `0 <= len <= 30` once and pick min `m - s` with `s <= m`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Precompute achievable wire sums sets[0..30] via interval DP"]
    B --> C["Scan sets[n] for largest s <= m"]
    C --> D["Output m - s or -1"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N^3 \cdot |S|)$ once + $O(|S|)$ per query
- **Space Complexity:** $O(N \cdot |S|)$

---

## 4. Edge Cases & Boundary Conditions
- `M` strictly less than min achievable sum returns `-1`
- `M` larger than max sum returns positive unused remainder `M - maxSum`

---

## 5. Reference Implementation
- Practice solution: [solutions/connectingSoldiers.js](../solutions/connectingSoldiers.js)
- Standalone mirror: [`solutions/connectingSoldiers.js`](../../../../solutions/connectingSoldiers.js)
