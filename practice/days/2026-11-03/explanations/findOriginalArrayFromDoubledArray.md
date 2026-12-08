# Find Original Array From Doubled Array (LeetCode LC-2007)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2007](https://leetcode.com/problems/find-original-array-from-doubled-array/)
- **Difficulty / Rating:** Medium
- **Tags:** algorithms
- **Solution File:** `findOriginalArrayFromDoubledArray.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Recover original array if `changed` was formed by appending `2 * x` for every `x` and shuffling.

### Key Observations
1. Odd lengths are immediately impossible.
2. Sort ascending so the smallest remaining non-zero-count element `x` cannot be a doubled partner of any smaller unused element — it must pair with `2 * x`.
3. Decrement `freq[x]` and `freq[2 * x]` greedily using a bounded `Int32Array(200005)`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Reject odd lengths and sort ascending"]
    B --> C["Consume smallest available x"]
    C --> D["Pair with 2*x or return [] if missing"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N \log N)$
- **Space Complexity:** $O(N + M)$ where $M = 200005$

---

## 4. Edge Cases & Boundary Conditions
- Zeros: an odd number of `0`s fails because `0 * 2 === 0` pairs with itself
- Values with `2 * x > max` return `[]`

---

## 5. Reference Implementation
- Practice solution: [solutions/findOriginalArrayFromDoubledArray.js](../solutions/findOriginalArrayFromDoubledArray.js)
- Standalone mirror: [`solutions/findOriginalArrayFromDoubledArray.js`](../../../../solutions/findOriginalArrayFromDoubledArray.js)
