# Happy Number (LeetCode LC-202)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-202](https://leetcode.com/problems/happy-number/)
- **Difficulty / Rating:** Easy
- **Tags:** algorithms
- **Solution File:** `happyNumber.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Check if repeatedly replacing `n` with the sum of squares of its digits converges to `1`.

### Key Observations
1. Any number either reaches `1` or enters a finite cycle (such as `4 -> 16 -> 37 -> ... -> 4`) because next values shrink quickly below `243` for large inputs.
2. Floyd tortoise-and-hare cycle detection detects cycles in $O(1)$ memory without allocating a `Set`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Advance slow once and fast twice via digit-square sum"]
    B --> C["Loop until fast == 1 or slow == fast"]
    C --> D["Return fast === 1"]
```

---

## 3. Complexity
- **Time Complexity:** $O(\log n)$ per step, bounded cycle length
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- `n = 1` finishes immediately (`true`)
- Max 32-bit `n` quickly drops below `810`

---

## 5. Reference Implementation
- Practice solution: [solutions/happyNumber.js](../solutions/happyNumber.js)
- Standalone mirror: [`solutions/happyNumber.js`](../../../../solutions/happyNumber.js)
