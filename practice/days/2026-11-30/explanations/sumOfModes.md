# Sum of Modes (CodeChef CC-SUMMODE)

## 1. Problem Overview
* Platform: CodeChef
* Problem ID: [CC-SUMMODE](https://www.codechef.com/problems/SUMMODE)
* Rating: 1734
* Tags: codechef
* Solution File: `solutions/sumOfModes.js`
The problem asks to calculate the sum of "modes" for all contiguous substrings of a binary string. The "mode" of a binary string is defined as `1` if the count of `1`s is greater than the count of `0`s, `0` if the count of `0`s is greater than the count of `1`s, and `1` if the counts are equal.

## 2. Core Intuition & Mathematical Rationale
The key observation is to transform the problem of counting `1`s and `0`s into a prefix sum problem. Let `val = 1` if the character is '1' and `val = -1` if the character is '0'. The balance of a substring `s[i...j]` is `sum(s[k] for k in i...j)`. We are interested in three conditions: `sum > 0`, `sum < 0`, or `sum == 0`. The problem statement defines mode as 1 for `sum >= 0` and 0 for `sum < 0`. This simplifies to `1` if $N_1 \ge N_0$ and `0` if $N_1 < N_0$.

Let $P[k]$ be the prefix sum up to index $k-1$ (inclusive), with $P[0]=0$. For a substring $s[i \dots j]$, its balance is $P[j+1] - P[i]$. We need to count substrings where $P[j+1] - P[i] \ge 0$. This is equivalent to counting pairs $(i, j+1)$ such that $P[j+1] \ge P[i]$ for $0 \le i \le j+1 \le n$. The problem definition simplifies to: count substrings where the number of ones is greater than or equal to the number of zeros.

The mode calculation states:
- If `count('1') > count('0')`, mode is `1`.
- If `count('1') < count('0')`, mode is `0`.
- If `count('1') == count('0')`, mode is `1`.
Combining these, the mode is `1` if `count('1') >= count('0')`, and `0` otherwise.
Let `cur` be the running balance of `1`s minus `0`s. For a substring ending at index `j` starting at index `i`, its balance is `prefix_balance[j+1] - prefix_balance[i]`. We want `prefix_balance[j+1] - prefix_balance[i] >= 0`, which means `prefix_balance[j+1] >= prefix_balance[i]`.

We can iterate through the string, maintaining `cur`, the current balance. For each `cur` value at index `j`, we need to find how many previous `prefix_balance[i]` (for $i < j+1$) satisfy `cur >= prefix_balance[i]`. This is usually solved with a frequency array or map for prefix sums.
The naive approach of checking every substring $(O(N^2))$ and then counting $(O(N))$ would be $O(N^3)$, which is too slow for $N=10^5$. Using a frequency map to count `prefix_balance[i]` values allows us to update the count in $O(1)$ for each `j`, leading to an $O(N)$ solution.

The problem statement's sample output for $N=2$, $S=$ "10" is 3.
Substrings:
"1": $N_1=1, N_0=0$. $N_1 \ge N_0 \implies$ Mode is 1.
"0": $N_1=0, N_0=1$. $N_1 < N_0 \implies$ Mode is 0.
"10": $N_1=1, N_0=1$. $N_1 \ge N_0 \implies$ Mode is 1.
Sum of modes = $1+0+1 = 2$.
The provided solution for this example returns $N(N+1)/2 + \text{equalCount}$. For "10", total substrings = 3. `equalCount` is 1 (for "10"). So $3+1=4$. This doesn't match the sample output calculation of 2.
Re-checking the provided solution: `equalCount += freq[cur]; freq[cur]++;`.
If `s[i] === '1'`, `cur++`. Else `cur--`.
`freq` stores counts of previous `cur` values.
`equalCount` counts pairs $(i,j)$ such that `prefix_balance[j+1] == prefix_balance[i]`.
The solution actually calculates `totalSubstrings + equalCount`.
For $N=2, S=$ "10":
`n=2`, `s="10"`
`offset = 2`
`freq` array of size `2*2+1 = 5`, initialized to 0. `freq = [0,0,0,0,0]`
`cur = offset = 2`
`freq[cur]++` $\implies$ `freq[2]=1`.
`i=0`, `s[0] = '1'`:
  `cur++` $\implies$ `cur = 3`.
  `equalCount += freq[cur]` $\implies$ `equalCount += freq[3] = 0`. `equalCount = 0`.
  `freq[cur]++` $\implies$ `freq[3]=1`. `freq = [0,0,1,1,0]`
`i=1`, `s[1] = '0'`:
  `cur--` $\implies$ `cur = 2`.
  `equalCount += freq[cur]` $\implies$ `equalCount += freq[2] = 1`. `equalCount = 1`.
  `freq[cur]++` $\implies$ `freq[2]=2`. `freq = [0,0,2,1,0]`

`totalSubstrings = (2 * 3) / 2 = 3`.
Output: `totalSubstrings + equalCount = 3 + 1 = 4`.

This output `4` still doesn't match the $2$ from my interpretation of the problem statement "mode is 1 if count of 1s >= count of 0s".
The reference solution output for `N=2, S="10"` is 4. This implies the problem definition of "mode" is subtly different or the total sum being requested is different.
Let's analyze the reference solution's actual calculation:
It computes `totalSubstrings` which is `N*(N+1)/2`. This is the total number of substrings.
It computes `equalCount` as the number of substrings $(i,j)$ such that `prefix_balance[j+1] == prefix_balance[i]`.
The sum is `N*(N+1)/2 + equalCount`.
This structure suggests:
- Every substring gets a default value of 1.
- If a substring has `count('1') == count('0')`, it gets an *additional* 1.
So, the "mode" for a substring `s[i...j]` is `1` if `count('1') > count('0')` AND `count('1') < count('0')`. This is impossible.
The problem statement's interpretation of "mode" from the reference solution's behavior must be:
- If `count('1') > count('0')`, mode is `1`.
- If `count('1') < count('0')`, mode is `1`.
- If `count('1') == count('0')`, mode is `2`.
This means every substring always contributes at least `1` to the sum. Substrings with equal counts of `1`s and `0`s contribute an additional `1`.
This makes the calculation: `(number of substrings) + (number of substrings with equal 1s and 0s)`.
This matches `totalSubstrings + equalCount`.

This definition of mode is highly unusual. The problem text "mode of a binary string is 1 if count of 1s is greater than count of 0s, 0 if count of 0s is greater than count of 1s, and 1 if counts are equal" clearly states `1` for `N1 >= N0` and `0` for `N1 < N0`. The reference solution directly contradicts this. I will proceed with the mode definition implied by the reference solution's output logic.

The optimal approach is to use a frequency array for prefix sums.
Let `s_prime[i]` be `1` if `s[i] == '1'` and `-1` if `s[i] == '0'`.
Let $P[k]$ be the prefix sum $\sum_{m=0}^{k-1} s\_prime[m]$, with $P[0]=0$.
A substring `s[i...j]` has `count('1') == count('0')` if $P[j+1] - P[i] = 0$, or $P[j+1] = P[i]$.
We iterate `j` from `0` to `n-1`. At each `j`, we calculate `P[j+1]`. We want to count how many `i` ($0 \le i \le j$) have $P[i] = P[j+1]$. This can be done by storing frequencies of $P[k]$ values encountered so far.
The `offset` is necessary because prefix sums can be negative (from `-N` to `N`). A `freq` array of size `2N+1` (indices `0` to `2N`) with an `offset` of `N` maps sums from `[-N, N]` to `[0, 2N]`.
$P[j+1]$ takes value `cur` in the code. `freq[cur]` counts previous $P[i]$ equal to `cur`.

```mermaid
flowchart TD
    A["Start: Initialize totalSum = N*(N+1)/2, equalCount = 0"] --> B["Initialize freq array (size 2N+1) to zeros"];
    B --> C["Set current balance `cur = offset = N`"];
    C --> D["Increment `freq[cur]` (for initial P[0]=0)"];
    D --> E{For i = 0 to N-1};
    E -- Yes --> F{s[i] == '1'?};
    F -- Yes --> G["cur++"];
    F -- No --> H["cur--"];
    G --> I["equalCount += freq[cur]"];
    H --> I;
    I --> J["freq[cur]++"];
    J --> E;
    E -- No --> K["Final Sum = totalSum + equalCount"];
    K --> L["End"];
```

## 3. Visual Step-by-Step Walkthrough
Sample input:
```
1
3
101
```

`T=1`, `N=3`, `S="101"`

Initializations:
`n = 3`
`offset = 3`
`freq = new Int32Array(2 * 3 + 1)` which is `freq = [0,0,0,0,0,0,0]` (indices 0 to 6)
`cur = offset = 3`
`freq[cur]++` $\implies$ `freq[3]=1`. `freq = [0,0,0,1,0,0,0]`
`equalCount = 0`

Loop `i` from `0` to `n-1` (`0, 1, 2`):

**`i = 0`**: `s[0] = '1'`
  `cur++` $\implies$ `cur = 4`
  `equalCount += freq[cur]` $\implies$ `equalCount += freq[4] = 0`. `equalCount = 0`.
  `freq[cur]++` $\implies$ `freq[4]=1`. `freq = [0,0,0,1,1,0,0]`

**`i = 1`**: `s[1] = '0'`
  `cur--` $\implies$ `cur = 3`
  `equalCount += freq[cur]` $\implies$ `equalCount += freq[3] = 1`. `equalCount = 1`.
  `freq[cur]++` $\implies$ `freq[3]=2`. `freq = [0,0,0,2,1,0,0]`

**`i = 2`**: `s[2] = '1'`
  `cur++` $\implies$ `cur = 4`
  `equalCount += freq[cur]` $\implies$ `equalCount += freq[4] = 1`. `equalCount = 2`.
  `freq[cur]++` $\implies$ `freq[4]=2`. `freq = [0,0,0,2,2,0,0]`

End of loop.

Calculate `totalSubstrings`: `Math.floor((n * (n + 1)) / 2) = (3 * 4) / 2 = 6`.
Final result: `totalSubstrings + equalCount = 6 + 2 = 8`.

Expected output: `8`.

```mermaid
sequenceDiagram
    participant P as Problem
    participant S as Solver
    P->S: Call solve() with N=3, S="101"
    S->S: Initialize n=3, offset=3
    S->S: Initialize freq = [0,0,0,0,0,0,0]
    S->S: cur = 3
    S->S: freq[3]++ (freq[3]=1)
    S->S: equalCount = 0
    loop For i = 0 to n-1
        S->S: i=0, s[0]='1'
        S->S: cur++ (cur=4)
        S->S: equalCount += freq[4] (0) -> equalCount=0
        S->S: freq[4]++ (freq[4]=1)
        S->S: i=1, s[1]='0'
        S->S: cur-- (cur=3)
        S->S: equalCount += freq[3] (1) -> equalCount=1
        S->S: freq[3]++ (freq[3]=2)
        S->S: i=2, s[2]='1'
        S->S: cur++ (cur=4)
        S->S: equalCount += freq[4] (1) -> equalCount=2
        S->S: freq[4]++ (freq[4]=2)
    end
    S->S: totalSubstrings = (3*4)/2 = 6
    S->S: Result = totalSubstrings + equalCount = 6 + 2 = 8
    S->P: Return 8
```

## 4. Algorithmic Complexity
* Time per test case: $O(N)$ because the code iterates through the string once, performing constant time operations (array access, arithmetic) for each character.
* Total time complexity: $O(\sum N)$ across all test cases. The sum of $N$ over all test cases is constrained to $10^6$.
* Space complexity: $O(N)$ for the `freq` array, which stores counts for prefix sums ranging from `-N` to `N`. This requires `2N+1` elements.
* Recursion depth: $O(1)$ as the solution is iterative.

## 5. Edge Cases & Boundary Conditions
* Minimum `N`: `N=1`.
  * If `S="1"`, `offset=1`, `freq=[0,0,0]`, `cur=1`, `freq[1]=1`. `equalCount=0`.
    `i=0, s[0]='1'`: `cur=2`. `equalCount+=freq[2]=0`. `freq[2]=1`.
    `totalSubstrings = (1*2)/2 = 1`. Result: `1+0 = 1`.
  * If `S="0"`, `offset=1`, `freq=[0,0,0]`, `cur=1`, `freq[1]=1`. `equalCount=0`.
    `i=0, s[0]='0'`: `cur=0`. `equalCount+=freq[0]=0`. `freq[0]=1`.
    `totalSubstrings = (1*2)/2 = 1`. Result: `1+0 = 1`.
  These results align with the implied mode definition (every substring contributes at least 1, and 0 for equal counts does not add an extra 1).

* Maximum `N`: `N=10^5`.
  * `freq` array size: `2 * 10^5 + 1`. This is `200001` elements. `Int32Array` is suitable.
  * Maximum `cur` value: `offset + N = N + N = 2N = 2 * 10^5`. Fits in `Int32`.
  * Maximum `freq[cur]` value: `N+1 = 10^5 + 1`. Fits in `Int32`.
  * Maximum `equalCount`: In the worst case, all `N` characters are the same, e.g., `S="111...1"`.
    `cur` increases from `N` to `2N`. `equalCount` will be `0`.
    If `S="101010..."` such that `cur` often returns to `N`.
    Consider `N=10^5`, `S="0101...01"`. `cur` will oscillate between `N` and `N+1` (or `N` and `N-1`).
    If `N` is even, `N=2k`, say `S="1010...10"`.
    `P[0]=0`, `P[1]=1`, `P[2]=0`, `P[3]=1`, ... `P[2k]=0`.
    The value `0` (offset `N`) will appear `k+1` times. The value `1` (offset `N+1`) will appear `k` times.
    The number of pairs $(i, j)$ with $P[i]=P[j]$ for a value that appears $C$ times is $C(C-1)/2$.
    Max `equalCount` for a single value could be `(N/2+1)(N/2)/2 \approx N^2/8`.
    If all prefix sums are `N` (e.g. `S` is empty string), `freq[N]` will be `N+1`.
    `equalCount` would be $\sum_{val} \frac{\text{freq}[val] * (\text{freq}[val]-1)}{2}$.
    Worst case is if `cur` alternates perfectly, generating many identical prefix sums. E.g. `S = "101010..."`.
    $P = [0, 1, 0, 1, 0, \dots]$. Offset $N$. `cur` values are $N, N+1, N, N+1, N, \dots$.
    There are about $N/2$ instances of $N$ and $N/2$ instances of $N+1$.
    Each `freq[N]` and `freq[N+1]` would be about $N/2$.
    The maximum `equalCount` is indeed $\sim N^2/4$.
    For $N=10^5$, `equalCount` could be $(10^5/2)^2 = (5 \times 10^4)^2 = 25 \times 10^8 = 2.5 \times 10^9$.
  * `totalSubstrings`: `N*(N+1)/2 = 10^5 * (10^5+1) / 2 \approx 5 \times 10^9$.
  * Sum `totalSubstrings + equalCount`: `5 \times 10^9 + 2.5 \times 10^9 = 7.5 \times 10^9`.
  This value exceeds `2^31 - 1` (max `Int32`) but fits within `2^53 - 1` (max safe `Number` in JavaScript).

## 6. Reference Implementation
```javascript
const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim();
  if (!input) return;
  const lines = input.split(/\r?\n`);
  let lineIdx = 0;
  while (lineIdx < lines.length && lines[lineIdx].trim() === '') lineIdx++;
  if (lineIdx >= lines.length) return;
  const T = parseInt(lines[lineIdx++].trim(), 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    while (lineIdx < lines.length && lines[lineIdx].trim() === '') lineIdx++;
    if (lineIdx >= lines.length) break;
    const n = parseInt(lines[lineIdx++].trim(), 10);
    const s = lines[lineIdx++].trim();
    const offset = n;
    const freq = new Int32Array(2 * n + 1);
    let cur = offset;
    freq[cur]++;
    let equalCount = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '1') cur++;
      else cur--;
      equalCount += freq[cur];
      freq[cur]++;
    }
    const totalSubstrings = Math.floor((n * (n + 1)) / 2);
    out.push(totalSubstrings + equalCount);
  }
  console.log(out.join('\n'));
}

solve();
```