# Largest Multiple of Three (LeetCode LC-1363)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1363](https://leetcode.com/problems/largest-multiple-of-three/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `largestMultipleOfThree.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. A number is divisible by 3 iff the sum of its digits is divisible by 3; maximizing the number prioritizes more digits first, then larger digits in descending order.
2. Compute `rem = sum % 3`. If `rem !== 0`, remove the single smallest digit congruent to `rem (mod 3)`; if none exists, remove the two smallest digits congruent to `3 - rem (mod 3)`.
3. Construct the string from `9` down to `0`, collapsing all-zero results like `"000"` to `"0"`.

```mermaid
flowchart TD
    A["Count digits 0..9 and total sum"] --> B{"rem = sum % 3"}
    B -- "1 or 2" --> C["Remove 1 smallest with d%3==rem, else 2 with d%3==3-rem"]
    B -- 0 --> D["Keep all digits"]
    C --> D
    D --> E["Emit 9..0; if empty return '', if leading 0 return '0'"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Counting sort over 10 digit buckets (`N <= 10^4`). |
| **Space Complexity** | $O(N)$ | Output digit buffer. |

---

## 4. Edge Cases & Boundary Conditions
- All zeros `[0, 0, 0]` or `[0, 1]` -> `"0"` (no leading zeros).
- Impossible input like `[1]` or `[2, 2]` -> `""`.
- Never needs to remove 3 digits because any 3 residues mod 3 can be reduced in at most 2 removals.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/largestMultipleOfThree.js
```
