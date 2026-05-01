import React, { useRef, useState } from 'react'

const PuzzleGrid = ({ nodes, solvedNodes, visitedCells, onCellEnter, onReset }) => {
  const gridRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)

  const handleStart = (e) => {
    setIsDrawing(true)
    handleInteraction(e)
  }

  const handleMove = (e) => {
    if (!isDrawing) return
    handleInteraction(e)
  }

  const handleEnd = () => {
    setIsDrawing(false)
  }

  const handleInteraction = (e) => {
    if (!gridRef.current) return
    const rect = gridRef.current.getBoundingClientRect()
    const clientX = e.type?.includes('touch') ? e.touches[0].clientX : e.clientX
    const clientY = e.type?.includes('touch') ? e.touches[0].clientY : e.clientY
    
    const x = clientX - rect.left
    const y = clientY - rect.top
    
    const cellSize = rect.width / 5
    const col = Math.floor(x / cellSize)
    const row = Math.floor(y / cellSize)
    
    if (col >= 0 && col < 5 && row >= 0 && row < 5) {
      onCellEnter(row, col)
    }
  }

  return (
    <div 
      ref={gridRef}
      className="grid grid-cols-5 grid-rows-5 bg-[#0a0a0a] rounded-3xl overflow-hidden border border-[#333] w-96 h-96 cursor-crosshair touch-none select-none"
      onMouseDown={handleStart}
      onMouseMove={handleMove}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
    >
      {[...Array(25)].map((_, i) => {
        const row = Math.floor(i / 5)
        const col = i % 5
        const node = nodes.find(n => n.row === row && n.col === col)
        const isVisited = visitedCells.some(c => c.row === row && c.col === col)
        
        return (
          <div 
            key={i} 
            className={`
              relative w-full h-full flex items-center justify-center 
              transition-colors duration-200
              ${isVisited ? 'bg-[#008b45]/10' : 'bg-transparent'} 
              border-[0.5px] border-[#333]
            `}
          >
            {node && (
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-black text-lg z-30
                ${node.id === 'OFF' 
                  ? 'bg-[#990000] text-white' 
                  : 'bg-white border-2 border-[#008b45] text-[#008b45]'}
                shadow-xl
              `}>
                {node.id}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default PuzzleGrid
