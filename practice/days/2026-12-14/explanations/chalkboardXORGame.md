# Chalkboard XOR Game (LeetCode LC-810)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-810](https://leetcode.com/problems/chalkboard-xor-game/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `chalkboardXORGame.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Let $X = \bigoplus_{i=0}^{n-1} \text{nums}[i]$.
- If $X = 0$, Alice starts her turn with XOR equal to `0` and wins immediately.
- If $X \neq 0$ and $n$ is even, not all elements can equal $X$ (otherwise their even-count XOR would be `0`), so Alice can always erase an element $a \neq X$, leaving Bob with an odd-length array of non-zero XOR. By induction, Bob either makes the XOR `0` (losing) or hands back an even-length non-zero XOR state, so Alice always wins.
- Conversely, if $X \neq 0$ and $n$ is odd, every non-losing move Alice makes leaves Bob with an even-length non-zero XOR state, so Bob wins.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Single pass to compute the XOR sum of `nums`. |
| **Space Complexity** | $O(1)$ | Constant extra variables. |
| **Numeric Range** | $< 2^{16}$ | Elements and XOR stay within 16-bit unsigned integers. |

---

## 4. Edge Cases
- **Single element (`n = 1`):** Wins iff `nums[0] === 0`.
- **Even length with duplicate elements:** Alice still always has a safe move unless `X === 0` (already won).
