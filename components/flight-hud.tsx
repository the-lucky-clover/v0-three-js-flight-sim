"use client"

import { useEffect, useState } from "react"
import { Html } from "@react-three/drei"

interface FlightHUDProps {
  flightState: {
    position: { x: number; y: number; z: number }
    velocity: { x: number; y: number; z: number; length?: number }
    thrust: number
    antiGravity: number
    isLanded: boolean
  }
}

export default function FlightHUD({ flightState }: FlightHUDProps) {
  const [hudData, setHudData] = useState({
    altitude: 0,
    speed: 0,
    thrust: 0,
    antiGrav: 0,
    status: "LANDED",
  })

  useEffect(() => {
    const updateHUD = () => {
      // Calculate speed from velocity components if length method not available
      const speed =
        flightState.velocity.length ||
        Math.sqrt(flightState.velocity.x ** 2 + flightState.velocity.y ** 2 + flightState.velocity.z ** 2)

      setHudData({
        altitude: Math.max(0, flightState.position.y + 45),
        speed: speed,
        thrust: Math.abs(flightState.thrust) * 100,
        antiGrav: flightState.antiGravity * 100,
        status: flightState.isLanded ? "LANDED" : "AIRBORNE",
      })
    }

    updateHUD()
  }, [flightState])

  return (
    <Html
      position={[-40, 30, 0]}
      transform
      occlude
      style={{
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <div className="text-white font-mono text-sm">
        <div className="bg-black/70 p-4 rounded border border-cyan-500/30 min-w-[200px]">
          <div className="text-cyan-400 font-bold mb-2">FLIGHT DATA</div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-300">ALT:</span>
              <span className="text-green-400">{hudData.altitude.toFixed(1)}m</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-300">SPD:</span>
              <span className="text-green-400">{hudData.speed.toFixed(1)} m/s</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-300">THR:</span>
              <span className="text-orange-400">{hudData.thrust.toFixed(0)}%</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-300">A-G:</span>
              <span className="text-blue-400">{hudData.antiGrav.toFixed(0)}%</span>
            </div>

            <div className="flex justify-between mt-2 pt-2 border-t border-gray-600">
              <span className="text-gray-300">STS:</span>
              <span className={hudData.status === "LANDED" ? "text-yellow-400" : "text-green-400"}>
                {hudData.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Html>
  )
}
