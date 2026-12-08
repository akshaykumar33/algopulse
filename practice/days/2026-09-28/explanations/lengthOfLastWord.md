# Length of Last Word (LeetCode LC-58)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-58](https://leetcode.com/problems/length-of-last-word/)
- **Difficulty / Rating:** Easy
- **Tags:** algorithms
- **Solution File:** `lengthOfLastWord.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Return the length of the last space-delimited word in string `s`.

### Key Observations
1. Scan from right to left (`i = s.length - 1`) to skip trailing spaces first.
2. Once the first non-space character is reached, count consecutive non-space characters until hitting a space or index `-1`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Start at end of string"]
    B --> C["Skip trailing spaces"]
    C --> D["Count last word characters"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ worst case
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- Trailing spaces (`"hello   "`)
- Single character word (`"a"`)
- No spaces in input string

---

## 5. Reference Implementation
- Practice solution: [solutions/lengthOfLastWord.js](../solutions/lengthOfLastWord.js)
- Standalone mirror: [`solutions/lengthOfLastWord.js`](../../../../solutions/lengthOfLastWord.js)
