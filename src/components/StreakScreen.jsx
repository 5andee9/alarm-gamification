import React from 'react'
import { Flame, Calendar, CheckCircle2 } from 'lucide-react'

const StreakScreen = ({ solveTime, onReset }) => {
  const streak = 5
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const completedDays = [true, true, true, true, true, false, false]

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}s`
  }

  const dummyTimes = ['42s', '38s', '45s', '35s', '40s', '-', '-']

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-10 bg-[#0a0a0a] animate-slide-left">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-12">
          <div className="relative mb-6">
            <Flame className="w-20 h-20 text-orange-500 relative z-10" />
          </div>
          <h2 className="text-4xl font-black text-white mb-2">{streak} Day Streak!</h2>
          <div className="flex flex-col items-center gap-2">
            <p className="text-white/40 uppercase tracking-[0.2em] text-xs font-bold">Unstoppable Morning</p>
            <div className="px-4 py-1.5 bg-alarm-green/10 rounded-full border border-alarm-green/20">
              <p className="text-alarm-green text-xs font-bold flex items-center gap-2">
                Solved in {formatTime(solveTime)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-12 backdrop-blur-md">
          <div className="flex justify-between items-center mb-6">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white/60">
              <Calendar className="w-4 h-4" />
              Weekly Progress
            </h3>
            <span className="text-xs font-bold text-alarm-green">85% Consistency</span>
          </div>

          <div className="flex justify-between gap-1">
            {days.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`
                  w-10 h-10 rounded-xl flex items-center justify-center border transition-all
                  ${completedDays[i] 
                    ? 'bg-alarm-green border-alarm-green text-white' 
                    : 'bg-white/5 border-white/10 text-white/20'}
                `}>
                  {completedDays[i] ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-xs font-bold">{day}</span>}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-white/20 uppercase leading-tight">{day}</span>
                  <span className={`text-[9px] font-bold leading-tight ${completedDays[i] ? 'text-alarm-green' : 'text-white/10'}`}>
                    {dummyTimes[i]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={onReset}
          className="w-full py-5 bg-white text-black rounded-2xl font-black text-lg hover:bg-white/90 active:scale-[0.98] transition-all shadow-xl"
        >
          START MY DAY
        </button>
      </div>
    </div>
  )
}

export default StreakScreen
