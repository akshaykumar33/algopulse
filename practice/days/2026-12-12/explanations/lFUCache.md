# LFU Cache (LeetCode LC-460)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-460](https://leetcode.com/problems/lfu-cache/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `lFUCache.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain `keyMap: key -> node` and `freqMap: freq -> doubly-linked list` ordered by recency (newest at head, LRU at tail).
2. Track `minFreq` globally. On `get` or existing `put`, remove the node from its frequency list (incrementing `minFreq` if that list was `minFreq` and became empty), increment `node.freq`, and insert at the head of the new list.
3. On capacity eviction, remove `tail.prev` from `freqMap.get(minFreq)` and insert the new key with `freq = 1` and `minFreq = 1`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(1)$ per `get` and `put` |
| **Space Complexity** | $O(\text{capacity})$ |

---

## 4. Edge Cases & Boundary Conditions
- Tie-breaking among keys with identical `minFreq` evicts the least recently used (`tail.prev`).
- Updating an existing key increments its frequency just like `get`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/lFUCache.js
```