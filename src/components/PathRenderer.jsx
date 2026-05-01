import React from 'react'

const PathRenderer = ({ visitedCells }) => {
  if (visitedCells.length < 2) return null

  // Calculate cell centers
  // Grid is 288px wide (72 * 4, but tailwind w-72 is 288px)
  // There are 5 columns, gap is 8px (gap-2)
  // (288 - (4 * 8)) / 5 = 51.2px per cell
  // But wait, it's easier to just use percentages or relative to container

  const getCenter = (cell) => {
    // grid-cols-5 with gap-2
    // Each cell center in percentage:
    // col 0 -> (100/5 * 0.5) = 10%
    // col 1 -> (100/5 * 1.5) = 30%
    // etc.
    // However, gaps make it slightly more complex.
    // Let's use 384px fixed (w-96) for simplicity.
    const cellSize = 384 / 5
    return {
      x: cell.col * cellSize + cellSize / 2,
      y: cell.row * cellSize + cellSize / 2
    }
  }

  const points = visitedCells.map(getCenter)
  const pathString = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <svg className="absolute top-0 left-0 w-96 h-96 pointer-events-none z-20">
      <path
        d={pathString}
        fill="none"
        stroke="#008b45"
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-90"
      />
    </svg>
  )
}

export default PathRenderer
