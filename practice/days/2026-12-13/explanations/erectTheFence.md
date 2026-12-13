# Erect the Fence (LeetCode LC-587)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-587](https://leetcode.com/problems/erect-the-fence/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, geometry, convex-hull
- **Solution File:** `erectTheFence.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Andrew's Monotone Chain with Collinear Points:** Sort points lexicographically by $(x, y)$. Build the lower hull left-to-right and the upper hull right-to-left.
2. **Strict Negative Cross-Product Pop:** Pop from the stack only when the 2D cross product $(A - O) \times (B - O) < 0$ (strictly clockwise turn). Keeping `== 0` retains every tree lying collinearly along the hull edges.
3. **Deduplication:** Endpoints (and all points when the entire set is collinear) appear in both lower and upper hulls; deduplicate via integer key `x * 100000 + y` in a `Set`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log n)$ | Dominated by sorting points; both hull sweeps and deduplication are $O(n)$. |
| **Space Complexity** | $O(n)$ | Sorted copy, lower/upper hull stacks, and `Set`. |
| **Recursion Depth** | $O(1)$ | Fully iterative. |

---

## 4. Edge Cases & Boundary Conditions
- **$n \le 3$:** Every point lies on the perimeter; return `trees` directly.
- **All points collinear:** Strict `< 0` keeps all points on both chains; `Set` deduplicates cleanly.
- **Boundary points on vertical/horizontal edges:** Preserved by lexicographic sort + `< 0` pop condition.
