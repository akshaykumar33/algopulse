# Distinct 2 Subarray (CodeChef CC-DIS2SUB)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DIS2SUB](https://www.codechef.com/problems/DIS2SUB)
- **Difficulty / Rating:** 870
- **Tags:** codechef
- **Solution File:** `distinct2Subarray.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Find minimum subarray length containing exactly `2` distinct elements (`-1` if impossible).

### Key Observations
1. Any subarray containing two adjacent distinct elements `A[i] != A[i+1]` has length `2` and exactly `2` distinct elements — the shortest possible length (`>= 2`).
2. If all elements are equal (`prev === cur` everywhere), no subarray has 2 distinct elements, so output `-1`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Scan adjacent pairs in array"]
    B --> C["Any mismatch gives length 2 immediately"]
    C --> D["All identical -> return -1"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case
- **Space Complexity:** $O(1)$ auxiliary

---

## 4. Edge Cases & Boundary Conditions
- $N = 1$ always outputs `-1`
- All equal array outputs `-1`

---

## 5. Reference Implementation
- Practice solution: [solutions/distinct2Subarray.js](../solutions/distinct2Subarray.js)
- Standalone mirror: [`solutions/distinct2Subarray.js`](../../../../solutions/distinct2Subarray.js)
