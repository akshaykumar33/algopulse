# Merge k Sorted Lists (LeetCode LC-23)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-23](https://leetcode.com/problems/merge-k-sorted-lists/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `mergeKSortedLists.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Pairwise Divide-and-Conquer:** Merging $k$ sorted lists pairwise in $\lceil \log_2 k \rceil$ rounds avoids maintaining a priority queue while keeping total work $O(N \log k)$.
2. **In-Place Pointer Rewiring:** `mergeTwo` splices existing `ListNode` references via a lightweight sentinel object without allocating new nodes.
3. **Bottom-Up Iterative Pairing:** Halving the active list count iteratively uses $O(1)$ auxiliary recursion stack.

```mermaid
flowchart TD
    A{"lists.length == 0?"} -- Yes --> B["Return null"]
    A -- No --> C["Copy lists array into working slice"]
    C --> D{"Active count len > 1?"}
    D -- No --> E["Return arr[0]"]
    D -- Yes --> F["Merge pairs (arr[i], arr[i+1]) into next round"]
    F --> D
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant R as Round Controller
    participant M as mergeTwo(a, b)
    R->>M: Pair adjacent sorted lists
    loop While both heads non-null
        M->>M: Attach smaller node to tail.next
    end
    M-->>R: Attach remaining tail and return head
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log k)$ | Each of the $N$ total nodes participates in at most $\lceil \log_2 k \rceil$ two-way merges. |
| **Space Complexity** | $O(k)$ | Working array of $k$ head pointers; zero new `ListNode` allocations. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Empty input `[]` or `[[]]` (`[null]`): returns `null`.
- Odd number of lists in a round: trailing unpaired list carries over untouched to the next round.
- Negative node values (`-10^4`) and duplicate values across lists: `<=` preserves stable order.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/mergeKSortedLists.js
```
