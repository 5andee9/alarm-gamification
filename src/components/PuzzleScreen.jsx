import React, { useState, useEffect, useMemo } from 'react'
import { Clock, RefreshCw, Zap } from 'lucide-react'
import PuzzleGrid from './PuzzleGrid'
import PathRenderer from './PathRenderer'
import { usePuzzleLogic } from '../hooks/usePuzzleLogic'
import { generateRandomPuzzle } from '../utils/puzzleUtils'
import HowToPlayImg from '../assets/Frame 1171275547.png'

const PuzzleScreen = ({ onSolve }) => {
  const [timer, setTimer] = useState(0)
  const [puzzle, setPuzzle] = useState(() => generateRandomPuzzle())

  const { nodes, solutionPath } = puzzle

  const { visitedCells, solvedNodes, handleCellEnter, resetPath, solveAutomatically } = usePuzzleLogic(nodes, () => onSolve(timer))

  useEffect(() => {
    const interval = setInterval(() => setTimer(t => t + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  const handleShuffle = () => {
    resetPath()
    setPuzzle(generateRandomPuzzle())
  }

  const handleAutoSolve = () => {
    solveAutomatically(solutionPath, nodes.map(n => n.id))
  }

  return (
    <div className={`h-full w-full flex flex-col items-center justify-center p-6 animate-slide-left`}>
      <header className="w-full max-w-md flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10">
            <Clock className="text-alarm-green w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold">Solve to Turn Off</h2>
        </div>
        <div className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono font-bold text-white/70 border border-white/10">
          {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}S
        </div>
      </header>

      <div className="relative bg-dark-card p-0 rounded-3xl border border-dark-border shadow-2xl">
        <PuzzleGrid
          nodes={nodes}
          solvedNodes={solvedNodes}
          visitedCells={visitedCells}
          onCellEnter={handleCellEnter}
          onReset={resetPath}
        />
        <PathRenderer visitedCells={visitedCells} nodes={nodes} solvedNodes={solvedNodes} />
      </div>



      <footer className="mt-8 w-full max-w-md">
        <p className="text-white/40 text-xs uppercase tracking-widest mb-3 text-center">
          How to Play
        </p>
        <img
          src={HowToPlayImg}
          alt="How to Play"
          className="w-1/2 mx-auto block rounded-2xl shadow-lg border border-dark-border"
        />
      </footer>
    </div>
  )
}

export default PuzzleScreen
