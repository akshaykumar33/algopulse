# Circle of death (CC-CIRKILL)

- **Link:** [CIRKILL](https://www.codechef.com/problems/CIRKILL)
- **Core Insight:** Out of $\binom{N}{3}(N-3)$ equiprobable placements, a triple $(T_1, T_2, T_3)$ defines a unique circle iff the points are non-collinear ($\text{cross} \neq 0$). Point $D$ lies inside or on the circumcircle iff the $3 \times 3$ `inCircle` determinant $\det(A-D, B-D, C-D)$ shares sign with $\text{cross}(B-A, C-A)$ (or is $0$).
- **Algorithm:** Enumerate all $\binom{N}{3}$ triples and $N - 3$ fourth points using exact integer arithmetic ($|\det| \le 1.2 \cdot 10^9$).
- **Complexity:** $O(N^4)$ time, $O(N)$ space.
