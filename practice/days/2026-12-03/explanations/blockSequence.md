# Block Sequence (Codeforces 1881E)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1881E](https://codeforces.com/problemset/problem/1881/E)
- **Difficulty / Rating:** 1500
- **Tags:** dp
- **Solution File:** `blockSequence.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Algorithm
Minimum deletions to partition array `a` into valid `[len, v1..v_len]` blocks.

### Key Observations
1. Process suffix DP `dp[i]` = min deletions needed for `a[i..n-1]`, initialized with `dp[n] = 0`.
2. At index `i`, either delete `a[i]` (`dp[i + 1] + 1`), or use `a[i]` as a block header jumping to `i + 1 + a[i]` (`dp[i + 1 + a[i]]`) if in bounds.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Set dp[n] = 0 and walk backward i = n-1..0"]
    B --> C["Option 1: delete a[i] -> dp[i+1] + 1"]
    C --> D["Option 2: keep block if i+1+a[i] <= n -> dp[i+1+a[i]]"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case
- **Space Complexity:** $O(N)$

---

## 4. Edge Cases & Boundary Conditions
- Out-of-bounds `a[i] >= n - i` can only be deleted
- All valid jumps can leave `0` deletions

---

## 5. Reference Implementation
- Practice solution: [solutions/blockSequence.js](../solutions/blockSequence.js)
- Standalone mirror: [`solutions/blockSequence.js`](../../../../solutions/blockSequence.js)
