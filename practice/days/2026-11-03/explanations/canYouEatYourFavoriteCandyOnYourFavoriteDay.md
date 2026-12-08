# Can You Eat Your Favorite Candy on Your Favorite Day? (LeetCode LC-1744)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1744](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/)
- **Difficulty / Rating:** Medium
- **Tags:** algorithms
- **Solution File:** `canYouEatYourFavoriteCandyOnYourFavoriteDay.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Check for each query `[type, day, cap]` if eating `[1..cap]` candies/day allows eating `type` on `day`.

### Key Observations
1. Using `BigInt64Array` prefix sums, candies of type `< i` total `pref[i]` and including type `i` total `pref[i + 1]`.
2. Over `day + 1` days (0-indexed `day`), cumulative candies eaten fall in `[day + 1, (day + 1) * cap]`. That interval overlaps `[pref[type] + 1, pref[type + 1]]` iff `maxCandies > pref[type] && minCandies <= pref[type + 1]`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Build BigInt64Array prefix sums"]
    B --> C["Compute [day+1, (day+1)*cap] bounds"]
    C --> D["Test interval overlap with (pref[type], pref[type+1]]"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N + Q)$
- **Space Complexity:** $O(N + Q)$

---

## 4. Edge Cases & Boundary Conditions
- `BigInt` prevents overflow on `day * cap` up to $10^{18}$
- Zero-indexed `day` requires `day + 1` total days

---

## 5. Reference Implementation
- Practice solution: [solutions/canYouEatYourFavoriteCandyOnYourFavoriteDay.js](../solutions/canYouEatYourFavoriteCandyOnYourFavoriteDay.js)
- Standalone mirror: [`solutions/canYouEatYourFavoriteCandyOnYourFavoriteDay.js`](../../../../solutions/canYouEatYourFavoriteCandyOnYourFavoriteDay.js)
