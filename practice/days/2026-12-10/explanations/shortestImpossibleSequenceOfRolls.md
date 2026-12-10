# Shortest Impossible Sequence of Rolls (LeetCode LC-2350)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2350](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `shortestImpossibleSequenceOfRolls.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Greedy Complete-Block Partition:** To construct *all* sequences of length $L$, `rolls` must contain $L$ disjoint consecutive blocks, each containing every value in $1..k$.
2. **Adversarial Witness:** If `rolls` completes $c$ full blocks (and leaves an incomplete suffix missing some value $v$), choosing the *last-appearing* value of each block followed by $v$ gives a length-$(c+1)$ sequence absent from `rolls`.
3. **Zero-Clear Timestamp Array:** Tracking `seen[x] === round` avoids resetting an array of size $k$ after each completed block.

```mermaid
flowchart TD
    A["Initialize seen[k+1], round = 1, cnt = 0"] --> B["Scan x in rolls"]
    B --> C{"seen[x] != round?"}
    C -- No --> B
    C -- Yes --> D["seen[x] = round, cnt++"]
    D --> E{"cnt == k?"}
    E -- Yes --> F["round++, cnt = 0"]
    E -- No --> B
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant R as Rolls Stream
    participant S as Round Tracker
    loop Each roll x
        R->>S: Check seen[x] != round
        alt New value in current block
            S->>S: seen[x] = round, cnt++
            opt cnt == k
                S->>S: Complete block -> round++, cnt = 0
            end
        end
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N + k)$ | Single pass over `rolls` plus $O(k)$ initialization of `seen`. |
| **Space Complexity** | $O(k)$ | `Int32Array(k + 1)` timestamp array. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- A single value in `1..k` never appears in `rolls`: `round` never reaches `2`, returning `1`.
- `k = 1`: every roll completes a block, returning `rolls.length + 1`.
- All values equal with `k >= 2`: returns `1`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/shortestImpossibleSequenceOfRolls.js
```
