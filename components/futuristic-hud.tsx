"use client"

import { useState, useEffect, useRef } from "react"

interface FuturisticHUDProps {
  flightState: {
    position: { x: number; y: number; z: number }
    velocity: { x: number; y: number; z: number; length?: number }
    thrust: number
    antiGravity: number
    isLanded: boolean
  }
}

export default function FuturisticHUD({ flightState }: FuturisticHUDProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Mission Protocols - Lower Left */}
      <MissionProtocols />

      {/* Main HUD Trapezoid - Bottom Center */}
      <MainHUDPanel flightState={flightState} />

      {/* Radar Display - Lower Right */}
      <RadarDisplay />

      {/* Oracle AI Status - Upper Right */}
      <OracleAIStatus />
    </div>
  )
}

function MissionProtocols() {
  const [currentProtocol, setCurrentProtocol] = useState(0)

  const protocols = [
    "PROTOCOL ALPHA-7: SENSOR CALIBRATION",
    "SCANNING CERES ANOMALOUS SIGNATURES",
    "MAINTAIN STEALTH CONFIGURATION",
    "MONITOR GRAVITATIONAL DISTORTIONS",
    "ANALYZE BRIGHT SPOT EMISSIONS",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProtocol((prev) => (prev + 1) % protocols.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute bottom-4 left-4 w-80">
      <div className="bg-black/80 border border-cyan-400/50 p-4 font-mono text-xs">
        <div className="text-cyan-400 font-bold mb-2 italic">MISSION PROTOCOLS</div>
        <div className="space-y-1">
          <div className="text-green-400">► {protocols[currentProtocol]}</div>
          <div className="text-yellow-400">• ALTITUDE: OPTIMAL</div>
          <div className="text-orange-400">• SENSORS: ACTIVE</div>
          <div className="text-blue-400">• STEALTH: ENGAGED</div>
        </div>
        <div className="mt-2 text-gray-400 text-[10px]">
          SEQUENCE: {currentProtocol + 1}/{protocols.length}
        </div>
      </div>
    </div>
  )
}

function MainHUDPanel({ flightState }: { flightState: any }) {
  const speed =
    flightState.velocity.length ||
    Math.sqrt(flightState.velocity.x ** 2 + flightState.velocity.y ** 2 + flightState.velocity.z ** 2)

  const altitude = Math.max(0, flightState.position.y + 45)
  const thrustPercent = Math.abs(flightState.thrust) * 100
  const antiGravPercent = flightState.antiGravity * 100

  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
      {/* Trapezoid HUD Panel */}
      <div
        className="relative bg-black/90 border-2 border-cyan-400/60 p-6 font-mono text-sm"
        style={{
          clipPath: "polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)",
          width: "500px",
          height: "120px",
        }}
      >
        <div className="grid grid-cols-4 gap-4 h-full items-center">
          {/* Altitude */}
          <div className="text-center">
            <div className="text-green-400 text-xs italic">ALTITUDE</div>
            <div className="text-white text-lg font-bold">{altitude.toFixed(0)}</div>
            <div className="text-gray-400 text-xs">METERS</div>
          </div>

          {/* Speed */}
          <div className="text-center">
            <div className="text-blue-400 text-xs italic">VELOCITY</div>
            <div className="text-white text-lg font-bold">{speed.toFixed(1)}</div>
            <div className="text-gray-400 text-xs">M/S</div>
          </div>

          {/* Thrust Gauge */}
          <div className="text-center">
            <div className="text-orange-400 text-xs italic">THRUST</div>
            <div className="relative w-16 h-16 mx-auto">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#333" strokeWidth="4" fill="none" />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="#ff6600"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${thrustPercent * 1.76} 176`}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-xs font-bold">{thrustPercent.toFixed(0)}%</span>
              </div>
            </div>
          </div>

          {/* Anti-Gravity */}
          <div className="text-center">
            <div className="text-purple-400 text-xs italic">ANTI-GRAV</div>
            <div className="text-white text-lg font-bold">{antiGravPercent.toFixed(0)}%</div>
            <div className="text-gray-400 text-xs">FIELD</div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="absolute bottom-2 left-6 right-6">
          <div className="flex justify-between text-xs">
            <span className={flightState.isLanded ? "text-yellow-400" : "text-green-400"}>
              {flightState.isLanded ? "LANDED" : "AIRBORNE"}
            </span>
            <span className="text-cyan-400">CERES ORBIT</span>
            <span className="text-green-400">SYSTEMS NOMINAL</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function RadarDisplay() {
  const [sweepAngle, setSweepAngle] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSweepAngle((prev) => (prev + 5) % 360)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute bottom-4 right-4 w-48 h-48">
      <div className="bg-black/75 border border-green-400/50 p-2 w-full h-full">
        <div className="text-green-400 text-xs font-mono mb-1 italic">PASSIVE RADAR</div>
        <div className="relative w-full h-32 bg-black/50 border border-green-400/30">
          <svg className="w-full h-full" viewBox="0 0 128 128">
            {/* Radar grid */}
            <circle cx="64" cy="64" r="60" stroke="#00ff00" strokeWidth="0.5" fill="none" opacity="0.3" />
            <circle cx="64" cy="64" r="40" stroke="#00ff00" strokeWidth="0.5" fill="none" opacity="0.3" />
            <circle cx="64" cy="64" r="20" stroke="#00ff00" strokeWidth="0.5" fill="none" opacity="0.3" />
            <line x1="4" y1="64" x2="124" y2="64" stroke="#00ff00" strokeWidth="0.5" opacity="0.3" />
            <line x1="64" y1="4" x2="64" y2="124" stroke="#00ff00" strokeWidth="0.5" opacity="0.3" />

            {/* Sweep line */}
            <line
              x1="64"
              y1="64"
              x2={64 + 60 * Math.cos(((sweepAngle - 90) * Math.PI) / 180)}
              y2={64 + 60 * Math.sin(((sweepAngle - 90) * Math.PI) / 180)}
              stroke="#00ff00"
              strokeWidth="2"
              opacity="0.8"
            />

            {/* Anomaly blips */}
            <circle cx="80" cy="45" r="2" fill="#ff0000" opacity="0.8" />
            <circle cx="95" cy="70" r="1.5" fill="#ffff00" opacity="0.6" />
            <circle cx="45" cy="85" r="1" fill="#ff6600" opacity="0.7" />
          </svg>
        </div>
        <div className="text-green-400 text-[10px] mt-1">CONTACTS: 3 | RANGE: 50KM</div>
      </div>
    </div>
  )
}

function OracleAIStatus() {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const cursorRef = useRef<HTMLSpanElement>(null)

  const messages = [
    "ORACLE AI ONLINE...",
    "ANALYZING CERES SURFACE ANOMALIES",
    "BRIGHT SPOT COMPOSITION: UNKNOWN",
    "GRAVITATIONAL READINGS: NOMINAL",
    "STEALTH SYSTEMS: OPERATIONAL",
    "SENSOR ARRAY: CALIBRATING...",
    "MISSION STATUS: IN PROGRESS",
  ]

  useEffect(() => {
    const currentMessage = messages[currentIndex % messages.length]
    let charIndex = 0

    const typeInterval = setInterval(() => {
      if (charIndex < currentMessage.length) {
        setDisplayText(currentMessage.substring(0, charIndex + 1))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setTimeout(() => {
          setCurrentIndex((prev) => prev + 1)
          setDisplayText("")
        }, 2000)
      }
    }, 50)

    return () => clearInterval(typeInterval)
  }, [currentIndex])

  return (
    <div className="absolute top-4 right-4 w-80 h-32">
      <div className="bg-black/90 border border-amber-400/60 p-3 h-full font-mono text-xs relative overflow-hidden">
        <div className="text-amber-400 font-bold mb-2 italic">ORACLE AI STATUS</div>

        {/* CRT scan lines effect */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="absolute w-full h-px bg-green-400/10" style={{ top: `${i * 5}%` }} />
          ))}
        </div>

        <div className="text-green-400 h-16 overflow-hidden">
          <div className="whitespace-pre-wrap">
            {displayText}
            <span ref={cursorRef} className="animate-pulse text-white">
              █
            </span>
          </div>
        </div>

        <div className="absolute bottom-2 left-3 text-amber-400/60 text-[10px]">
          NEURAL LINK: ACTIVE | QUANTUM CORE: STABLE
        </div>
      </div>
    </div>
  )
}
