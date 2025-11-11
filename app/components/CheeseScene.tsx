'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function CheeseParticle({ position, speed }: { position: [number, number, number]; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  const initialY = position[1]
  const velocity = useRef(Math.random() * 0.02 + 0.01)
  const rotation = useRef(Math.random() * Math.PI * 2)
  const rotationSpeed = useRef((Math.random() - 0.5) * 0.1)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.y -= velocity.current * speed
      meshRef.current.rotation.x += rotationSpeed.current
      meshRef.current.rotation.y += rotationSpeed.current * 0.5

      if (meshRef.current.position.y < -5) {
        meshRef.current.position.y = initialY
      }
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.05, 0.08, 0.02]} />
      <meshStandardMaterial color="#fff8dc" roughness={0.5} metalness={0.2} />
    </mesh>
  )
}

function Grater() {
  const graterRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (graterRef.current) {
      graterRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.2
      graterRef.current.position.y = Math.sin(clock.getElapsedTime() * 2) * 0.1
    }
  })

  return (
    <group ref={graterRef} position={[0, 1.5, 0]}>
      {/* Grater body */}
      <mesh>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 32]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Grater holes */}
      {Array.from({ length: 40 }).map((_, i) => {
        const angle = (i / 40) * Math.PI * 2
        const row = Math.floor(i / 8)
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.41,
              row * 0.15 - 0.5,
              Math.sin(angle) * 0.41,
            ]}
            rotation={[0, angle, 0]}
          >
            <cylinderGeometry args={[0.03, 0.03, 0.1, 6]} />
            <meshStandardMaterial color="#404040" />
          </mesh>
        )
      })}

      {/* Handle */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  )
}

function CheeseBlock() {
  const blockRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (blockRef.current) {
      blockRef.current.rotation.y = clock.getElapsedTime() * 0.3
      blockRef.current.position.y = 0.5 + Math.sin(clock.getElapsedTime() * 1.5) * 0.05
    }
  })

  return (
    <mesh ref={blockRef} position={[0, 0.5, 0]}>
      <boxGeometry args={[0.8, 0.6, 0.8]} />
      <meshStandardMaterial color="#ffd700" roughness={0.6} metalness={0.1} />
    </mesh>
  )
}

function Scene({ intensity, speed }: { intensity: number; speed: number }) {
  const particleCount = Math.floor(100 * intensity)

  const particles = useMemo(() => {
    return Array.from({ length: particleCount }).map((_, i) => {
      const angle = (i / particleCount) * Math.PI * 2
      const radius = Math.random() * 0.5 + 0.2
      return {
        id: i,
        position: [
          Math.cos(angle) * radius,
          Math.random() * 5 + 1,
          Math.sin(angle) * radius,
        ] as [number, number, number],
      }
    })
  }, [particleCount])

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 5]} />
      <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#ff9900" />
      <spotLight position={[0, 10, 0]} intensity={0.8} angle={0.6} penumbra={1} />

      <CheeseBlock />
      <Grater />

      {particles.map((particle) => (
        <CheeseParticle
          key={particle.id}
          position={particle.position}
          speed={speed}
        />
      ))}

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2c1810" roughness={0.8} />
      </mesh>
    </>
  )
}

export default function CheeseScene({ intensity, speed }: { intensity: number; speed: number }) {
  return (
    <Canvas shadows>
      <Scene intensity={intensity} speed={speed} />
    </Canvas>
  )
}
