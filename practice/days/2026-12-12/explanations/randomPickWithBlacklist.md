# Random Pick with Blacklist (LeetCode LC-710)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-710](https://leetcode.com/problems/random-pick-with-blacklist/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `randomPickWithBlacklist.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. There are `m = n - blacklist.length` valid integers; the count of blacklisted integers in `[0, m - 1]` equals the count of non-blacklisted integers in `[m, n - 1]`.
2. Remap each blacklisted `b < m` bijectively to a non-blacklisted integer in `[m, n - 1]`, allowing `pick()` to draw uniformly in `[0, m - 1]` with a single `Math.random()` call.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(B)$ init, $O(1)$ pick |
| **Space Complexity** | $O(B)$ |

---

## 4. Edge Cases & Boundary Conditions
- Empty `blacklist` requires zero remappings.
- `n = 10^9` with up to `10^5` blacklist entries runs in $O(B)$ without allocating an $O(n)$ array.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/randomPickWithBlacklist.js
```
