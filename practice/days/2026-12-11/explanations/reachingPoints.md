# Reaching Points (LeetCode LC-780)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-780](https://leetcode.com/problems/reaching-points/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `reachingPoints.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Forward moves `(x, x+y)` or `(x+y, y)` with positive coordinates have a unique reverse move from `(tx, ty)`: subtract the smaller from the larger.
2. Collapse repeated subtractions via Euclidean modulo (`tx %= ty` or `ty %= tx`) as long as `tx >= sx` and `ty >= sy`.
3. Once one coordinate matches (`tx === sx` or `ty === sy`), check divisibility `(ty - sy) % tx === 0` or `(tx - sx) % ty === 0`.

```mermaid
flowchart TD
    A["While tx >= sx and ty >= sy"] --> B{"tx == sx and ty == sy?"}
    B -- Yes --> C["Return true"]
    B -- No --> D{"tx > ty?"}
    D -- Yes --> E["If ty == sy return (tx-sx)%ty == 0; tx %= ty"]
    D -- No --> F["If tx == sx return (ty-sy)%tx == 0; ty %= tx"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\log(\max(tx, ty)))$ | Identical step count to the Euclidean GCD algorithm. |
| **Space Complexity** | $O(1)$ | Pure iterative arithmetic with no extra memory. |

---

## 4. Edge Cases & Boundary Conditions
- Equal coordinates `tx === ty`: impossible to step back unless already `(sx, sy)`.
- Starting point equals target `(sx, sy) === (tx, ty)` returns `true`.
- `tx = 10^9, ty = 1` reduces in a single modulo step.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/reachingPoints.js
```
