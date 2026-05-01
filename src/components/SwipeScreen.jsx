import React, { useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'

const SwipeScreen = ({ onSwipe, onTouch }) => {
  const [time, setTime] = useState('20:30')
  const [swipePos, setSwipePos] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Attempt to play immediately (may be blocked by browser without interaction)
    onTouch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleStart = (e) => {
    setIsDragging(true)
    onTouch()
  }

  const handleMove = (e) => {
    if (!isDragging) return
    const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX
    const track = document.getElementById('swipe-track')
    if (track) {
      const rect = track.getBoundingClientRect()
      let pos = clientX - rect.left - 25 // 25 is half the button width
      pos = Math.max(0, Math.min(pos, rect.width - 50))
      setSwipePos(pos)

      if (pos >= rect.width - 60) {
        setIsDragging(false)
        onSwipe()
      }
    }
  }

  const handleEnd = () => {
    if (isDragging) {
      setSwipePos(0)
      setIsDragging(false)
    }
  }

  return (
    <div className="h-full w-full flex flex-col justify-between p-10 animate-fade-in"
      onClick={onTouch}
      onMouseMove={handleMove}
      onMouseUp={handleEnd}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}>

      <div className="mt-20 flex flex-col items-center text-center">
        <h1 className="text-8xl font-bold text-white tracking-tighter opacity-90">
          {time}
        </h1>
        <p className="text-alarm-green text-xl mt-2 font-medium opacity-80">
          ALARM IS READY
        </p>
      </div>
      <div className="mb-20 w-full flex flex-col items-center">
        <div id="swipe-track" className="relative w-full max-w-xs h-16 bg-white/5 rounded-full border border-white/10 flex items-center p-2 backdrop-blur-sm">
          <div
            className="absolute left-2 w-12 h-12 rounded-full btn-green-gradient flex items-center justify-center cursor-pointer shadow-xl z-10 transition-transform duration-75"
            style={{ transform: `translateX(${swipePos}px)` }}
            onMouseDown={handleStart}
            onTouchStart={handleStart}
          >
            <ChevronRight className="text-white w-6 h-6" />
          </div>
          <div className="w-full text-center pr-4">
            <span className="text-white/40 text-sm font-medium animate-pulse">
              Swipe to start &gt;&gt;
            </span>
          </div>
        </div>
        <p className="mt-4 text-white/30 text-xs uppercase tracking-widest">
          Solve to Stop
        </p>
      </div>
    </div>
  )
}

export default SwipeScreen
