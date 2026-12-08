# Rapid Re-Orderings (CodeChef CC-RPDRDNG)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-RPDRDNG](https://www.codechef.com/problems/RPDRDNG)
- **Difficulty / Rating:** 1846
- **Tags:** codechef
- **Solution File:** `rapidReOrderings.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Reconstruct sorted array `A` of length `N` from shuffled medians `B` of all prefix/suffix subarrays.

### Key Observations
1. The `2N` prefix and suffix medians contain each distinct element of sorted `A` cleanly, allowing recovery of candidate distinct sorted elements `a`.
2. Verify candidate `a` has length `N`, regenerate its exact `2N` prefix (`a[k >> 1]`) and suffix (`a[k + ((n - 1 - k) >> 1)]`) medians, sort, and compare element-by-element with sorted `B`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Sort B and deduplicate to candidate A"]
    B --> C["Check |A| == N"]
    C --> D["Recompute prefix/suffix medians and verify multiset equality with B"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N \log N)$ per test case
- **Space Complexity:** $O(N)$

---

## 4. Edge Cases & Boundary Conditions
- Mismatched duplicate counts or fewer than `N` unique values return `-1`
- $N = 1$ returns the value if duplicated twice

---

## 5. Reference Implementation
- Practice solution: [solutions/rapidReOrderings.js](../solutions/rapidReOrderings.js)
- Standalone mirror: [`solutions/rapidReOrderings.js`](../../../../solutions/rapidReOrderings.js)
