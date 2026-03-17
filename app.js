/**

 * Disjoint Set Union (DSU) / Union-Find with Path Compression and Union by Rank.

 * Performance: O(α(V)) where α is the inverse Ackermann function.

 */

class DisjointSet {

  constructor(nodes) {

    this.parent = {};

    this.rank = {};



    nodes.forEach(node => {

      this.parent[node] = node;

      this.rank[node] = 0;

    });

  }



  // Find with Path Compression

  find(node) {

    if (this.parent[node] !== node) {

      this.parent[node] = this.find(this.parent[node]);

    }

    return this.parent[node];

  }



  // Union by Rank

  union(node1, node2) {

    let root1 = this.find(node1);

    let root2 = this.find(node2);



    if (root1 !== root2) {

      if (this.rank[root1] > this.rank[root2]) {

        this.parent[root2] = root1;

      } else if (this.rank[root1] < this.rank[root2]) {

        this.parent[root1] = root2;

      } else {

        this.parent[root2] = root1;

        this.rank[root1]++;

      }

      return true; // Successfully connected

    }

    return false; // Already connected (cycle prevented)

  }

}



/**

 * Kruskal's Algorithm to find Minimum Spanning Tree

 * @param {string[]} nodes - List of computer names

 * @param {Array} edges - Array of objects {u, v, cost}

 */

function calculateMST(nodes, edges) {

  // 1. Sort edges by cost (ascending)

  // Time Complexity: O(E log E)

  const sortedEdges = [...edges].sort((a, b) => a.cost - b.cost);

  

  const dsu = new DisjointSet(nodes);

  const mstEdges = [];

  let totalCost = 0;



  for (const edge of sortedEdges) {

    const { u, v, cost } = edge;

    

    // 2. If u and v are not in the same set, add the edge

    if (dsu.union(u, v)) {

      mstEdges.push(edge);

      totalCost += cost;

    }



    // Optimization: Stop if we've found V-1 edges

    if (mstEdges.length === nodes.length - 1) break;

  }



  return { mstEdges, totalCost };

}



// --- Dynamic Input Logic (Node.js Environment) ---

const readline = require('readline').createInterface({

  input: process.stdin,

  output: process.stdout

});



async function run() {

  const question = (query) => new Promise((resolve) => readline.question(query, resolve));



  console.log("--- Office Cable Layout Designer ---");

  const nodesInput = await question("Enter computer names (comma separated): ");

  const nodes = nodesInput.split(',').map(n => n.trim());



  const edges = [];

  console.log("Enter connections as 'Node1, Node2, Cost' (type 'done' to finish):");



  while (true) {

    const entry = await question("> ");

    if (entry.toLowerCase() === 'done') break;



    const [u, v, costStr] = entry.split(',').map(s => s.trim());

    const cost = parseInt(costStr);



    if (nodes.includes(u) && nodes.includes(v) && !isNaN(cost)) {

      edges.push({ u, v, cost });

    } else {

      console.log("Invalid entry. Ensure names match initial list and cost is a number.");

    }

  }



  const result = calculateMST(nodes, edges);



  console.log("\n--- Optimized Connections ---");

  result.mstEdges.forEach(e => console.log(`${e.u} <--> ${e.v} (Cost: ${e.cost})`));

  console.log(`Total Network Cost: ${result.totalCost}`);

  

  readline.close();

}



run();
