# Text Justification (LeetCode LC-68)

- **Platform / ID:** LeetCode [LC-68](https://leetcode.com/problems/text-justification/) (`Hard`)
- **Solution File:** `textJustification.js`

## Core Intuition
Greedily pack as many words `words[i..j-1]` into each line as fit with at least one space between adjacent words.
- If the line is the last line or contains a single word, join words with `' '` and pad spaces on the right to `maxWidth`.
- Otherwise, distribute `totalSpaces = maxWidth - wordsLen` evenly across `count - 1` gaps, giving one extra space to the leftmost `totalSpaces % (count - 1)` gaps.

## Complexity
- **Time:** $O(\sum |\text{words}[i]|)$.
- **Space:** $O(\sum |\text{words}[i]|)$ for the output lines.
