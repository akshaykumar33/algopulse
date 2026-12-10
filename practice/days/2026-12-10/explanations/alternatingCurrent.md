# Alternating Current (Codeforces 343B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [343B](https://codeforces.com/problemset/problem/343/B)
- **Difficulty / Rating:** 1600
- **Tags:** data structures, greedy, implementation
- **Solution File:** `alternatingCurrent.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Top-Over vs. Bottom-Over Cancellation:** Two consecutive identical crossings (`++` or `--`) mean one wire goes over the other and immediately back over in the opposite direction of a loop—pulling the wire off removes both crossings without moving the endpoints.
2. **Opposite Crossings (`+-` or `-+`):** Opposite adjacent crossings form a half-twist / full revolution around the other wire that cannot be undone locally without unplugging.
3. **Stack Reduction:** Because cancelling any identical pair produces a unique normal form (independent of cancellation order, a confluent rewrite system), a single left-to-right stack pass that pops whenever the incoming character matches the stack top determines untanglability: `Yes` iff the stack is empty at the end.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ | Single pass over the string of length $n \le 10^5$. |
| **Space Complexity** | $O(n)$ | `Uint8Array` stack of size $n$. |

---

## 4. Edge Cases & Boundary Conditions
- **Odd length $n$:** Always leaves at least one crossing on the stack (`No`), e.g. `-`.
- **Alternating string `+-+-...`:** Worst case where no characters cancel and the stack reaches size $n$.
- **Exact output casing:** Must print `Yes` / `No` (Title Case).
