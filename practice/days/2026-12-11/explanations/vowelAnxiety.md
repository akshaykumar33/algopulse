# Vowel Anxiety (CodeChef CC-VOWANX)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-VOWANX](https://www.codechef.com/problems/VOWANX)
- **Rating:** 1823
- **Solution File:** `vowelAnxiety.js`

## 2. Core Intuition & Algorithm
Explicitly reversing the prefix on every vowel costs $O(N^2)$ and times out for $\sum N \le 10^6$.

Instead, maintain a double-ended byte buffer (`buf[left .. right - 1]`) along with a boolean orientation flag `rev`:
- Initially `left = right = N`, `rev = false`.
- Scanning characters $c = S[0 \dots N-1]$:
  - If $c \in \{a, e, i, o, u\}$, reversing the prefix before $c$ simply toggles `rev = !rev`.
  - Appending $c$ to the logical end places $c$ at `--left` if `rev` is `true`, or at `right++` if `rev` is `false`.
- At the end, if `rev` is `false` read `buf[left .. right - 1]` forward; otherwise read it in reverse.

```mermaid
flowchart LR
  S["Read char c"] --> V{"Is vowel?"}
  V -- Yes --> F["rev = !rev"] --> P
  V -- No --> P{"rev?"}
  P -- true --> L["buf[--left] = c"]
  P -- false --> R["buf[right++] = c"]
```

Reusing preallocated `Uint8Array` buffers across test cases avoids $O(T)$ allocations and converts bytes to ASCII via `Buffer.toString('ascii')` without call-stack limits.

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case, $O(\sum N)$ overall.
- **Space Complexity:** $O(\max N)$ reusable buffer.
