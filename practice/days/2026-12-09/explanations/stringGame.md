# String Game (CodeChef CC-ABSTRING)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ABSTRING](https://www.codechef.com/problems/ABSTRING)
- **Difficulty / Rating:** 1102
- **Tags:** strings, greedy
- **Solution File:** `stringGame.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Alice and Bob can construct identical final strings $A = B$ if and only if every character in $S$ occurs an even number of times (so each pair of identical characters can be appended identically by Alice and Bob in consecutive turns).

```mermaid
flowchart TD
    A["Read N, S"] --> B{"N even?"}
    B -- No --> C["Output NO"]
    B -- Yes --> D["Count 26 letter frequencies"]
    D --> E{"All counts even?"}
    E -- Yes --> F["Output YES"]
    E -- No --> C
```

---

## 3. Complexity
- **Time Complexity:** $O(N + 26)$ per test case
- **Space Complexity:** $O(1)$ auxiliary (`Int32Array(26)`)
