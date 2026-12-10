# One To Three (CodeChef CC-ONETOTHREE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ONETOTHREE](https://www.codechef.com/problems/ONETOTHREE)
- **Solution File:** `oneToThree.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
An index $i$ ($1 < i < N$) can be flipped ($A_i \gets 4 - A_i$) iff $A_{i-1} + A_{i+1} = 4$.
1. **Role of `2`s:** A `2` never changes ($4 - 2 = 2$), and $2 + x = 4 \iff x = 2$. Thus:
   - Any `3` flanked by two `2`s (`2, 3, 2`) immediately becomes `1` without affecting neighbors.
   - Any element with exactly one adjacent `2` can never be flipped.
2. **Transition-Count Invariant on `{1, 3}` Blocks:** Removing `2`s splits the array into independent maximal contiguous blocks of `{1, 3}` whose endpoints never change. Inside a block $B[0..m-1]$, flipping $B[i]$ requires $(B[i-1], B[i+1])$ to be $(1, 3)$ or $(3, 1)$, which merely slides the boundary between `1` and `3` without changing:
   - $B[0]$ and $B[m-1]$,
   - the number of adjacent transitions $trans = |\{p : B[p] \neq B[p+1]\}|$.
3. **Minimum `3`s:** If $trans = 0$, the block is all `1`s ($0$ threes) or all `3`s ($m$ threes). Otherwise, compressing each run of `3`s to length $1$ gives:
   - $trans / 2$ threes if $B[0] = 1, B[m-1] = 1$,
   - $trans / 2 + 1$ threes if $B[0] = 3, B[m-1] = 3$,
   - $(trans + 1) / 2$ threes if $B[0] \neq B[m-1]$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N)$ per test case, $O(\sum N)$ total.
- **Space Complexity:** $O(N)$ for the array.

---

## 4. Edge Cases & Boundary Conditions
- `2, 3, 2` patterns must be reduced to `2, 1, 2` before segmenting by `2`s (a `1` between `2`s counts as a length-1 `{1, 3}` block).
- Blocks of length $1$ or $2$ have $trans \le 1$, handled uniformly by the formula.

---

## 5. Reference Implementation
`solutions/oneToThree.js`
