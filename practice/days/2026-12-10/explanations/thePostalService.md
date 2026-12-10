# The Postal Service (CodeChef CC-POSTAL)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-POSTAL](https://www.codechef.com/problems/POSTAL)
- **Solution File:** `thePostalService.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Postmen moving at $\pm 1\text{ m/s}$ bounce elastically on contact without losing time, preserving their left-to-right order $0, 1, \ldots, N-1$ forever.
1. **Position via Ghost Particles:** Ignoring labels, the multiset of positions at time $T$ is $\{X_j + dir_j \cdot T\}$ ($dir_j = -1$ for North/`0`, $+1$ for South/`1`). Because relative order never changes, postman $I$'s position at time $T$ is the $I$-th smallest value in the union of the two sorted arrays $\{A_i + T\}$ (going South) and $\{B_j - T\}$ (going North), found in $O(\log N)$ by binary search.
2. **Collision Attribution:** A collision occurs for every pair $(a, b)$ with $a < b$, $D_a = 1$, $D_b = 0$ at time $\tau = \frac{X_b - X_a}{2}$. At that exact instant $\tau$, every $+1$ ghost with $j < a$ and every $-1$ ghost with $k < b$ is strictly to the left of the meeting point, while all others (except $a, b$) are strictly to the right. Thus the meeting involves postmen **$L$ and $L + 1$**, where $L = prefPlus[a] + prefMinus[b]$.
3. **Querying Collisions:** Store $2\tau = X_b - X_a$ in `col[L]` and `col[L + 1]`, sort each postman's list, and count entries $\le 2T$ via `upperBound`.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N^2 \log N + Q \log N)$ per test case ($N \le 500, Q \le 1000$).
- **Space Complexity:** $O(N^2)$ for collision lists (`<= 125,000` entries total).

---

## 4. Edge Cases & Boundary Conditions
- Exact half-integer collision times ($X_b - X_a$ odd): comparing $X_b - X_a \le 2T$ avoids floating-point error.
- Queries at exact collision time $T = \tau$: included via `<= 2T`.
- Coordinates up to $2 \cdot 10^9$ and negatives down to $-10^9$: stored in `Float64Array`.

---

## 5. Reference Implementation
`solutions/thePostalService.js`
