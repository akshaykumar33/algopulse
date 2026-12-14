# Split Message Based on Limit (LeetCode LC-2468)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2468](https://leetcode.com/problems/split-message-based-on-limit/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `splitMessageBasedOnLimit.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- If the message is split into $b$ parts, part $a \in [1, b]$ has suffix `<a/b>` of length $3 + \text{digits}(a) + \text{digits}(b)$, leaving `limit - 3 - digits(a) - digits(b)` message characters.
- Total message capacity across $b$ parts is $b \cdot (\text{limit} - 3 - \text{digits}(b)) - \sum_{a=1}^b \text{digits}(a)$.
- Scan $b = 1 \dots n$ while maintaining the running sum $\sum \text{digits}(a)$. Stop if `3 + 2 * digits(b) >= limit` (no positive capacity remains for the last part) and pick the smallest $b$ whose capacity is $\ge n$.
- Because $b$ is minimal and $\text{digits}(b-1) \le \text{digits}(b)$, the first $b - 1$ parts cannot hold all $n$ characters, guaranteeing the last part is non-empty.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Linear scan over $b \le n$ followed by one slice pass to build the $b$ strings. |
| **Space Complexity** | $O(n)$ | Output array of parts totaling $O(n)$ characters. |
| **Numeric Range** | $\le 10^8$ | $n, \text{limit} \le 10^4$, so `b * limit <= 10^8`. |

---

## 4. Edge Cases
- **`limit <= 5`:** Even `<1/1>` takes 5 characters leaving $\le 0$ message capacity, so returns `[]`.
- **Impossible jump at power of 10:** Checking $b$ sequentially (rather than binary searching across digit-length boundaries) avoids non-monotonicity when `digits(b)` increases.
