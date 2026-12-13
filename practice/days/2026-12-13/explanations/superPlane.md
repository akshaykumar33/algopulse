# Super-plane (CodeChef CC-SUPERPLN)

- **ID:** CC-SUPERPLN | **Rating:** 1875 | **File:** `solutions/superPlane.js`

## Core Insight
Dunno's route is completely deterministic: from city $c$ at time $t$, he takes the unique flight with minimal departure time $T_1 \ge t$. Grouping flights by departure city and sorting by $T_1$ lets us simulate each hop via binary search. If a flight is revisited or no departing flight with $T_1 \ge t$ exists before reaching $(C_{\text{end}}, \le T_{\text{end}})$, output `No`.

## Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- $N = 0$ (no flights) returns `Yes 0` if already at destination on time, else `No`. Negative time points are handled naturally.
