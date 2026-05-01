import React, { useState, useEffect, useRef } from 'react'
import SwipeScreen from './components/SwipeScreen'
import PuzzleScreen from './components/PuzzleScreen'
import GoodMorningScreen from './components/GoodMorningScreen'
import StreakScreen from './components/StreakScreen'
import AlarmSound from './assets/3dabrar-funny-alarm-317531.mp3'

function App() {
  const [screen, setScreen] = useState('swipe') // 'swipe' | 'puzzle' | 'celebrate' | 'streak'
  const [alarmActive, setAlarmActive] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio(AlarmSound)
    audio.loop = true
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  const startAlarm = () => {
    if (alarmActive) return;
    
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.warn("Audio play blocked by browser:", err))
      setAlarmActive(true)
    }
  }

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setAlarmActive(false)
  }

  const [solveTime, setSolveTime] = useState(0)

  const handleStartPuzzle = () => {
    stopAlarm()
    setScreen('puzzle')
  }

  const handleSolvePuzzle = (time) => {
    setSolveTime(time)
    stopAlarm()
    setScreen('celebrate')
  }

  const handleShowStreak = () => {
    setScreen('streak')
  }

  const handleReset = () => {
    setScreen('swipe')
  }

  return (
    <div className="h-screen w-screen bg-dark-bg overflow-hidden relative">
      {screen === 'swipe' && (
        <SwipeScreen onSwipe={handleStartPuzzle} onTouch={startAlarm} />
      )}
      {screen === 'puzzle' && (
        <PuzzleScreen onSolve={handleSolvePuzzle} />
      )}
      {screen === 'celebrate' && (
        <GoodMorningScreen onNext={handleShowStreak} />
      )}
      {screen === 'streak' && (
        <StreakScreen solveTime={solveTime} onReset={handleReset} />
      )}
    </div>
  )
}

export default App
