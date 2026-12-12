# Guess the Word (LeetCode LC-843)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-843](https://leetcode.com/problems/guess-the-word/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `guessTheWord.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Each guess `w` partitions the remaining candidate set `cand` into 7 buckets by exact match count `0..6`.
2. Using a minimax heuristic, pick the candidate `w` whose largest bucket size `max(counts[0..6])` is minimized, guaranteeing maximum worst-case pruning.
3. Filter `cand` to words whose match count with `best` equals `master.guess(best)` until `6` is returned.

```mermaid
flowchart TD
    A["cand = all words"] --> B["Score each w in cand by max bucket size"]
    B --> C["res = master.guess(best)"]
    C --> D{"res == 6?"}
    D -- Yes --> E["Done"]
    D -- No --> F["Filter cand to match(best, u) == res"]
    F --> B
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(G \cdot |W|^2)$ | At most `G <= 30` rounds with `|W| <= 100` and 6-char comparisons. |
| **Space Complexity** | $O(|W|)$ | Candidate list and a 7-element `Int32Array` bucket counter. |

---

## 4. Edge Cases & Boundary Conditions
- Single-word input (`cand.length === 1`) guesses immediately on turn 1.
- Two-word input finishes within 2 guesses.
- Clustered words differing in 1-2 characters are pruned systematically via minimax.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/guessTheWord.js
```
