"use client"

import { useState } from "react"

export default function FlightControlsHelp() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="absolute bottom-4 right-4 bg-black/70 text-white p-2 rounded border border-gray-500/30 text-xs z-10"
      >
        CONTROLS
      </button>
    )
  }

  return (
    <div className="absolute bottom-4 right-4 text-white font-mono text-xs z-10 max-w-[250px]">
      <div className="bg-black/70 p-3 rounded border border-gray-500/30">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-400 font-bold">FLIGHT CONTROLS</span>
          <button onClick={() => setIsVisible(false)} className="text-gray-500 hover:text-white">
            ×
          </button>
        </div>

        <div className="space-y-1 text-[10px]">
          <div>
            <span className="text-cyan-400">W/S or ↑/↓:</span> Thrust
          </div>
          <div>
            <span className="text-cyan-400">A/D or ←/→:</span> Yaw
          </div>
          <div>
            <span className="text-cyan-400">I/K:</span> Pitch
          </div>
          <div>
            <span className="text-cyan-400">J/L:</span> Roll
          </div>
          <div>
            <span className="text-cyan-400">SPACE:</span> Anti-Gravity
          </div>
        </div>
      </div>
    </div>
  )
}
