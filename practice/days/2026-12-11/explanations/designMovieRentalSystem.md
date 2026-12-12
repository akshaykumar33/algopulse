# Design Movie Rental System (LeetCode LC-1912)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1912](https://leetcode.com/problems/design-movie-rental-system/)
- **Difficulty:** Hard
- **Tags:** Design, Heap, Hash Map, Lazy Deletion
- **Solution File:** `designMovieRentalSystem.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Integer Key Packing:** With `shop < 300005`, `movie <= 10000`, and `price <= 10000`:
   - `(shop, movie)` packs uniquely into `key = shop * 10001 + movie`.
   - Unrented `(price, shop)` packs in lexicographical order into `price * 300005 + shop`.
   - Rented `(price, shop, movie)` packs in lexicographical order into `price * (300005 * 10001) + key` ($\le 3.01 \cdot 10^{13} < 2^{53} - 1$).
2. **Lazy-Deletion Heaps:** Maintain one min-heap `avail.get(movie)` per movie for unrented copies, one global `rentedHeap` for rented copies, and a `rented` `Set` as the source of truth.
3. **Top-5 Extraction:** Both `search(movie)` and `report()` pop from their min-heap, skipping stale (wrong rental state) and duplicate codes, collect up to 5 valid items, and push those $\le 5$ valid items back.

```mermaid
flowchart TD
    A[rent shop, movie] --> B[Add key to rented Set & push to rentedHeap]
    C[drop shop, movie] --> D[Delete key from rented Set & push to avail movie]
    E[search / report] --> F[Pop top 5 valid unique codes from heap]
    F --> G[Re-push those <= 5 valid codes back]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Constructor** | $O(E \log E)$ | Inserts $E$ entries into per-movie numeric min-heaps. |
| **Per Query** | $O(\log E)$ amortized | Each `rent`/`drop` adds at most 1 lazy entry; `search`/`report` restore at most 5 items. |
| **Space Complexity** | $O(E + Q)$ | Maps/heaps store initial entries plus at most $Q$ lazy insertions. |

---

## 4. Edge Cases & Boundary Conditions
- **Duplicate heap entries from repeated `rent`/`drop`:** Because identical packed codes pop consecutively from the min-heap, tracking `lastCode` skips duplicates in $O(1)$.
- **Missing movie in `search` or empty `report`:** Returns `[]`.

---

## 5. Idiomatic Implementation
Reference: `solutions/designMovieRentalSystem.js`
