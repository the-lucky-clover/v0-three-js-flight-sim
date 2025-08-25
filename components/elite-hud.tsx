"use client"

import { useState, useEffect } from "react"

interface EliteHUDProps {
  flightState: {
    position: { x: number; y: number; z: number }
    velocity: { x: number; y: number; z: number; length?: number }
    thrust: number
    antiGravity: number
    isLanded: boolean
  }
}

export default function EliteHUD({ flightState }: EliteHUDProps) {
  const [missionTime, setMissionTime] = useState(0)
  const [radarSweep, setRadarSweep] = useState(0)
  const [currentMissionIndex, setCurrentMissionIndex] = useState(0)
  const [targetingMode, setTargetingMode] = useState(true)

  const speed =
    flightState.velocity.length ||
    Math.sqrt(flightState.velocity.x ** 2 + flightState.velocity.y ** 2 + flightState.velocity.z ** 2)

  const altitude = Math.max(0, flightState.position.y + 45)
  const thrustPercent = Math.abs(flightState.thrust) * 100
  const antiGravPercent = flightState.antiGravity * 100

  const missionUpdates = [
    "CERES ANOMALY SCAN: 67% COMPLETE",
    "STEALTH SIGNATURE: MINIMAL",
    "PLASMA DRIVES: OPTIMAL EFFICIENCY",
    "GRAVITATIONAL SENSORS: ACTIVE",
    "BRIGHT SPOT ANALYSIS: IN PROGRESS",
    "ORBITAL MECHANICS: STABLE",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setMissionTime((prev) => prev + 1)
      setRadarSweep((prev) => (prev + 6) % 360)
      if (missionTime % 40 === 0) {
        setCurrentMissionIndex((prev) => (prev + 1) % missionUpdates.length)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [missionTime])

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Single Consolidated HUD Panel */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-[95vw] max-w-7xl">
        <div
          className="relative bg-black/80 backdrop-blur-md border-2 border-cyan-400/60 rounded-lg overflow-hidden"
          style={{
            boxShadow: `
              0 0 40px rgba(0, 255, 255, 0.4),
              inset 0 0 30px rgba(0, 255, 255, 0.1),
              0 0 80px rgba(0, 255, 255, 0.2)
            `,
          }}
        >
          {/* Holographic Grid Overlay */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="cyan" strokeWidth="0.5" opacity="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Animated Border Glow */}
          <div
            className="absolute inset-0 rounded-lg"
            style={{
              background: `linear-gradient(45deg, 
                transparent 0%, 
                rgba(0, 255, 255, 0.1) 25%, 
                transparent 50%, 
                rgba(0, 255, 255, 0.1) 75%, 
                transparent 100%)`,
              animation: "borderPulse 4s ease-in-out infinite",
            }}
          />

          {/* Main Grid Layout */}
          <div className="relative grid grid-cols-12 gap-6 p-8 h-48 font-mono">
            {/* Left Section - Mission Updates */}
            <div className="col-span-3 space-y-4">
              <div className="text-center pb-2 border-b border-cyan-400/40">
                <h3 className="text-cyan-400 text-sm font-bold tracking-wider uppercase">Mission Status</h3>
              </div>

              <div className="space-y-3">
                <div className="bg-black/40 rounded p-3 border border-green-400/30">
                  <div className="text-green-400 text-xs mb-1 italic">CURRENT OBJECTIVE</div>
                  <div className="text-white text-sm leading-tight">{missionUpdates[currentMissionIndex]}</div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="text-center">
                    <div className="text-yellow-400 italic">MISSION TIME</div>
                    <div className="text-white font-bold text-lg">
                      {String(Math.floor(missionTime / 60)).padStart(2, "0")}:
                      {String(missionTime % 60).padStart(2, "0")}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-purple-400 italic">THREAT LEVEL</div>
                    <div className="text-green-400 font-bold text-lg">LOW</div>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-cyan-400">STEALTH:</span>
                    <span className="text-green-400 font-bold">ENGAGED</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-400">COMMS:</span>
                    <span className="text-blue-400 font-bold">SECURE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Section - Flight Data & Controls */}
            <div className="col-span-6 space-y-4">
              <div className="text-center pb-2 border-b border-cyan-400/40">
                <h3 className="text-cyan-400 text-sm font-bold tracking-wider uppercase">Flight Systems</h3>
              </div>

              {/* Primary Flight Data */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center bg-black/40 rounded p-3 border border-blue-400/30">
                  <div className="text-blue-400 text-xs italic mb-1">ALTITUDE</div>
                  <div className="text-white text-2xl font-bold">{altitude.toFixed(0)}</div>
                  <div className="text-gray-400 text-xs">METERS</div>
                </div>

                <div className="text-center bg-black/40 rounded p-3 border border-green-400/30">
                  <div className="text-green-400 text-xs italic mb-1">VELOCITY</div>
                  <div className="text-white text-2xl font-bold">{speed.toFixed(1)}</div>
                  <div className="text-gray-400 text-xs">M/S</div>
                </div>

                <div className="text-center bg-black/40 rounded p-3 border border-orange-400/30">
                  <div className="text-orange-400 text-xs italic mb-1">HEADING</div>
                  <div className="text-white text-2xl font-bold">087°</div>
                  <div className="text-gray-400 text-xs">MAGNETIC</div>
                </div>

                <div className="text-center bg-black/40 rounded p-3 border border-purple-400/30">
                  <div className="text-purple-400 text-xs italic mb-1">STATUS</div>
                  <div className={`text-xl font-bold ${flightState.isLanded ? "text-yellow-400" : "text-green-400"}`}>
                    {flightState.isLanded ? "LANDED" : "AIRBORNE"}
                  </div>
                  <div className="text-gray-400 text-xs">FLIGHT</div>
                </div>
              </div>

              {/* Propulsion Systems */}
              <div className="grid grid-cols-2 gap-6">
                {/* Thrust Gauge */}
                <div className="text-center">
                  <div className="text-orange-400 text-sm italic mb-2">THRUST OUTPUT</div>
                  <div className="relative w-20 h-20 mx-auto">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="40" cy="40" r="35" stroke="#333" strokeWidth="4" fill="none" opacity="0.3" />
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="#ff6600"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${thrustPercent * 2.2} 220`}
                        className="transition-all duration-300"
                        style={{
                          filter: "drop-shadow(0 0 8px #ff6600)",
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-white text-lg font-bold">{thrustPercent.toFixed(0)}</div>
                        <div className="text-gray-400 text-xs">%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Anti-Gravity Gauge */}
                <div className="text-center">
                  <div className="text-purple-400 text-sm italic mb-2">ANTI-GRAVITY FIELD</div>
                  <div className="relative w-20 h-20 mx-auto">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="40" cy="40" r="35" stroke="#333" strokeWidth="4" fill="none" opacity="0.3" />
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="#aa00ff"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${antiGravPercent * 2.2} 220`}
                        className="transition-all duration-300"
                        style={{
                          filter: "drop-shadow(0 0 8px #aa00ff)",
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-white text-lg font-bold">{antiGravPercent.toFixed(0)}</div>
                        <div className="text-gray-400 text-xs">%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Tactical Radar */}
            <div className="col-span-3 space-y-4">
              <div className="text-center pb-2 border-b border-cyan-400/40">
                <h3 className="text-cyan-400 text-sm font-bold tracking-wider uppercase">Tactical Radar</h3>
              </div>

              {/* Radar Display */}
              <div className="relative w-32 h-32 mx-auto bg-black/60 border-2 border-green-400/40 rounded-full overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 128 128">
                  {/* Radar Grid */}
                  <circle cx="64" cy="64" r="60" stroke="#00ff00" strokeWidth="0.8" fill="none" opacity="0.4" />
                  <circle cx="64" cy="64" r="40" stroke="#00ff00" strokeWidth="0.6" fill="none" opacity="0.3" />
                  <circle cx="64" cy="64" r="20" stroke="#00ff00" strokeWidth="0.4" fill="none" opacity="0.2" />
                  <line x1="4" y1="64" x2="124" y2="64" stroke="#00ff00" strokeWidth="0.6" opacity="0.3" />
                  <line x1="64" y1="4" x2="64" y2="124" stroke="#00ff00" strokeWidth="0.6" opacity="0.3" />

                  {/* Sweep Line */}
                  <line
                    x1="64"
                    y1="64"
                    x2={64 + 60 * Math.cos(((radarSweep - 90) * Math.PI) / 180)}
                    y2={64 + 60 * Math.sin(((radarSweep - 90) * Math.PI) / 180)}
                    stroke="#00ff00"
                    strokeWidth="2"
                    opacity="0.9"
                    style={{ filter: "drop-shadow(0 0 4px #00ff00)" }}
                  />

                  {/* Sweep Trail */}
                  <defs>
                    <radialGradient id="sweepGradient" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#00ff00" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#00ff00" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Contact Blips */}
                  <circle cx="85" cy="45" r="2" fill="#ff0000" opacity="0.9">
                    <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="95" cy="75" r="1.5" fill="#ffff00" opacity="0.8">
                    <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="40" cy="85" r="1.2" fill="#ff6600" opacity="0.7">
                    <animate attributeName="opacity" values="0.7;0.1;0.7" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>

              {/* Radar Info */}
              <div className="space-y-2 text-xs">
                <div className="bg-black/40 rounded p-2 border border-green-400/30">
                  <div className="text-green-400 font-bold mb-1">CONTACTS: 3</div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-red-400">HOSTILE:</span>
                      <span className="text-white">0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-yellow-400">UNKNOWN:</span>
                      <span className="text-white">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-400">RANGE:</span>
                      <span className="text-white">50KM</span>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-cyan-400 text-xs italic">TARGETING MODE</div>
                  <div className={`font-bold ${targetingMode ? "text-green-400" : "text-gray-400"}`}>
                    {targetingMode ? "ACTIVE" : "PASSIVE"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Status Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 border-t border-cyan-400/40 px-8 py-3">
            <div className="flex justify-between items-center text-xs">
              <div className="text-cyan-400 font-bold tracking-wider">TR-3B "BLACK MANTA" | TAIL: 0-29 | USSF</div>
              <div className="text-green-400 font-bold">CERES RECONNAISSANCE MISSION</div>
              <div className="text-yellow-400 font-bold">CLASSIFICATION: TOP SECRET</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes borderPulse {
          0%,
          100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
