# Correct Bracket Sequence Editor (Codeforces 670E)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [670E](https://codeforces.com/problemset/problem/670/E)
- **Difficulty / Rating:** 1700
- **Tags:** data structures, dsu, strings
- **Solution File:** `correctBracketSequenceEditor.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Precompute the matching bracket partner `pair[i]` for every position $1 \le i \le n$ in one linear pass using a stack.
- Maintain the remaining characters in a doubly linked list using `Int32Array` `prev` and `next` with sentinels $0$ and $n+1$.
- Moving `L` or `R` is $O(1)$ via `prev[cur]` / `next[cur]`.
- Because every `D` removes a complete balanced sub-expression `[l, r]` ($l < r$), any previously deleted sub-expressions inside `[l, r]` were already unlinked while `l` and `r` remain intact. Thus deleting `[l, r]` takes $O(1)$ by linking `prev[l]` directly to `next[r]`.

## 3. Complexity
- **Time Complexity:** $O(n + m)$.
- **Space Complexity:** $O(n)$.
