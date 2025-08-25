"use client"

import { useRef, useCallback } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

interface FlightState {
  position: THREE.Vector3
  velocity: THREE.Vector3
  acceleration: THREE.Vector3
  rotation: THREE.Euler
  angularVelocity: THREE.Vector3
  angularAcceleration: THREE.Vector3
  thrust: number
  antiGravity: number
  isLanded: boolean
}

interface FlightControls {
  thrust: number
  pitch: number
  yaw: number
  roll: number
  antiGravity: number
}

export function useFlightPhysics() {
  const flightStateRef = useRef<FlightState>({
    position: new THREE.Vector3(0, 15, 0),
    velocity: new THREE.Vector3(0, 0, 0),
    acceleration: new THREE.Vector3(0, 0, 0),
    rotation: new THREE.Euler(0, 0, 0),
    angularVelocity: new THREE.Vector3(0, 0, 0),
    angularAcceleration: new THREE.Vector3(0, 0, 0),
    thrust: 0,
    antiGravity: 0,
    isLanded: false,
  })

  const controlsRef = useRef<FlightControls>({
    thrust: 0,
    pitch: 0,
    yaw: 0,
    roll: 0,
    antiGravity: 0,
  })

  // Physics constants
  const GRAVITY = -9.81 * 2 // Enhanced gravity for dramatic effect
  const MAX_THRUST = 50
  const MAX_VELOCITY = 100
  const MAX_ANGULAR_VELOCITY = 2
  const DRAG_COEFFICIENT = 0.98
  const ANGULAR_DRAG = 0.95
  const GROUND_LEVEL = -45
  const COLLISION_BOUNDARY = 200

  // Smooth interpolation function
  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor
  }

  // Vector3 lerp helper
  const lerpVector3 = (start: THREE.Vector3, end: THREE.Vector3, factor: number) => {
    return start.clone().lerp(end, factor)
  }

  // Update physics simulation
  useFrame((state, delta) => {
    const flightState = flightStateRef.current
    const controls = controlsRef.current

    // Clamp delta to prevent physics instability
    const clampedDelta = Math.min(delta, 1 / 30)

    // === THRUST SYSTEM ===
    const thrustForce = new THREE.Vector3(0, 0, controls.thrust * MAX_THRUST)

    // Apply thrust in local space (forward direction)
    const thrustWorldSpace = thrustForce.clone()
    thrustWorldSpace.applyEuler(flightState.rotation)

    // === GRAVITY AND ANTI-GRAVITY ===
    const gravityForce = new THREE.Vector3(0, GRAVITY * (1 - controls.antiGravity), 0)

    // === ACCELERATION CALCULATION ===
    flightState.acceleration.copy(thrustWorldSpace).add(gravityForce)

    // === VELOCITY UPDATE ===
    const velocityDelta = flightState.acceleration.clone().multiplyScalar(clampedDelta)
    flightState.velocity.add(velocityDelta)

    // Apply drag
    flightState.velocity.multiplyScalar(DRAG_COEFFICIENT)

    // Velocity limiting
    if (flightState.velocity.length() > MAX_VELOCITY) {
      flightState.velocity.normalize().multiplyScalar(MAX_VELOCITY)
    }

    // === POSITION UPDATE ===
    const positionDelta = flightState.velocity.clone().multiplyScalar(clampedDelta)
    flightState.position.add(positionDelta)

    // === ANGULAR PHYSICS ===
    // Angular acceleration from controls
    flightState.angularAcceleration.set(
      controls.pitch * 3, // Pitch
      controls.yaw * 2, // Yaw
      controls.roll * 4, // Roll
    )

    // Angular velocity update
    const angularVelocityDelta = flightState.angularAcceleration.clone().multiplyScalar(clampedDelta)
    flightState.angularVelocity.add(angularVelocityDelta)

    // Angular drag
    flightState.angularVelocity.multiplyScalar(ANGULAR_DRAG)

    // Angular velocity limiting
    flightState.angularVelocity.clampLength(0, MAX_ANGULAR_VELOCITY)

    // Rotation update
    const rotationDelta = flightState.angularVelocity.clone().multiplyScalar(clampedDelta)
    flightState.rotation.x += rotationDelta.x
    flightState.rotation.y += rotationDelta.y
    flightState.rotation.z += rotationDelta.z

    // === COLLISION DETECTION ===
    // Ground collision
    if (flightState.position.y <= GROUND_LEVEL + 5) {
      flightState.position.y = GROUND_LEVEL + 5
      flightState.velocity.y = Math.max(0, flightState.velocity.y) // Prevent sinking
      flightState.isLanded = flightState.velocity.length() < 2
    } else {
      flightState.isLanded = false
    }

    // Boundary collision
    const boundaryDistance = Math.sqrt(flightState.position.x ** 2 + flightState.position.z ** 2)

    if (boundaryDistance > COLLISION_BOUNDARY) {
      const direction = new THREE.Vector3(flightState.position.x, 0, flightState.position.z)
      direction.normalize().multiplyScalar(COLLISION_BOUNDARY)
      flightState.position.x = direction.x
      flightState.position.z = direction.z

      // Bounce back velocity
      const bounceDirection = direction.clone().normalize().multiplyScalar(-1)
      flightState.velocity.add(bounceDirection.multiplyScalar(10))
    }

    // Height ceiling
    if (flightState.position.y > 300) {
      flightState.position.y = 300
      flightState.velocity.y = Math.min(0, flightState.velocity.y)
    }
  })

  // Control setters
  const setThrust = useCallback((value: number) => {
    controlsRef.current.thrust = THREE.MathUtils.clamp(value, -1, 1)
  }, [])

  const setPitch = useCallback((value: number) => {
    controlsRef.current.pitch = THREE.MathUtils.clamp(value, -1, 1)
  }, [])

  const setYaw = useCallback((value: number) => {
    controlsRef.current.yaw = THREE.MathUtils.clamp(value, -1, 1)
  }, [])

  const setRoll = useCallback((value: number) => {
    controlsRef.current.roll = THREE.MathUtils.clamp(value, -1, 1)
  }, [])

  const setAntiGravity = useCallback((value: number) => {
    controlsRef.current.antiGravity = THREE.MathUtils.clamp(value, 0, 1)
  }, [])

  // Get current state
  const getFlightState = useCallback(() => flightStateRef.current, [])

  return {
    getFlightState,
    setThrust,
    setPitch,
    setYaw,
    setRoll,
    setAntiGravity,
  }
}
