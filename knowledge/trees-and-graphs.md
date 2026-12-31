# Trees & Graphs — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Graphs model pairwise relationships between objects (vertices connected by edges). Trees are connected acyclic graphs with $N$ vertices and $N - 1$ edges. In competitive programming, key graph algorithms include Breadth-First Search (BFS), Depth-First Search (DFS), Topological Sort, Shortest Paths (Dijkstra), and Minimum Spanning Trees (Kruskal/Prim).

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Find shortest path in an unweighted graph or grid":** $\implies$ BFS with a queue.
- **"Count connected components or check bipartite coloring":** $\implies$ BFS or DFS.
- **"Tree with $N$ nodes and $N-1$ edges":** $\implies$ Tree DP, LCA, or Euler Tour.
- **"Course schedule / dependency ordering":** $\implies$ Topological Sort (Kahn's in-degree BFS).
- **"Shortest path with non-negative edge weights":** $\implies$ Dijkstra's Algorithm with Min-Heap.

---

## 3. Key Mathematical Theorems & Graph Invariants
1. **Tree Properties:**
   - Any connected graph with $V$ vertices and $E = V - 1$ edges is a tree.
   - Exactly one unique simple path exists between any two vertices in a tree.
2. **Handshaking Lemma:**
   $$\sum_{v \in V} \deg(v) = 2 |E|$$
3. **Bipartite Graph Theorem:**
   A graph is bipartite (2-colorable) if and only if it contains **no odd-length cycles**.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Fast Adjacency List Representation
```javascript
// Build adjacency list for undirected graph
function buildGraph(n, edges) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  return adj;
}
```

### Pattern 2: Iterative BFS (Avoids Call Stack Limits)
```javascript
function bfs(startNode, adj, n) {
  const dist = new Int32Array(n + 1).fill(-1);
  const queue = new Int32Array(n + 1); // Fast flat array ring/pointer queue
  let head = 0, tail = 0;

  dist[startNode] = 0;
  queue[tail++] = startNode;

  while (head < tail) {
    const u = queue[head++];
    for (const v of adj[u]) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        queue[tail++] = v;
      }
    }
  }
  return dist;
}
```

### Pattern 3: Explicit Stack DFS (Overcoming Call Stack Limit)
```javascript
// DFS using an explicit array stack to safely handle N = 200,000
function dfsIterative(start, adj, n) {
  const visited = new Uint8Array(n + 1);
  const stack = [start];
  visited[start] = 1;

  while (stack.length > 0) {
    const u = stack.pop();
    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = 1;
        stack.push(v);
      }
    }
  }
}
```

### Critical Traps:
- **Node.js Recursion Depth Limit (~10,000 frames):** A recursive `function dfs(node)` will throw `RangeError: Maximum call stack size exceeded` on linear trees (chains) when $N \ge 10^4$. **Always use iterative DFS/BFS with an array for large graphs.**
- **`Array.prototype.shift()` Performance Trap:** `queue.shift()` is $O(N)$ because it re-indexes the entire array. A loop using `shift()` inside BFS takes $O(N^2)$ time! Use a pointer (`let head = 0; const u = queue[head++];`) or a flat `Int32Array`.

---

## 5. Sub-Patterns & Archetypes
1. **Grid BFS:** Traversing 2D maze with 4-directional steps: `dr = [-1, 1, 0, 0]`, `dc = [0, 0, -1, 1]`.
2. **Topological Sort:** Queueing vertices with in-degree 0 and decrementing neighbors.
3. **Tree Center / Diameter:** Two BFS passes: BFS from arbitrary node $A$ finds furthest node $B$; BFS from $B$ finds diameter.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) | `LeetCode` | `Easy` | `symmetricTree.js` | Mirror equality check: left child of Left must equal right child of Right. |
| [Search in a BST](https://leetcode.com/problems/search-in-a-binary-search-tree/) | `LeetCode` | `Easy` | `searchInABinarySearchTree.js` | Binary Search Tree property: compare value and traverse strictly left or right in $O(H)$ time. |
| [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | `LeetCode` | `Easy` | `maximumDepthOfBinaryTree.js` | Tree recursion or level-order BFS returning max level depth. |
| [Sum in Binary Tree](https://codeforces.com/problemset/problem/1843/C) | `Codeforces` | `800` | `sumInBinaryTree.js` | Key algorithmic application from Day 2026-10-01. |
| [Make it Divisible by 25](https://codeforces.com/problemset/problem/1593/B) | `Codeforces` | `900` | `makeItDivisibleBy25.js` | Key algorithmic application from Day 2026-10-01. |
| [Gold Rush](https://codeforces.com/problemset/problem/1829/D) | `Codeforces` | `1000` | `goldRush.js` | Key algorithmic application from Day 2026-10-02. |
| [Distance between two nodes](https://www.codechef.com/problems/DIST2NODES) | `CodeChef` | `Easy` | `distanceBetweenTwoNodes.js` | Single-query shortest distance on a tree via iterative BFS / shortest path traversal. |
| [LCA of two nodes](https://www.codechef.com/problems/LCA2NODES) | `CodeChef` | `Easy` | `lcaOfTwoNodes.js` | Root tree at node 1 via BFS, then equalize depths and lift node pointers to find Lowest Common Ancestor. |
| [Party](https://codeforces.com/problemset/problem/115/A) | `Codeforces` | `900` | `party.js` | Key algorithmic application from Day 2026-10-06. |
| [Vicious Labyrinth](https://codeforces.com/problemset/problem/2078/B) | `Codeforces` | `1100` | `viciousLabyrinth.js` | Key algorithmic application from Day 2026-10-17. |
| [BerSU Ball](https://codeforces.com/problemset/problem/489/B) | `Codeforces` | `1200` | `berSUBall.js` | Key algorithmic application from Day 2026-10-17. |
| [Yet Another Card Deck](https://codeforces.com/problemset/problem/1511/C) | `Codeforces` | `1100` | `yetAnotherCardDeck.js` | Key algorithmic application from Day 2026-10-22. |
| [Christmas Spruce](https://codeforces.com/problemset/problem/913/B) | `Codeforces` | `1200` | `christmasSpruce.js` | Key algorithmic application from Day 2026-10-22. |
| [Fall Down](https://codeforces.com/problemset/problem/1669/G) | `Codeforces` | `1200` | `fallDown.js` | Key algorithmic application from Day 2026-10-23. |
| [Permutation Transformation](https://codeforces.com/problemset/problem/1490/D) | `Codeforces` | `1200` | `permutationTransformation.js` | Key algorithmic application from Day 2026-10-23. |
| [Forever Winter](https://codeforces.com/problemset/problem/1829/F) | `Codeforces` | `1300` | `foreverWinter.js` | Key algorithmic application from Day 2026-10-23. |
| [Inversion Graph](https://codeforces.com/problemset/problem/1638/C) | `Codeforces` | `1300` | `inversionGraph.js` | Key algorithmic application from Day 2026-10-24. |
| [Spying on the Beaver](https://codeforces.com/problemset/problem/2257/C) | `Codeforces` | `1200` | `spyingOnTheBeaver.js` | Key algorithmic application from Day 2026-10-24. |
| [Mocha and Hiking](https://codeforces.com/problemset/problem/1559/C) | `Codeforces` | `1200` | `mochaAndHiking.js` | Key algorithmic application from Day 2026-10-25. |
| [WeirdSort](https://codeforces.com/problemset/problem/1311/B) | `Codeforces` | `1200` | `weirdSort.js` | Key algorithmic application from Day 2026-10-25. |
| [Princesses and Princes](https://codeforces.com/problemset/problem/1327/B) | `Codeforces` | `1200` | `princessesAndPrinces.js` | Key algorithmic application from Day 2026-10-25. |
| [Vessels, Heights and Two Versions (Easy Version)](https://codeforces.com/problemset/problem/2234/C) | `Codeforces` | `1200` | `vesselsHeightsAndTwoVersionsEasyVersion.js` | Key algorithmic application from Day 2026-10-25. |
| [Diameter of Graph](https://codeforces.com/problemset/problem/1581/B) | `Codeforces` | `1200` | `diameterOfGraph.js` | Key algorithmic application from Day 2026-10-26. |
| [Mahmoud and Ehab and the bipartiteness](https://codeforces.com/problemset/problem/862/B) | `Codeforces` | `1300` | `mahmoudAndEhabAndTheBipartiteness.js` | Key algorithmic application from Day 2026-10-27. |
| [Coloring a Tree](https://codeforces.com/problemset/problem/902/B) | `Codeforces` | `1200` | `coloringATree.js` | Key algorithmic application from Day 2026-10-28. |
| [Jatayu's Balanced Bracket Sequence](https://codeforces.com/problemset/problem/1726/C) | `Codeforces` | `1300` | `jatayuSBalancedBracketSequence.js` | Key algorithmic application from Day 2026-10-28. |
| [PolandBall and Forest](https://codeforces.com/problemset/problem/755/C) | `Codeforces` | `1300` | `polandBallAndForest.js` | Key algorithmic application from Day 2026-10-28. |
| [King's Task](https://codeforces.com/problemset/problem/1510/K) | `Codeforces` | `1200` | `kingSTask.js` | Key algorithmic application from Day 2026-10-29. |
| [Rudolf and the Ball Game](https://codeforces.com/problemset/problem/1941/D) | `Codeforces` | `1200` | `rudolfAndTheBallGame.js` | Key algorithmic application from Day 2026-10-29. |
| [Vertical Paths](https://codeforces.com/problemset/problem/1675/D) | `Codeforces` | `1300` | `verticalPaths.js` | Key algorithmic application from Day 2026-10-29. |
| [Vasya and Isolated Vertices](https://codeforces.com/problemset/problem/1065/B) | `Codeforces` | `1300` | `vasyaAndIsolatedVertices.js` | Key algorithmic application from Day 2026-10-29. |
| [Find the Permutation](https://codeforces.com/problemset/problem/2056/B) | `Codeforces` | `1300` | `findThePermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Books Exchange (hard version)](https://codeforces.com/problemset/problem/1249/B2) | `Codeforces` | `1300` | `booksExchangeHardVersion.js` | Key algorithmic application from Day 2026-10-31. |
| [Soldier and Cards](https://codeforces.com/problemset/problem/546/C) | `Codeforces` | `1400` | `soldierAndCards.js` | Key algorithmic application from Day 2026-10-31. |
| [Masha and a Beautiful Tree](https://codeforces.com/problemset/problem/1741/D) | `Codeforces` | `1300` | `mashaAndABeautifulTree.js` | Key algorithmic application from Day 2026-11-01. |
| [Square Earth?](https://codeforces.com/problemset/problem/57/A) | `Codeforces` | `1300` | `squareEarth.js` | Key algorithmic application from Day 2026-11-01. |
| [Friends](https://codeforces.com/problemset/problem/94/B) | `Codeforces` | `1300` | `friends.js` | Key algorithmic application from Day 2026-11-01. |
| [Mocha and Diana (Easy Version)](https://codeforces.com/problemset/problem/1559/D1) | `Codeforces` | `1400` | `mochaAndDianaEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Plus from Picture](https://codeforces.com/problemset/problem/1182/B) | `Codeforces` | `1300` | `plusFromPicture.js` | Key algorithmic application from Day 2026-11-02. |
| [Arrow Path](https://codeforces.com/problemset/problem/1948/C) | `Codeforces` | `1300` | `arrowPath.js` | Key algorithmic application from Day 2026-11-03. |
| [Dividing the numbers](https://codeforces.com/problemset/problem/899/C) | `Codeforces` | `1300` | `dividingTheNumbers.js` | Key algorithmic application from Day 2026-11-03. |
| [Road Construction](https://codeforces.com/problemset/problem/330/B) | `Codeforces` | `1300` | `roadConstruction.js` | Key algorithmic application from Day 2026-11-03. |
| [Divide by three, multiply by two](https://codeforces.com/problemset/problem/977/D) | `Codeforces` | `1400` | `divideByThreeMultiplyByTwo.js` | Key algorithmic application from Day 2026-11-03. |
| [Alternating Path](https://codeforces.com/problemset/problem/2204/D) | `Codeforces` | `1400` | `alternatingPath.js` | Key algorithmic application from Day 2026-11-04. |
| [Strong Vertices](https://codeforces.com/problemset/problem/1857/D) | `Codeforces` | `1300` | `strongVertices.js` | Key algorithmic application from Day 2026-11-05. |
| [Copil Copac Draws Trees](https://codeforces.com/problemset/problem/1830/A) | `Codeforces` | `1400` | `copilCopacDrawsTrees.js` | Key algorithmic application from Day 2026-11-06. |
| [Where is the Pizza?](https://codeforces.com/problemset/problem/1670/C) | `Codeforces` | `1400` | `whereIsThePizza.js` | Key algorithmic application from Day 2026-11-06. |
| [Anonymous Informant](https://codeforces.com/problemset/problem/1893/A) | `Codeforces` | `1400` | `anonymousInformant.js` | Key algorithmic application from Day 2026-11-06. |
| [Serial Time!](https://codeforces.com/problemset/problem/60/B) | `Codeforces` | `1400` | `serialTime.js` | Key algorithmic application from Day 2026-11-06. |
| [Secret Passwords](https://codeforces.com/problemset/problem/1263/D) | `Codeforces` | `1500` | `secretPasswords.js` | Key algorithmic application from Day 2026-11-06. |
| [Unforgivable Curse (hard version)](https://codeforces.com/problemset/problem/1800/E2) | `Codeforces` | `1500` | `unforgivableCurseHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Cut 'em all!](https://codeforces.com/problemset/problem/982/C) | `Codeforces` | `1500` | `cutEmAll.js` | Key algorithmic application from Day 2026-11-06. |
| [Mortal Kombat Tower](https://codeforces.com/problemset/problem/1418/C) | `Codeforces` | `1500` | `mortalKombatTower.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Buttons](https://codeforces.com/problemset/problem/520/B) | `Codeforces` | `1400` | `twoButtons.js` | Key algorithmic application from Day 2026-11-07. |
| [Great Graphs](https://codeforces.com/problemset/problem/1540/A) | `Codeforces` | `1400` | `greatGraphs.js` | Key algorithmic application from Day 2026-11-07. |
| [Swap Adjacent Elements](https://codeforces.com/problemset/problem/920/C) | `Codeforces` | `1400` | `swapAdjacentElements.js` | Key algorithmic application from Day 2026-11-07. |
| [Strongly Connected City](https://codeforces.com/problemset/problem/475/B) | `Codeforces` | `1400` | `stronglyConnectedCity.js` | Key algorithmic application from Day 2026-11-07. |
| [Productive Meeting](https://codeforces.com/problemset/problem/1579/D) | `Codeforces` | `1400` | `productiveMeeting.js` | Key algorithmic application from Day 2026-11-07. |
| [Searching for Graph](https://codeforces.com/problemset/problem/402/C) | `Codeforces` | `1500` | `searchingForGraph.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Ties](https://codeforces.com/problemset/problem/1487/C) | `Codeforces` | `1500` | `minimumTies.js` | Key algorithmic application from Day 2026-11-07. |
| [Learning Languages](https://codeforces.com/problemset/problem/277/A) | `Codeforces` | `1400` | `learningLanguages.js` | Key algorithmic application from Day 2026-11-08. |
| [Set Construction](https://codeforces.com/problemset/problem/1761/C) | `Codeforces` | `1400` | `setConstruction.js` | Key algorithmic application from Day 2026-11-08. |
| [Okabe and Boxes](https://codeforces.com/problemset/problem/821/C) | `Codeforces` | `1500` | `okabeAndBoxes.js` | Key algorithmic application from Day 2026-11-08. |
| [Mr. Kitayuta's Colorful Graph](https://codeforces.com/problemset/problem/505/B) | `Codeforces` | `1400` | `mrKitayutaSColorfulGraph.js` | Key algorithmic application from Day 2026-11-09. |
| [Om Nom and Dark Park](https://codeforces.com/problemset/problem/526/B) | `Codeforces` | `1400` | `omNomAndDarkPark.js` | Key algorithmic application from Day 2026-11-09. |
| [Graph Composition](https://codeforces.com/problemset/problem/2060/E) | `Codeforces` | `1500` | `graphComposition.js` | Key algorithmic application from Day 2026-11-09. |
| [Lorenzo Von Matterhorn](https://codeforces.com/problemset/problem/696/A) | `Codeforces` | `1500` | `lorenzoVonMatterhorn.js` | Key algorithmic application from Day 2026-11-09. |
| [Dorm Water Supply](https://codeforces.com/problemset/problem/107/A) | `Codeforces` | `1400` | `dormWaterSupply.js` | Key algorithmic application from Day 2026-11-10. |
| [Send the Fool Further! (easy)](https://codeforces.com/problemset/problem/802/J1) | `Codeforces` | `1400` | `sendTheFoolFurtherEasy.js` | Key algorithmic application from Day 2026-11-10. |
| [Web of Lies](https://codeforces.com/problemset/problem/1548/A) | `Codeforces` | `1400` | `webOfLies.js` | Key algorithmic application from Day 2026-11-10. |
| [Fillomino 2](https://codeforces.com/problemset/problem/1517/C) | `Codeforces` | `1400` | `fillomino2.js` | Key algorithmic application from Day 2026-11-10. |
| [Nastya and Potions](https://codeforces.com/problemset/problem/1851/E) | `Codeforces` | `1500` | `nastyaAndPotions.js` | Key algorithmic application from Day 2026-11-10. |
| [Robot Factory](https://codeforces.com/problemset/problem/1600/J) | `Codeforces` | `1400` | `robotFactory.js` | Key algorithmic application from Day 2026-11-11. |
| [Ball in Berland](https://codeforces.com/problemset/problem/1475/C) | `Codeforces` | `1400` | `ballInBerland.js` | Key algorithmic application from Day 2026-11-11. |
| [Misha and Forest](https://codeforces.com/problemset/problem/501/C) | `Codeforces` | `1500` | `mishaAndForest.js` | Key algorithmic application from Day 2026-11-11. |
| [Mahmoud and Ehab and the wrong algorithm](https://codeforces.com/problemset/problem/959/C) | `Codeforces` | `1500` | `mahmoudAndEhabAndTheWrongAlgorithm.js` | Key algorithmic application from Day 2026-11-11. |
| [Weird Counting I](https://www.codechef.com) | `CodeChef` | `-` | `weirdCountingI.js` | Functional graph: op makes $A_i$ a fixed point. Node $j$ can be fixed iff some ancestor stays unfixed; leaves never, tree/attached nodes freely, pure cycles of length $L$ give $2^L-1$. Answer $=2^{#	ext{free}}prod(2^L-1)$. Avoid per-cycle modular inverses (TLE risk). |
| [Weird Counting II](https://www.codechef.com) | `CodeChef` | `-` | `weirdCountingII.js` | Pointer jumping $A_i gets A_{A_i}$ on a functional graph: pure cycle of length $L$ gives $(L+1)^{L-1}$ states; a tree node at depth $d$ above a cycle of length $L$ independently picks among $d-1+L$ targets. Pattern found by brute force, verified on random graphs. |
| [Ring road](https://codeforces.com/problemset/problem/24/A) | `Codeforces` | `1400` | `ringRoad.js` | Key algorithmic application from Day 2026-11-12. |
| [Unforgivable Curse (easy version)](https://codeforces.com/problemset/problem/1800/E1) | `Codeforces` | `1400` | `unforgivableCurseEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Edgy Trees](https://codeforces.com/problemset/problem/1139/C) | `Codeforces` | `1500` | `edgyTrees.js` | Key algorithmic application from Day 2026-11-13. |
| [Brain Network (medium)](https://codeforces.com/problemset/problem/690/C2) | `Codeforces` | `1500` | `brainNetworkMedium.js` | Key algorithmic application from Day 2026-11-13. |
| [Bear and Three Musketeers](https://codeforces.com/problemset/problem/574/B) | `Codeforces` | `1500` | `bearAndThreeMusketeers.js` | Key algorithmic application from Day 2026-11-13. |
| [Longtail Hedgehog](https://codeforces.com/problemset/problem/615/B) | `Codeforces` | `1600` | `longtailHedgehog.js` | Key algorithmic application from Day 2026-11-13. |
| [Running for Gold](https://codeforces.com/problemset/problem/1552/B) | `Codeforces` | `1500` | `runningForGold.js` | Key algorithmic application from Day 2026-11-14. |
| [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | `Codeforces` | `1500` | `kefaAndPark.js` | Key algorithmic application from Day 2026-11-14. |
| [Fox And Names](https://codeforces.com/problemset/problem/510/C) | `Codeforces` | `1600` | `foxAndNames.js` | Key algorithmic application from Day 2026-11-14. |
| [Andryusha and Colored Balloons](https://codeforces.com/problemset/problem/780/C) | `Codeforces` | `1600` | `andryushaAndColoredBalloons.js` | Key algorithmic application from Day 2026-11-14. |
| [Kuro and Walking Route](https://codeforces.com/problemset/problem/979/C) | `Codeforces` | `1600` | `kuroAndWalkingRoute.js` | Key algorithmic application from Day 2026-11-14. |
| [Parsa's Humongous Tree](https://codeforces.com/problemset/problem/1528/A) | `Codeforces` | `1600` | `parsaSHumongousTree.js` | Key algorithmic application from Day 2026-11-14. |
| [Queries for the Array](https://codeforces.com/problemset/problem/1861/C) | `Codeforces` | `1600` | `queriesForTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Coach](https://codeforces.com/problemset/problem/300/B) | `Codeforces` | `1500` | `coach.js` | Key algorithmic application from Day 2026-11-15. |
| [Binary String Reconstruction](https://codeforces.com/problemset/problem/1352/F) | `Codeforces` | `1500` | `binaryStringReconstruction.js` | Key algorithmic application from Day 2026-11-15. |
| [Fire Again](https://codeforces.com/problemset/problem/35/C) | `Codeforces` | `1500` | `fireAgain.js` | Key algorithmic application from Day 2026-11-15. |
| [Fox And Two Dots](https://codeforces.com/problemset/problem/510/B) | `Codeforces` | `1500` | `foxAndTwoDots.js` | Key algorithmic application from Day 2026-11-15. |
| [Peculiar apple-tree](https://codeforces.com/problemset/problem/930/A) | `Codeforces` | `1500` | `peculiarAppleTree.js` | Key algorithmic application from Day 2026-11-15. |
| [Arpa's weak amphitheater and Mehrdad's valuable Hoses](https://codeforces.com/problemset/problem/741/B) | `Codeforces` | `1600` | `arpaSWeakAmphitheaterAndMehrdadSValuableHoses.js` | Key algorithmic application from Day 2026-11-15. |
| [Code For 1](https://codeforces.com/problemset/problem/768/B) | `Codeforces` | `1600` | `codeFor1.js` | Key algorithmic application from Day 2026-11-15. |
| [Valera and Tubes ](https://codeforces.com/problemset/problem/441/C) | `Codeforces` | `1500` | `valeraAndTubes.js` | Key algorithmic application from Day 2026-11-16. |
| [Weights Assignment For Tree Edges](https://codeforces.com/problemset/problem/1611/D) | `Codeforces` | `1500` | `weightsAssignmentForTreeEdges.js` | Key algorithmic application from Day 2026-11-16. |
| [K-Complete Word](https://codeforces.com/problemset/problem/1332/C) | `Codeforces` | `1500` | `kCompleteWord.js` | Key algorithmic application from Day 2026-11-16. |
| [Valera and Elections](https://codeforces.com/problemset/problem/369/C) | `Codeforces` | `1600` | `valeraAndElections.js` | Key algorithmic application from Day 2026-11-17. |
| [Lunar New Year and a Wander](https://codeforces.com/problemset/problem/1106/D) | `Codeforces` | `1500` | `lunarNewYearAndAWander.js` | Key algorithmic application from Day 2026-11-18. |
| [Pairs](https://codeforces.com/problemset/problem/1169/B) | `Codeforces` | `1500` | `pairs.js` | Key algorithmic application from Day 2026-11-18. |
| [Resort](https://codeforces.com/problemset/problem/350/B) | `Codeforces` | `1500` | `resort.js` | Key algorithmic application from Day 2026-11-19. |
| [Bertown Subway](https://codeforces.com/problemset/problem/884/C) | `Codeforces` | `1500` | `bertownSubway.js` | Key algorithmic application from Day 2026-11-19. |
| [Bear and Two Paths](https://codeforces.com/problemset/problem/643/B) | `Codeforces` | `1600` | `bearAndTwoPaths.js` | Key algorithmic application from Day 2026-11-20. |
| [Min Cost String](https://codeforces.com/problemset/problem/1511/D) | `Codeforces` | `1600` | `minCostString.js` | Key algorithmic application from Day 2026-11-20. |
| [The Two Routes](https://codeforces.com/problemset/problem/601/A) | `Codeforces` | `1600` | `theTwoRoutes.js` | Key algorithmic application from Day 2026-11-20. |
| [Love Rescue](https://codeforces.com/problemset/problem/939/D) | `Codeforces` | `1600` | `loveRescue.js` | Key algorithmic application from Day 2026-11-20. |
| [Fair](https://codeforces.com/problemset/problem/986/A) | `Codeforces` | `1600` | `fair.js` | Key algorithmic application from Day 2026-11-20. |
| [New Year Permutation](https://codeforces.com/problemset/problem/500/B) | `Codeforces` | `1600` | `newYearPermutation.js` | Key algorithmic application from Day 2026-11-20. |
| [Timofey and a tree](https://codeforces.com/problemset/problem/763/A) | `Codeforces` | `1600` | `timofeyAndATree.js` | Key algorithmic application from Day 2026-11-20. |
| [Igor and his way to work](https://codeforces.com/problemset/problem/793/B) | `Codeforces` | `1600` | `igorAndHisWayToWork.js` | Key algorithmic application from Day 2026-11-21. |
| [Tree Jumps](https://codeforces.com/problemset/problem/2070/D) | `Codeforces` | `1600` | `treeJumps.js` | Key algorithmic application from Day 2026-11-21. |
| [Jamie and Interesting Graph](https://codeforces.com/problemset/problem/916/C) | `Codeforces` | `1600` | `jamieAndInterestingGraph.js` | Key algorithmic application from Day 2026-11-21. |
| [Quantity of Strings](https://codeforces.com/problemset/problem/150/B) | `Codeforces` | `1600` | `quantityOfStrings.js` | Key algorithmic application from Day 2026-11-22. |
| [Military Problem](https://codeforces.com/problemset/problem/1006/E) | `Codeforces` | `1600` | `militaryProblem.js` | Key algorithmic application from Day 2026-11-22. |
| [Linova and Kingdom](https://codeforces.com/problemset/problem/1336/A) | `Codeforces` | `1600` | `linovaAndKingdom.js` | Key algorithmic application from Day 2026-11-22. |
| [The Labyrinth](https://codeforces.com/problemset/problem/616/C) | `Codeforces` | `1600` | `theLabyrinth.js` | Key algorithmic application from Day 2026-11-22. |
| [Infected Tree](https://codeforces.com/problemset/problem/1689/C) | `Codeforces` | `1600` | `infectedTree.js` | Key algorithmic application from Day 2026-11-22. |
| [Compression and Expansion](https://codeforces.com/problemset/problem/1523/C) | `Codeforces` | `1600` | `compressionAndExpansion.js` | Key algorithmic application from Day 2026-11-23. |
| [Mike and Shortcuts](https://codeforces.com/problemset/problem/689/B) | `Codeforces` | `1600` | `mikeAndShortcuts.js` | Key algorithmic application from Day 2026-11-23. |
| [Add on a Tree](https://codeforces.com/problemset/problem/1188/A1) | `Codeforces` | `1600` | `addOnATree.js` | Key algorithmic application from Day 2026-11-23. |
| [Menorah](https://codeforces.com/problemset/problem/1615/C) | `Codeforces` | `1600` | `menorah.js` | Key algorithmic application from Day 2026-11-24. |
| [Tree Infection](https://codeforces.com/problemset/problem/1665/C) | `Codeforces` | `1600` | `treeInfection.js` | Key algorithmic application from Day 2026-11-24. |
| [EKG](https://codeforces.com/problemset/problem/316/B2) | `Codeforces` | `1600` | `eKG.js` | Key algorithmic application from Day 2026-11-24. |
| [Perfect Keyboard](https://codeforces.com/problemset/problem/1303/C) | `Codeforces` | `1600` | `perfectKeyboard.js` | Key algorithmic application from Day 2026-11-24. |
| [Gardener and Tree](https://codeforces.com/problemset/problem/1593/E) | `Codeforces` | `1600` | `gardenerAndTree.js` | Key algorithmic application from Day 2026-11-24. |
| [Tree Cutting](https://codeforces.com/problemset/problem/1946/C) | `Codeforces` | `1600` | `treeCutting.js` | Key algorithmic application from Day 2026-11-24. |
| [New Reform](https://codeforces.com/problemset/problem/659/E) | `Codeforces` | `1600` | `newReform.js` | Key algorithmic application from Day 2026-11-24. |
| [Social Network](https://codeforces.com/problemset/problem/1609/D) | `Codeforces` | `1600` | `socialNetwork.js` | Key algorithmic application from Day 2026-11-25. |
| [Colored Portals](https://codeforces.com/problemset/problem/2004/D) | `Codeforces` | `1600` | `coloredPortals.js` | Key algorithmic application from Day 2026-11-25. |
| [Text Editor](https://codeforces.com/problemset/problem/253/C) | `Codeforces` | `1600` | `textEditor.js` | Key algorithmic application from Day 2026-11-25. |
| [Secret Santa](https://codeforces.com/problemset/problem/1530/D) | `Codeforces` | `1600` | `secretSanta.js` | Key algorithmic application from Day 2026-11-25. |
| [Decorate Apple Tree](https://codeforces.com/problemset/problem/1056/D) | `Codeforces` | `1600` | `decorateAppleTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Socks](https://codeforces.com/problemset/problem/731/C) | `Codeforces` | `1600` | `socks.js` | Key algorithmic application from Day 2026-11-26. |
| [Sum in the tree](https://codeforces.com/problemset/problem/1098/A) | `Codeforces` | `1600` | `sumInTheTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimal Height Tree](https://codeforces.com/problemset/problem/1437/D) | `Codeforces` | `1600` | `minimalHeightTree.js` | Key algorithmic application from Day 2026-11-27. |
| [Lakes in Berland](https://codeforces.com/problemset/problem/723/D) | `Codeforces` | `1600` | `lakesInBerland.js` | Key algorithmic application from Day 2026-11-27. |
| [Alyona and the Tree](https://codeforces.com/problemset/problem/682/C) | `Codeforces` | `1600` | `alyonaAndTheTree.js` | Key algorithmic application from Day 2026-11-28. |
| [Fight Against Traffic](https://codeforces.com/problemset/problem/954/D) | `Codeforces` | `1600` | `fightAgainstTraffic.js` | Key algorithmic application from Day 2026-11-28. |
| [Arpa's loud Owf and Mehrdad's evil plan](https://codeforces.com/problemset/problem/741/A) | `Codeforces` | `1600` | `arpaSLoudOwfAndMehrdadSEvilPlan.js` | Key algorithmic application from Day 2026-11-28. |
| [Circle Perimeter](https://codeforces.com/problemset/problem/1971/F) | `Codeforces` | `1600` | `circlePerimeter.js` | Key algorithmic application from Day 2026-11-28. |
| [pSort](https://codeforces.com/problemset/problem/28/B) | `Codeforces` | `1600` | `pSort.js` | Key algorithmic application from Day 2026-11-30. |
| [Alex's whims](https://codeforces.com/problemset/problem/1899/F) | `Codeforces` | `1600` | `alexSWhims.js` | Key algorithmic application from Day 2026-11-30. |
| [Cycles](https://codeforces.com/problemset/problem/232/A) | `Codeforces` | `1600` | `cycles.js` | Key algorithmic application from Day 2026-11-30. |
| [Split Into Two Sets](https://codeforces.com/problemset/problem/1702/E) | `Codeforces` | `1600` | `splitIntoTwoSets.js` | Key algorithmic application from Day 2026-11-30. |
| [Road Map](https://codeforces.com/problemset/problem/34/D) | `Codeforces` | `1600` | `roadMap.js` | Key algorithmic application from Day 2026-11-30. |
| [k-Tree](https://codeforces.com/problemset/problem/431/C) | `Codeforces` | `1600` | `kTree.js` | Key algorithmic application from Day 2026-11-30. |
| [Maze](https://codeforces.com/problemset/problem/377/A) | `Codeforces` | `1600` | `maze.js` | Key algorithmic application from Day 2026-12-01. |
| [Longest Simple Cycle](https://codeforces.com/problemset/problem/1476/C) | `Codeforces` | `1600` | `longestSimpleCycle.js` | Key algorithmic application from Day 2026-12-01. |
| [Spanning Tree with Maximum Degree](https://codeforces.com/problemset/problem/1133/F1) | `Codeforces` | `1600` | `spanningTreeWithMaximumDegree.js` | Key algorithmic application from Day 2026-12-01. |
| [Hashing Trees](https://codeforces.com/problemset/problem/901/A) | `Codeforces` | `1500` | `hashingTrees.js` | Key algorithmic application from Day 2026-12-02. |
| [IT Restaurants](https://codeforces.com/problemset/problem/212/E) | `Codeforces` | `1500` | `iTRestaurants.js` | Key algorithmic application from Day 2026-12-02. |
| [Biridian Forest](https://codeforces.com/problemset/problem/329/B) | `Codeforces` | `1500` | `biridianForest.js` | Key algorithmic application from Day 2026-12-02. |
| [Hongcow Builds A Nation](https://codeforces.com/problemset/problem/744/A) | `Codeforces` | `1500` | `hongcowBuildsANation.js` | Key algorithmic application from Day 2026-12-02. |
| [Round Dance](https://codeforces.com/problemset/problem/1833/E) | `Codeforces` | `1600` | `roundDance.js` | Key algorithmic application from Day 2026-12-02. |
| [Game On Leaves](https://codeforces.com/problemset/problem/1363/C) | `Codeforces` | `1600` | `gameOnLeaves.js` | Key algorithmic application from Day 2026-12-02. |
| [PFAST Inc.](https://codeforces.com/problemset/problem/114/B) | `Codeforces` | `1500` | `pFASTInc.js` | Key algorithmic application from Day 2026-12-03. |
| [Cyclic Permutations ](https://codeforces.com/problemset/problem/1391/C) | `Codeforces` | `1500` | `cyclicPermutations.js` | Key algorithmic application from Day 2026-12-03. |
| [Journey](https://codeforces.com/problemset/problem/839/C) | `Codeforces` | `1500` | `journey.js` | Key algorithmic application from Day 2026-12-03. |
| [Add Zeros](https://codeforces.com/problemset/problem/2027/C) | `Codeforces` | `1500` | `addZeros.js` | Key algorithmic application from Day 2026-12-03. |
| [Ping-Pong (Easy Version)](https://codeforces.com/problemset/problem/320/B) | `Codeforces` | `1500` | `pingPongEasyVersion.js` | Key algorithmic application from Day 2026-12-03. |
| [Ehab and Path-etic MEXs](https://codeforces.com/problemset/problem/1325/C) | `Codeforces` | `1500` | `ehabAndPathEticMEXs.js` | Key algorithmic application from Day 2026-12-03. |
| [Undoubtedly Lucky Numbers](https://codeforces.com/problemset/problem/244/B) | `Codeforces` | `1600` | `undoubtedlyLuckyNumbers.js` | Key algorithmic application from Day 2026-12-03. |
| [Bear and Forgotten Tree 3](https://codeforces.com/problemset/problem/639/B) | `Codeforces` | `1600` | `bearAndForgottenTree3.js` | Key algorithmic application from Day 2026-12-03. |
| [Sakurako, Kosuke, and the Permutation](https://codeforces.com/problemset/problem/2033/E) | `Codeforces` | `1400` | `sakurakoKosukeAndThePermutation.js` | Key algorithmic application from Day 2026-12-04. |
| [The Child and Toy](https://codeforces.com/problemset/problem/437/C) | `Codeforces` | `1400` | `theChildAndToy.js` | Key algorithmic application from Day 2026-12-04. |
| [Doremy's City Construction](https://codeforces.com/problemset/problem/1764/C) | `Codeforces` | `1400` | `doremySCityConstruction.js` | Key algorithmic application from Day 2026-12-04. |
| [Trapped in the Witch's Labyrinth](https://codeforces.com/problemset/problem/2034/C) | `Codeforces` | `1400` | `trappedInTheWitchSLabyrinth.js` | Key algorithmic application from Day 2026-12-05. |
| [Not Assigning](https://codeforces.com/problemset/problem/1627/C) | `Codeforces` | `1400` | `notAssigning.js` | Key algorithmic application from Day 2026-12-05. |
| [Useful Decomposition](https://codeforces.com/problemset/problem/981/C) | `Codeforces` | `1400` | `usefulDecomposition.js` | Key algorithmic application from Day 2026-12-05. |
| [White-Black Balanced Subtrees](https://codeforces.com/problemset/problem/1676/G) | `Codeforces` | `1300` | `whiteBlackBalancedSubtrees.js` | Key algorithmic application from Day 2026-12-06. |
| [Getting Zero](https://codeforces.com/problemset/problem/1661/B) | `Codeforces` | `1300` | `gettingZero.js` | Key algorithmic application from Day 2026-12-07. |
| [Recursive Queries](https://codeforces.com/problemset/problem/932/B) | `Codeforces` | `1300` | `recursiveQueries.js` | Key algorithmic application from Day 2026-12-07. |
| [DZY Loves Chemistry](https://codeforces.com/problemset/problem/445/B) | `Codeforces` | `1400` | `dZYLovesChemistry.js` | Key algorithmic application from Day 2026-12-07. |
| [Disgusting + GCD (Constructive Version)](https://codeforces.com/problemset/problem/2284/C1) | `Codeforces` | `1300` | `disgustingPlusGCDConstructiveVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Edge Addeleting](https://codeforces.com/problemset/problem/2277/C) | `Codeforces` | `1300` | `edgeAddeleting.js` | Key algorithmic application from Day 2026-12-08. |
| [Caveman](https://codeforces.com/problemset/problem/2276/D) | `Codeforces` | `1400` | `caveman.js` | Key algorithmic application from Day 2026-12-08. |
| [XOR Problem](https://codeforces.com/problemset/problem/2271/C) | `Codeforces` | `1400` | `xORProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [Village Guilds](https://codeforces.com/problemset/problem/2238/C) | `Codeforces` | `1400` | `villageGuilds.js` | Key algorithmic application from Day 2026-12-08. |
| [Madoka and the Elegant Gift](https://codeforces.com/problemset/problem/1647/B) | `Codeforces` | `1200` | `madokaAndTheElegantGift.js` | Key algorithmic application from Day 2026-12-09. |
| [Remove Exactly Two](https://codeforces.com/problemset/problem/2063/C) | `Codeforces` | `1600` | `removeExactlyTwo.js` | Key algorithmic application from Day 2026-12-10. |
| [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | `Codeforces` | `1700` | `xeniaAndBitOperations.js` | Key algorithmic application from Day 2026-12-10. |
| [Solve The Maze](https://codeforces.com/problemset/problem/1365/D) | `Codeforces` | `1700` | `solveTheMaze.js` | Key algorithmic application from Day 2026-12-10. |
| [Valid BFS?](https://codeforces.com/problemset/problem/1037/D) | `Codeforces` | `1700` | `validBFS.js` | Key algorithmic application from Day 2026-12-10. |
| [Greg and Graph](https://codeforces.com/problemset/problem/295/B) | `Codeforces` | `1700` | `gregAndGraph.js` | Key algorithmic application from Day 2026-12-10. |
| [Checkposts](https://codeforces.com/problemset/problem/427/C) | `Codeforces` | `1700` | `checkposts.js` | Key algorithmic application from Day 2026-12-10. |
| [Graph Without Long Directed Paths](https://codeforces.com/problemset/problem/1144/F) | `Codeforces` | `1700` | `graphWithoutLongDirectedPaths.js` | Key algorithmic application from Day 2026-12-10. |
| [Zero Path](https://codeforces.com/problemset/problem/1695/C) | `Codeforces` | `1700` | `zeroPath.js` | Key algorithmic application from Day 2026-12-10. |
| [Cover it!](https://codeforces.com/problemset/problem/1176/E) | `Codeforces` | `1700` | `coverIt.js` | Key algorithmic application from Day 2026-12-10. |
| [Igor In the Museum](https://codeforces.com/problemset/problem/598/D) | `Codeforces` | `1700` | `igorInTheMuseum.js` | Key algorithmic application from Day 2026-12-11. |
| [Choosing Capital for Treeland](https://codeforces.com/problemset/problem/219/D) | `Codeforces` | `1700` | `choosingCapitalForTreeland.js` | Key algorithmic application from Day 2026-12-11. |
| [Substring](https://codeforces.com/problemset/problem/919/D) | `Codeforces` | `1700` | `substring.js` | Key algorithmic application from Day 2026-12-11. |
| [Chat Screenshots](https://codeforces.com/problemset/problem/1931/F) | `Codeforces` | `1700` | `chatScreenshots.js` | Key algorithmic application from Day 2026-12-11. |
| [Link Cut Centroids](https://codeforces.com/problemset/problem/1406/C) | `Codeforces` | `1700` | `linkCutCentroids.js` | Key algorithmic application from Day 2026-12-11. |
| [Beautiful Graph](https://codeforces.com/problemset/problem/1093/D) | `Codeforces` | `1700` | `beautifulGraph.js` | Key algorithmic application from Day 2026-12-11. |
| [0, 1, 2, Tree!](https://codeforces.com/problemset/problem/1950/F) | `Codeforces` | `1700` | `p012Tree.js` | Key algorithmic application from Day 2026-12-12. |
| [String Transformation 1](https://codeforces.com/problemset/problem/1383/A) | `Codeforces` | `1700` | `stringTransformation1.js` | Key algorithmic application from Day 2026-12-12. |
| [SlavicG's Favorite Problem](https://codeforces.com/problemset/problem/1760/G) | `Codeforces` | `1700` | `slavicGSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-12. |
| [Cow and Snacks](https://codeforces.com/problemset/problem/1209/D) | `Codeforces` | `1700` | `cowAndSnacks.js` | Key algorithmic application from Day 2026-12-12. |
| [Required Length](https://codeforces.com/problemset/problem/1681/D) | `Codeforces` | `1700` | `requiredLength.js` | Key algorithmic application from Day 2026-12-12. |
| [Minimum Maximum Distance](https://codeforces.com/problemset/problem/1881/F) | `Codeforces` | `1700` | `minimumMaximumDistance.js` | Key algorithmic application from Day 2026-12-13. |
| [Anadi and Domino](https://codeforces.com/problemset/problem/1210/A) | `Codeforces` | `1700` | `anadiAndDomino.js` | Key algorithmic application from Day 2026-12-13. |
| [Nephren gives a riddle](https://codeforces.com/problemset/problem/896/A) | `Codeforces` | `1700` | `nephrenGivesARiddle.js` | Key algorithmic application from Day 2026-12-13. |
| [Iris and Game on the Tree](https://codeforces.com/problemset/problem/2006/A) | `Codeforces` | `1700` | `irisAndGameOnTheTree.js` | Key algorithmic application from Day 2026-12-13. |
| [Mike and Stamps](https://www.codechef.com/problems/MIKE3) | `CodeChef` | `1903` | `mikeAndStamps.js` | Key algorithmic application from Day 2026-12-13. |
| [Relatively Prime Graph](https://codeforces.com/problemset/problem/1009/D) | `Codeforces` | `1700` | `relativelyPrimeGraph.js` | Key algorithmic application from Day 2026-12-14. |
| [Penchick and Desert Rabbit](https://codeforces.com/problemset/problem/2031/D) | `Codeforces` | `1700` | `penchickAndDesertRabbit.js` | Key algorithmic application from Day 2026-12-14. |
| [Pavel and barbecue](https://codeforces.com/problemset/problem/756/A) | `Codeforces` | `1700` | `pavelAndBarbecue.js` | Key algorithmic application from Day 2026-12-14. |
| [Gardening Friends](https://codeforces.com/problemset/problem/1822/F) | `Codeforces` | `1700` | `gardeningFriends.js` | Key algorithmic application from Day 2026-12-14. |
| [Trapmigiano Reggiano](https://codeforces.com/problemset/problem/2071/C) | `Codeforces` | `1700` | `trapmigianoReggiano.js` | Key algorithmic application from Day 2026-12-15. |
| [Medium Demon Problem (easy version)](https://codeforces.com/problemset/problem/2044/G1) | `Codeforces` | `1700` | `mediumDemonProblemEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Fix Flooded Floor](https://codeforces.com/problemset/problem/2052/F) | `Codeforces` | `1700` | `fixFloodedFloor.js` | Key algorithmic application from Day 2026-12-15. |
| [Mouse Hunt](https://codeforces.com/problemset/problem/1027/D) | `Codeforces` | `1700` | `mouseHunt.js` | Key algorithmic application from Day 2026-12-15. |
| [Colored Rooks](https://codeforces.com/problemset/problem/1068/C) | `Codeforces` | `1700` | `coloredRooks.js` | Key algorithmic application from Day 2026-12-15. |
| [Forming Teams](https://codeforces.com/problemset/problem/216/B) | `Codeforces` | `1700` | `formingTeams.js` | Key algorithmic application from Day 2026-12-16. |
| [Drunken Maze](https://codeforces.com/problemset/problem/2041/D) | `Codeforces` | `1700` | `drunkenMaze.js` | Key algorithmic application from Day 2026-12-16. |
| [Tree Pruning](https://codeforces.com/problemset/problem/2018/C) | `Codeforces` | `1700` | `treePruning.js` | Key algorithmic application from Day 2026-12-16. |
| [Paint the Tree](https://codeforces.com/problemset/problem/1975/D) | `Codeforces` | `1700` | `paintTheTree.js` | Key algorithmic application from Day 2026-12-16. |
| [Skibidus and Slay](https://codeforces.com/problemset/problem/2065/F) | `Codeforces` | `1700` | `skibidusAndSlay.js` | Key algorithmic application from Day 2026-12-16. |
| [Restore Graph](https://codeforces.com/problemset/problem/404/C) | `Codeforces` | `1800` | `restoreGraph.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum White Subtree](https://codeforces.com/problemset/problem/1324/F) | `Codeforces` | `1800` | `maximumWhiteSubtree.js` | Key algorithmic application from Day 2026-12-16. |
| [Fix a Tree](https://codeforces.com/problemset/problem/698/B) | `Codeforces` | `1700` | `fixATree.js` | Key algorithmic application from Day 2026-12-17. |
| [Bakry and Partitioning](https://codeforces.com/problemset/problem/1592/C) | `Codeforces` | `1700` | `bakryAndPartitioning.js` | Key algorithmic application from Day 2026-12-17. |
| [System Administrator](https://codeforces.com/problemset/problem/22/C) | `Codeforces` | `1700` | `systemAdministrator.js` | Key algorithmic application from Day 2026-12-17. |
| [High Load](https://codeforces.com/problemset/problem/827/B) | `Codeforces` | `1800` | `highLoad.js` | Key algorithmic application from Day 2026-12-17. |
| [Disgusting + GCD (Checker Version)](https://codeforces.com/problemset/problem/2284/C2) | `Codeforces` | `1700` | `disgustingGCDCheckerVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Connecting the Conflicts](https://codeforces.com/problemset/problem/2272/D) | `Codeforces` | `1700` | `connectingTheConflicts.js` | Key algorithmic application from Day 2026-12-18. |
| [What Does the Cow Say?](https://codeforces.com/problemset/problem/2261/E) | `Codeforces` | `1800` | `whatDoesTheCowSay.js` | Key algorithmic application from Day 2026-12-18. |
| [The Theorem of Two Cans](https://codeforces.com/problemset/problem/2284/D) | `Codeforces` | `2000` | `theTheoremOfTwoCans.js` | Key algorithmic application from Day 2026-12-18. |
| [0s and 1s](https://codeforces.com/problemset/problem/2278/G) | `Codeforces` | `2200` | `p0sAnd1s.js` | Key algorithmic application from Day 2026-12-18. |
| [Copper Squander](https://codeforces.com/problemset/problem/2275/G) | `Codeforces` | `1900` | `copperSquander.js` | Key algorithmic application from Day 2026-12-18. |
| [Modular Tree](https://codeforces.com/problemset/problem/2266/G) | `Codeforces` | `2200` | `modularTree.js` | Key algorithmic application from Day 2026-12-18. |
| [Signs of Prefix Sums](https://codeforces.com/problemset/problem/2260/D) | `Codeforces` | `1700` | `signsOfPrefixSums.js` | Key algorithmic application from Day 2026-12-18. |
| [Treasure Map Destruction (Counting Version)](https://codeforces.com/problemset/problem/2259/H) | `Codeforces` | `2200` | `treasureMapDestructionCountingVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Polygon](https://codeforces.com/problemset/problem/1360/E) | `Codeforces` | `1300` | `polygon.js` | Key algorithmic application from Day 2026-12-18. |
| [Black, Gray and White](https://codeforces.com/problemset/problem/2283/D) | `Codeforces` | `1500` | `blackGrayAndWhite.js` | Key algorithmic application from Day 2026-12-20. |
| [Fair and Square](https://codeforces.com/problemset/problem/2241/E) | `Codeforces` | `1600` | `fairAndSquare.js` | Key algorithmic application from Day 2026-12-20. |
| [Cirno and Number (Hard Version)](https://codeforces.com/problemset/problem/2228/C2) | `Codeforces` | `1600` | `cirnoAndNumberHardVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [The 67th Tree Problem](https://codeforces.com/problemset/problem/2218/F) | `Codeforces` | `1500` | `the67thTreeProblem.js` | Key algorithmic application from Day 2026-12-20. |
| [Idiot First Search](https://codeforces.com/problemset/problem/2195/E) | `Codeforces` | `1500` | `idiotFirstSearch.js` | Key algorithmic application from Day 2026-12-20. |
| [Tree Coloring (Easy Version)](https://codeforces.com/problemset/problem/2183/D1) | `Codeforces` | `1500` | `treeColoringEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum Distance To Port](https://codeforces.com/problemset/problem/2172/M) | `Codeforces` | `1400` | `maximumDistanceToPort.js` | Key algorithmic application from Day 2026-12-21. |
| [Cluster Computing System](https://codeforces.com/problemset/problem/2172/F) | `Codeforces` | `1600` | `clusterComputingSystem.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (hard version)](https://codeforces.com/problemset/problem/2171/F) | `Codeforces` | `1600` | `raeTaylorAndTreesHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (easy version)](https://codeforces.com/problemset/problem/2171/D) | `Codeforces` | `1400` | `raeTaylorAndTreesEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Tree, TREE!!!](https://codeforces.com/problemset/problem/2167/F) | `Codeforces` | `1600` | `treeTree.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Sum OR (Easy Version)](https://codeforces.com/problemset/problem/2146/D1) | `Codeforces` | `1500` | `maxSumOrEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Tree](https://codeforces.com/problemset/problem/2143/C) | `Codeforces` | `1300` | `maxTree.js` | Key algorithmic application from Day 2026-12-21. |
| [Arboris Contractio](https://codeforces.com/problemset/problem/2131/D) | `Codeforces` | `1400` | `arborisContractio.js` | Key algorithmic application from Day 2026-12-22. |
| [Double Perspective](https://codeforces.com/problemset/problem/2129/A) | `Codeforces` | `1300` | `doublePerspective.js` | Key algorithmic application from Day 2026-12-22. |
| [Divine Tree](https://codeforces.com/problemset/problem/2120/C) | `Codeforces` | `1400` | `divineTree.js` | Key algorithmic application from Day 2026-12-22. |
| [Kirei Attacks the Estate](https://codeforces.com/problemset/problem/2114/E) | `Codeforces` | `1400` | `kireiAttacksTheEstate.js` | Key algorithmic application from Day 2026-12-22. |
| [Neo's Escape](https://codeforces.com/problemset/problem/2108/C) | `Codeforces` | `1500` | `neoSEscape.js` | Key algorithmic application from Day 2026-12-22. |
| [Disappearing Permutation](https://codeforces.com/problemset/problem/2086/C) | `Codeforces` | `1300` | `disappearingPermutation.js` | Key algorithmic application from Day 2026-12-22. |
| [Devyatkino](https://codeforces.com/problemset/problem/2067/C) | `Codeforces` | `1500` | `devyatkino.js` | Key algorithmic application from Day 2026-12-22. |

| [Distinct Edge Walk](https://www.codechef.com/problems/CSTWLK) | `CodeChef` | `1750 (DSAMONDAY034)` | `distinctEdgeWalk.js` | Minimum distinct-edge walk from `S` to `T` via `V` equals the 3-terminal Steiner tree: run Dijkstra from `S`, `T`, and `V` and take `min_x (distS[x] + distT[x] + distV[x])`. |
| [Maximize the Root](https://codeforces.com/problemset/problem/1997/D) | `Codeforces` | `1500` | `maximizeTheRoot.js` | Key algorithmic application from Day 2026-12-23. |
| [Anji's Binary Tree](https://codeforces.com/problemset/problem/1900/C) | `Codeforces` | `1300` | `anjiSBinaryTree.js` | Key algorithmic application from Day 2026-12-24. |
| [Stepan and Permutation](https://codeforces.com/problemset/problem/2244/C) | `Codeforces` | `1100` | `stepanAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Good times Good times](https://codeforces.com/problemset/problem/2241/B) | `Codeforces` | `1100` | `goodTimesGoodTimes.js` | Key algorithmic application from Day 2026-12-25. |
| [Huge Pile](https://codeforces.com/problemset/problem/2184/C) | `Codeforces` | `1100` | `hugePile2.js` | Key algorithmic application from Day 2026-12-25. |
| [Construct an Array (Easy Version)](https://codeforces.com/problemset/problem/2245/D1) | `Codeforces` | `1700` | `constructAnArrayEasyVersion.js` | Key algorithmic application from Day 2026-12-26. |
| [Anya Loves Trees!](https://codeforces.com/problemset/problem/2244/F) | `Codeforces` | `1700` | `anyaLovesTrees.js` | Key algorithmic application from Day 2026-12-26. |
| [Simons and Beating Peaks](https://codeforces.com/problemset/problem/2205/D) | `Codeforces` | `1700` | `simonsAndBeatingPeaks.js` | Key algorithmic application from Day 2026-12-26. |
| [Abraham's Great Escape](https://codeforces.com/problemset/problem/2155/B) | `Codeforces` | `1100` | `abrahamSGreatEscape.js` | Key algorithmic application from Day 2026-12-26. |
| [Red Light, Green Light (Easy version)](https://codeforces.com/problemset/problem/2118/D1) | `Codeforces` | `1700` | `redLightGreenLightEasyVersion.js` | Key algorithmic application from Day 2026-12-27. |
| [Reachability and Tree](https://codeforces.com/problemset/problem/2112/D) | `Codeforces` | `1700` | `reachabilityAndTree.js` | Key algorithmic application from Day 2026-12-27. |
| [Fewer Batteries](https://codeforces.com/problemset/problem/2110/D) | `Codeforces` | `1700` | `fewerBatteries.js` | Key algorithmic application from Day 2026-12-27. |
| [Extra Road](https://codeforces.com/problemset/problem/2290/H) | `Codeforces` | `1700` | `extraRoad.js` | Key algorithmic application from Day 2026-12-28. |
| [The Endspeaker (Easy Version)](https://codeforces.com/problemset/problem/2027/D1) | `Codeforces` | `1700` | `theEndspeakerEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Skipping](https://codeforces.com/problemset/problem/2023/B) | `Codeforces` | `1700` | `skipping.js` | Key algorithmic application from Day 2026-12-28. |
| [Sakurako's Hobby](https://codeforces.com/problemset/problem/2008/D) | `Codeforces` | `1100` | `sakurakoSHobby.js` | Key algorithmic application from Day 2026-12-28. |
| [Drama](https://codeforces.com/problemset/problem/2294/D) | `Codeforces` | `1700` | `drama.js` | Key algorithmic application from Day 2026-12-29. |
| [Maximize the Largest Component (Easy Version)](https://codeforces.com/problemset/problem/1985/H1) | `Codeforces` | `1700` | `maximizeTheLargestComponentEasyVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Game on Tree (Medium)](https://codeforces.com/problemset/problem/1970/C2) | `Codeforces` | `1700` | `gameOnTreeMedium.js` | Key algorithmic application from Day 2026-12-29. |
| [Permutation Game](https://codeforces.com/problemset/problem/1968/D) | `Codeforces` | `1300` | `permutationGame2.js` | Key algorithmic application from Day 2026-12-29. |
| [Begginer's Zelda](https://codeforces.com/problemset/problem/1905/B) | `Codeforces` | `1100` | `begginerSZelda.js` | Key algorithmic application from Day 2026-12-29. |
| [Leaf Fall and a Bird (Easy Version)](https://codeforces.com/problemset/problem/2305/G1) | `Codeforces` | `1700` | `leafFallAndABirdEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Monkey on Trees (Hard Version)](https://codeforces.com/problemset/problem/2302/B) | `Codeforces` | `1700` | `monkeyOnTreesHardVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Mooclear War](https://codeforces.com/problemset/problem/2301/E) | `Codeforces` | `1600` | `mooclearWar.js` | Key algorithmic application from Day 2026-12-30. |
| [Division Path](https://codeforces.com/problemset/problem/2295/E) | `Codeforces` | `1300` | `divisionPath.js` | Key algorithmic application from Day 2026-12-30. |
| [Mad City](https://codeforces.com/problemset/problem/1873/H) | `Codeforces` | `1700` | `madCity.js` | Key algorithmic application from Day 2026-12-30. |
| [Candy Party (Easy Version)](https://codeforces.com/problemset/problem/1868/B1) | `Codeforces` | `1700` | `candyPartyEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [The Third Letter](https://codeforces.com/problemset/problem/1850/H) | `Codeforces` | `1700` | `theThirdLetter.js` | Key algorithmic application from Day 2026-12-31. |
| [The Lakes](https://codeforces.com/problemset/problem/1829/E) | `Codeforces` | `1100` | `theLakes.js` | Key algorithmic application from Day 2026-12-31. |
| [Bouncy Ball](https://codeforces.com/problemset/problem/1807/F) | `Codeforces` | `1700` | `bouncyBall.js` | Key algorithmic application from Day 2026-12-31. |
| [Train Splitting](https://codeforces.com/problemset/problem/1776/F) | `Codeforces` | `1700` | `trainSplitting.js` | Key algorithmic application from Day 2026-12-31. |

---

## 7. Common Pitfalls & Anti-Patterns
- **Unvisited Array Re-initialization:** In multi-test case problems, avoid `new Array(N)` per testcase if $\sum N$ is large; clear only visited elements or use testcase ID tracking.
