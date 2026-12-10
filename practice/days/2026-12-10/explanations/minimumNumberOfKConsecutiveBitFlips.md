# Minimum Number of K Consecutive Bit Flips (LeetCode LC-995)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-995](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumNumberOfKConsecutiveBitFlips.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Forced Left-to-Right Greedy:** Index `0` can only be toggled by flipping `[0, k-1]`. Proceeding left-to-right, at index `i`, if the effective bit `(nums[i] ^ flip)` is `0`, a flip starting at `i` is mandatory.
2. **Difference Array for Active Flips:** Storing flip expirations in `diff[i + k] ^= 1` maintains the current parity `flip` in $O(1)$ per index.
3. **Impossibility Criterion:** If a flip is required at `i` with `i + k > n`, no valid sequence exists (`-1`).

```mermaid
flowchart TD
    A["Initialize diff[n+1], flip = 0, ans = 0"] --> B["Loop i = 0..n-1"]
    B --> C["flip ^= diff[i]"]
    C --> D{"(nums[i] ^ flip) == 0?"}
    D -- No --> B
    D -- Yes --> E{"i + k > n?"}
    E -- Yes --> F["Return -1"]
    E -- No --> G["ans++, flip ^= 1, diff[i+k] ^= 1"]
    G --> B
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant A as Array nums
    participant D as Diff Tracker
    loop i = 0 to n-1
        D->>D: flip ^= diff[i]
        A->>D: Check effective bit nums[i] ^ flip
        alt Effective bit == 0
            D->>D: If i + k > n return -1 else flip ^= 1, diff[i+k] ^= 1, ans++
        end
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Single linear pass over `nums` with $O(1)$ work per position. |
| **Space Complexity** | $O(N)$ | Uses a compact `Uint8Array(n + 1)` without mutating the input array. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- `k = 1`: flips every `0` independently, always feasible.
- `k = n`: feasible iff `nums` is all `0`s (1 flip) or all `1`s (0 flips).
- Already all `1`s: zero flips needed, returns `0`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/minimumNumberOfKConsecutiveBitFlips.js
```
