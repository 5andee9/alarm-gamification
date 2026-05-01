/**
 * Generates a random self-avoiding walk on a 5x5 grid and places nodes along it.
 * @param {number} gridSize - The size of the grid (default 5).
 * @param {Array} nodeIds - The IDs of the nodes to place (e.g., [1, 2, 3, 4, 5, 6, 'OFF']).
 * @returns {Object} - { nodes: Array, path: Array }
 */
export const generateRandomPuzzle = (gridSize = 5, nodeIds = [1, 2, 3, 4, 5, 6, 7, 8, 'OFF']) => {
  const getNeighbors = (r, c) => {
    const neighbors = [];
    if (r > 0) neighbors.push({ row: r - 1, col: c });
    if (r < gridSize - 1) neighbors.push({ row: r + 1, col: c });
    if (c > 0) neighbors.push({ row: r, col: c - 1 });
    if (c < gridSize - 1) neighbors.push({ row: r, col: c + 1 });
    return neighbors;
  };

  let attempts = 0;
  while (attempts < 100) {
    attempts++;
    const path = [];
    let curr = { 
      row: Math.floor(Math.random() * gridSize), 
      col: Math.floor(Math.random() * gridSize) 
    };
    path.push(curr);

    const visited = new Set();
    visited.add(`${curr.row},${curr.col}`);

    // Generate a long enough path
    const targetLength = Math.max(15, nodeIds.length * 2 + Math.floor(Math.random() * 5));
    
    for (let i = 0; i < 50; i++) {
      const neighbors = getNeighbors(curr.row, curr.col).filter(
        n => !visited.has(`${n.row},${n.col}`)
      );
      if (neighbors.length === 0) break;
      
      curr = neighbors[Math.floor(Math.random() * neighbors.length)];
      path.push(curr);
      visited.add(`${curr.row},${curr.col}`);
      
      if (path.length >= targetLength) break;
    }

    if (path.length >= nodeIds.length) {
      // Place nodes along the path
      // Ensure node 1 is at index 0 or close to it
      const nodes = [];
      const step = Math.floor(path.length / nodeIds.length);
      
      for (let i = 0; i < nodeIds.length; i++) {
        const pathIndex = i === nodeIds.length - 1 ? path.length - 1 : i * step;
        nodes.push({
          id: nodeIds[i],
          row: path[pathIndex].row,
          col: path[pathIndex].col
        });
      }
      
      return { nodes, solutionPath: path };
    }
  }

  // Fallback to a simple layout if generation fails
  return {
    nodes: [
      { id: 1, row: 0, col: 0 },
      { id: 2, row: 0, col: 2 },
      { id: 3, row: 0, col: 4 },
      { id: 4, row: 2, col: 4 },
      { id: 5, row: 4, col: 4 },
      { id: 6, row: 4, col: 2 },
      { id: 7, row: 4, col: 0 },
      { id: 8, row: 2, col: 0 },
      { id: 'OFF', row: 2, col: 2 },
    ],
    solutionPath: [
      { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 }, { row: 0, col: 4 },
      { row: 1, col: 4 }, { row: 2, col: 4 }, { row: 3, col: 4 }, { row: 4, col: 4 },
      { row: 4, col: 3 }, { row: 4, col: 2 }, { row: 4, col: 1 }, { row: 4, col: 0 },
      { row: 3, col: 0 }, { row: 2, col: 0 }, { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 2, col: 2 }
    ]
  };
};
