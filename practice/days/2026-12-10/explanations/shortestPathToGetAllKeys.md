# Shortest Path to Get All Keys (LeetCode LC-864)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-864](https://leetcode.com/problems/shortest-path-to-get-all-keys/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `shortestPathToGetAllKeys.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Bitmask State Space:** With $k \le 6$ keys, the set of acquired keys fits in a 6-bit mask (`0..63`). A state is `(row, col, mask)`.
2. **Unweighted Shortest Path:** Each cardinal step has unit cost, so BFS over `(row, col, mask)` finds the minimum moves upon first reaching `mask === (1 << k) - 1`.
3. **Flat TypedArray Packing:** Packing state indices into `Int32Array` and `Uint8Array` avoids string hashing and `Array.shift()` overhead.

```mermaid
flowchart TD
    A["Scan grid for start '@', count k keys"] --> B["Initialize flat BFS queue with (sr, sc, 0)"]
    B --> C{"Queue non-empty?"}
    C -- No --> D["Return -1"]
    C -- Yes --> E["Pop (r, c, mask, steps) via head pointer"]
    E --> F["Check 4 neighbors: skip walls '#' and locked doors without key"]
    F --> G{"Picked up last key?"}
    G -- Yes --> H["Return steps + 1"]
    G -- No --> I["Mark visited and enqueue unvisited nstate"]
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant Q as BFS Queue (Int32Array)
    participant G as Grid
    participant V as Visited (Uint8Array)
    Q->>G: Dequeue (r, c, mask, steps)
    loop 4 cardinal neighbors
        G->>G: Reject out-of-bounds, '#', or unowned lock
        G->>V: Compute nmask (set bit if lowercase key)
        alt nmask == allMask
            G-->>Q: Return steps + 1
        else Unvisited state
            V-->>Q: Mark visited & push (nr, nc, nmask, steps + 1)
        end
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(m \cdot n \cdot 2^k)$ | At most $30 \times 30 \times 64 = 57{,}600$ states, each expanding 4 neighbors. |
| **Space Complexity** | $O(m \cdot n \cdot 2^k)$ | Flat `Uint8Array` and `Int32Array` buffers sized `m * n * (1 << k)`. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Lock encountered before its key (`"@Aa"`): cannot pass lock without key bit set, returning `-1`.
- Acquiring all keys does not require opening every lock: BFS terminates immediately once `nmask === allMask`.
- Re-visiting a cell is allowed and necessary after picking up a new key (`nmask` changes the state).

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/shortestPathToGetAllKeys.js
```
