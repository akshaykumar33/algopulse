# Repeated String (CodeChef CC-REPSTR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-REPSTR](https://www.codechef.com/problems/REPSTR)
- **Rating:** 1899
- **Solution File:** `repeatedString.js`

## 2. Core Intuition & Algorithm
Build a Suffix Automaton (SAM) for string $S$ using flat `Int32Array` buffers.

Each state $v \ge 1$ represents substrings of lengths in $[\text{len}(\text{link}[v]) + 1, \text{len}(v)]$, all sharing the exact same occurrence count `occ[v]`.
1. Initialize `occ[cur] = 1` for non-cloned states and `occ[clone] = 0` for cloned states.
2. Sort states by `len` with counting sort and propagate `occ[link[v]] += occ[v]` in decreasing order of `len`.
3. For each state $v \ge 1$, intersect its length interval with $[L, H]$: if `lo <= hi`, candidate length `hi` occurs `occ[v]` times. Pick the candidate maximizing `(occ[v], hi)`.

## 3. Complexity
- **Time Complexity:** $O(\Sigma \cdot |S|)$ per test case ($\Sigma = 26$).
- **Space Complexity:** $O(\Sigma \cdot |S|)$ flat typed arrays reused across test cases.
