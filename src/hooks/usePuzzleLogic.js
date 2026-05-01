import { useState, useCallback } from 'react'

export const usePuzzleLogic = (nodes, onSolve) => {
  const [visitedCells, setVisitedCells] = useState([]) // Array of {row, col}
  const [solvedNodes, setSolvedNodes] = useState([]) // Array of node IDs

  const resetPath = useCallback(() => {
    setVisitedCells([])
    setSolvedNodes([])
  }, [])

  const handleCellEnter = useCallback((row, col) => {
    setVisitedCells((prev) => {
      // 1. If path is empty, must start at Node 1
      if (prev.length === 0) {
        const startNode = nodes.find(n => n.row === row && n.col === col)
        if (startNode && startNode.id === 1) {
          setSolvedNodes([1])
          return [{ row, col }]
        }
        return prev
      }

      const last = prev[prev.length - 1]
      const secondLast = prev[prev.length - 2]

      // 2. Handle Backtracking (Undo)
      if (secondLast && secondLast.row === row && secondLast.col === col) {
        // If we backed out of a node, remove it from solvedNodes
        const nodeAtLast = nodes.find(n => n.row === last.row && n.col === last.col)
        if (nodeAtLast) {
          setSolvedNodes(s => s.filter(id => id !== nodeAtLast.id))
        }
        return prev.slice(0, -1)
      }

      // 3. Prevent duplicate entries (staying in same cell)
      if (last.row === row && last.col === col) return prev

      // 4. Enforce Orthogonal adjacency
      const rowDiff = Math.abs(row - last.row)
      const colDiff = Math.abs(col - last.col)
      const isAdjacent = (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)
      
      if (!isAdjacent) return prev

      // 5. Prevent self-crossing
      const isVisited = prev.some(c => c.row === row && c.col === col)
      if (isVisited) return prev

      // 6. Check for Node Contact
      const node = nodes.find(n => n.row === row && n.col === col)
      if (node) {
        const lastSolved = solvedNodes[solvedNodes.length - 1]
        const maxNumId = Math.max(...nodes.map(n => typeof n.id === 'number' ? n.id : 0))
        const expectedId = lastSolved === maxNumId ? 'OFF' : (typeof lastSolved === 'number' ? lastSolved + 1 : null)

        if (node.id === expectedId) {
          setSolvedNodes(s => [...s, node.id])
          if (node.id === 'OFF') {
            setTimeout(onSolve, 100)
          }
        } else if (!solvedNodes.includes(node.id)) {
          // Wrong node sequence - block move or allow but don't add to solvedNodes?
          // The request says "must visit each numbered node in sequence".
          // Typically in Zip games, you can pass through a node cell even if not sequence? 
          // No, usually nodes act as blockages if not next.
          return prev 
        }
      }

      return [...prev, { row, col }]
    })
  }, [nodes, solvedNodes, onSolve])

  const solveAutomatically = useCallback((path, finalNodes) => {
    setVisitedCells(path)
    setSolvedNodes(finalNodes)
    setTimeout(onSolve, 500)
  }, [onSolve])

  return {
    visitedCells,
    solvedNodes,
    handleCellEnter,
    resetPath,
    solveAutomatically
  }
}
