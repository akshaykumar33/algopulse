# Parsing A Boolean Expression (LeetCode LC-1106)

- **Platform / ID:** LeetCode [LC-1106](https://leetcode.com/problems/parsing-a-boolean-expression/) (`Hard`)
- **Solution File:** `parsingABooleanExpression.js`

## Core Intuition
Evaluate iteratively with a single stack, skipping `','` tokens. Push operators (`!`, `&`, `|`), `'('`, `'t'`, and `'f'`. Upon reading `')'`, pop boolean values until `'('` while tracking `hasT` and `hasF`, pop `'('` and the operator `op`, and push the evaluated `'t'`/`'f'` back onto the stack.

## Complexity
- **Time:** $O(n)$.
- **Space:** $O(n)$.
