import React, { useEffect, useState } from 'react'
import { Sun, ArrowRight } from 'lucide-react'

const GoodMorningScreen = ({ onNext }) => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // Generate confetti particles
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
      size: 5 + Math.random() * 10,
      color: ['#f2d74e', '#991b1b', '#22c55e', '#ffffff'][Math.floor(Math.random() * 4)]
    }))
    setParticles(newParticles)
  }, [])

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  })

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-10 bg-black overflow-hidden relative">
      {/* Confetti */}
      {particles.map(p => (
        <div 
          key={p.id}
          className="absolute top-0 animate-fall"
          style={{ 
            left: `${p.left}%`, 
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '0'
          }}
        />
      ))}

      <div className="z-10 flex flex-col items-center text-center">
        <div className="mb-6 animate-bounce-soft">
          <Sun className="w-24 h-24 text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.6)]" />
        </div>
        
        <h1 className="text-5xl font-bold mb-4 animate-fade-in bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          Good Morning!
        </h1>
        
        <p className="text-white/80 text-lg mb-8 max-w-xs animate-fade-in [animation-delay:0.5s]">
          You're up! Today is going to be amazing.
        </p>

        <div className="px-6 py-2 bg-white/5 rounded-full border border-white/10 text-white/40 text-sm mb-12 animate-fade-in [animation-delay:1s]">
          {today}
        </div>

        <button 
          onClick={onNext}
          className="group flex items-center gap-3 btn-green-gradient px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl animate-fade-in [animation-delay:1.5s]"
        >
          Show Streak
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )
}

export default GoodMorningScreen
