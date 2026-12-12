# Plant Location (CodeChef CC-K1)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-K1](https://www.codechef.com/problems/K1)
- **Rating:** 1802
- **Solution File:** `plantLocation.js`

## 2. Core Intuition & Algorithm
We want a point $(x, y)$ on the line $Ax + By + C = 0$ minimizing:
$$f(x, y) = \sum_{i=1}^{N} \sqrt{(x - x_i)^2 + (y - y_i)^2}$$

Parameterize the line by arc length $t \in \mathbb{R}$ using an orthonormal basis aligned with the line:
- Unit normal: $\vec{n} = \frac{(A, B)}{\sqrt{A^2 + B^2}}$, unit tangent: $\vec{u} = \frac{(-B, A)}{\sqrt{A^2 + B^2}}$.
- For each warehouse $(x_i, y_i)$:
  - Parallel projection: $p_i = \frac{A y_i - B x_i}{\sqrt{A^2 + B^2}}$
  - Perpendicular distance: $h_i = \frac{A x_i + B y_i + C}{\sqrt{A^2 + B^2}}$

Then the objective reduces to a 1D strictly convex function:
$$g(t) = \sum_{i=1}^{N} \sqrt{(t - p_i)^2 + h_i^2}$$
Its derivative $g'(t) = \sum_{i=1}^{N} \frac{t - p_i}{\sqrt{(t - p_i)^2 + h_i^2}}$ is strictly increasing on $[\min p_i, \max p_i]$, negative at $\min p_i$ (for $N \ge 2$), and positive at $\max p_i$. Binary searching 100 iterations on $g'(t) = 0$ locates the unique optimum $t^*$ to full IEEE-754 `Float64` precision.

`BigInt` is used for `A * y_i - B * x_i` and `A * x_i + B * y_i + C` before dividing by $\sqrt{A^2 + B^2}$ so large integer inputs do not suffer catastrophic cancellation.

## 3. Complexity
- **Time Complexity:** $O(N \log(1/\varepsilon))$ per test case (100 bisection steps).
- **Space Complexity:** $O(N)$ for `Float64Array` projections.
