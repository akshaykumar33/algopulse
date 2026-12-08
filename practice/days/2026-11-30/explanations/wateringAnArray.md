# Watering an Array (Codeforces 1917C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1917C](https://codeforces.com/problemset/problem/1917/C)
- **Difficulty / Rating:** 1600
- **Tags:** brute force, greedy, implementation, math
- **Solution File:** `wateringAnArray.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Algorithm
Maximize score by choosing the first day `t` to cash out fixed-point count `c = #{a[i] == i}` and reset alternating +1/+1/+0 days.

### Key Observations
1. Notice each reset empties `a` to all zeros, after which resetting every 2 days yields `+1` per two remaining days (`Math.floor((d - t) / 2)`), making waiting beyond `2 * n + 1` days strictly suboptimal compared to cashing out early.
2. Simulate prefix increments `1..v[(t - 1) % k]` only up to `min(d, 2 * n + 1)` and take max over `c + ((d - t) >> 1)`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Cap simulation horizon at min(d, 2*n + 1)"]
    B --> C["Count a[i] == i and evaluate c + floor((d - t)/2)"]
    C --> D["Apply cyclic prefix increment v[(t - 1) % k]"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N \cdot \min(D, 2N))$
- **Space Complexity:** $O(N + K)$

---

## 4. Edge Cases & Boundary Conditions
- `d <= 2 * n + 1` terminates at day `d`
- Initial state at `t = 1` before any watering can be optimal

---

## 5. Reference Implementation
- Practice solution: [solutions/wateringAnArray.js](../solutions/wateringAnArray.js)
- Standalone mirror: [`solutions/wateringAnArray.js`](../../../../solutions/wateringAnArray.js)
