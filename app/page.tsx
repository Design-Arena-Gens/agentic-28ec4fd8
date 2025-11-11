'use client'

import { Suspense, useState } from 'react'
import dynamic from 'next/dynamic'

const CheeseScene = dynamic(() => import('./components/CheeseScene'), {
  ssr: false,
})

export default function Home() {
  const [intensity, setIntensity] = useState(1)
  const [speed, setSpeed] = useState(1)

  return (
    <div className="container">
      <div className="overlay">
        <h1 className="title">🧀 Fromage Râpé AR</h1>
        <p className="subtitle">Expérience immersive en réalité augmentée</p>
      </div>

      <Suspense fallback={null}>
        <CheeseScene intensity={intensity} speed={speed} />
      </Suspense>

      <div className="controls">
        <button
          className="button"
          onClick={() => setIntensity(Math.max(0.5, intensity - 0.5))}
        >
          - Intensité
        </button>
        <button
          className="button"
          onClick={() => setIntensity(Math.min(3, intensity + 0.5))}
        >
          + Intensité
        </button>
        <button
          className="button"
          onClick={() => setSpeed(Math.max(0.5, speed - 0.5))}
        >
          - Vitesse
        </button>
        <button
          className="button"
          onClick={() => setSpeed(Math.min(3, speed + 0.5))}
        >
          + Vitesse
        </button>
      </div>

      <div className="info">
        <h3>Contrôles</h3>
        <p>
          Utilisez votre souris pour faire pivoter la scène. Les boutons
          permettent de contrôler l'intensité et la vitesse du râpage.
        </p>
      </div>
    </div>
  )
}
