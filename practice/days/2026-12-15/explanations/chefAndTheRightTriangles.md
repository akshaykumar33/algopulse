# Chef and The Right Triangles (CodeChef CC-RIGHTRI)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-RIGHTRI](https://www.codechef.com/problems/RIGHTRI)
- **Difficulty / Rating:** 1275
- **Tags:** codechef
- **Solution File:** `chefAndTheRightTriangles.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Compute the three squared side lengths $d_1, d_2, d_3$ of each non-collinear triangle using integer arithmetic. By Pythagoras, the triangle is right-angled iff $d_1 + d_2 = d_3$, $d_1 + d_3 = d_2$, or $d_2 + d_3 = d_1$.

## 3. Complexity
- **Time:** $O(N)$.
- **Space:** $O(1)$.
