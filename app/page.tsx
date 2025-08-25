"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Stats } from "@react-three/drei"
import { Suspense, useState } from "react"
import Scene from "@/components/scene"
import LoadingScreen from "@/components/loading-screen"
import PerformanceMonitor from "@/components/performance-monitor"
import EliteHUD from "@/components/elite-hud"

export default function FlightSimulator() {
  const [flightState, setFlightState] = useState({
    position: { x: 0, y: 15, z: 0 },
    velocity: { x: 0, y: 0, z: 0 },
    thrust: 0,
    antiGravity: 0,
    isLanded: false,
  })

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      {/* Performance Monitor */}
      <PerformanceMonitor />

      {/* Main 3D Canvas */}
      <Canvas
        camera={{
          position: [0, 50, 100],
          fov: 75,
          near: 0.1,
          far: 15000,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        shadows
      >
        {/* Performance Stats */}
        <Stats />

        {/* Camera Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={10}
          maxDistance={2000}
          maxPolarAngle={Math.PI}
        />

        {/* Scene Content */}
        <Suspense fallback={<LoadingScreen />}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Elite F-35 Style HUD */}
      <EliteHUD flightState={flightState} />

      {/* Mission Title */}
      <div className="absolute top-4 left-4 text-white font-mono text-sm z-10">
        <div className="bg-black/70 p-3 rounded border border-cyan-500/30">
          <h1 className="text-cyan-400 font-bold mb-1 italic">TR-3B BLACK MANTA</h1>
          <p className="text-xs text-gray-300">CERES RECONNAISSANCE MISSION</p>
          <p className="text-xs text-amber-400 mt-1">ANOMALY INVESTIGATION PROTOCOL</p>
        </div>
      </div>
    </div>
  )
}
