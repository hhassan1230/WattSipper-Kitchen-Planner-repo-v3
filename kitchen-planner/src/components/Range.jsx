import React, { useMemo } from 'react'
import { RANGE_FINISHES, IN, COUNTER_HEIGHT, COUNTER_DEPTH } from '../data.js'

// A stylized WattSipper 120V induction range built from primitives.
// Parameterized by widthIn (20/24/30) and finish id.
export default function Range({ widthIn = 30, finish = 'stainless', selected = false }) {
  const f = RANGE_FINISHES.find((x) => x.id === finish) || RANGE_FINISHES[0]
  const W = widthIn * IN
  const H = COUNTER_HEIGHT
  const D = COUNTER_DEPTH
  const cooktopY = H - 0.02

  // Induction zones: 2 burners for 20", 3 for 24", 4 for 30".
  const burners = useMemo(() => {
    const count = widthIn >= 30 ? 4 : widthIn >= 24 ? 3 : 2
    const pts = []
    const cols = count === 4 ? 2 : count
    const rows = count === 4 ? 2 : 1
    const padX = W * 0.22
    const usableX = W - padX * 2
    const padZ = D * 0.24
    const usableZ = D * 0.42
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = cols === 1 ? 0 : -usableX / 2 + (usableX * c) / (cols - 1)
        const z = rows === 1 ? -0.02 : -usableZ / 2 + (usableZ * r) / (rows - 1)
        if (pts.length < count) pts.push([x, z, 0.085 + (r + c) * 0.01])
      }
    }
    return pts
  }, [widthIn, W, D])

  const knobCount = burners.length
  const knobs = useMemo(() => {
    const arr = []
    const span = W * 0.5
    for (let i = 0; i < knobCount; i++) {
      const x = knobCount === 1 ? 0 : -span / 2 + (span * i) / (knobCount - 1)
      arr.push(x)
    }
    return arr
  }, [knobCount, W])

  return (
    <group>
      {/* Main body */}
      <mesh castShadow receiveShadow position={[0, H / 2, 0]}>
        <boxGeometry args={[W, H, D]} />
        <meshStandardMaterial color={f.body} metalness={0.55} roughness={0.4} />
      </mesh>

      {/* Glass cooktop */}
      <mesh position={[0, cooktopY + 0.012, 0]} castShadow>
        <boxGeometry args={[W * 0.98, 0.025, D * 0.96]} />
        <meshStandardMaterial color="#15171a" metalness={0.3} roughness={0.15} />
      </mesh>

      {/* Induction burner rings */}
      {burners.map(([x, z, r], i) => (
        <mesh key={i} position={[x, cooktopY + 0.028, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r * 0.55, r, 48]} />
          <meshStandardMaterial color={f.accent} emissive="#0e7c66" emissiveIntensity={0.15} side={2} />
        </mesh>
      ))}

      {/* Control strip on the front-top face */}
      <mesh position={[0, H - 0.07, D / 2 + 0.001]}>
        <planeGeometry args={[W * 0.96, 0.1]} />
        <meshStandardMaterial color={f.trim} metalness={0.4} roughness={0.5} />
      </mesh>

      {/* Digital display */}
      <mesh position={[0, H - 0.07, D / 2 + 0.004]}>
        <planeGeometry args={[W * 0.2, 0.045]} />
        <meshStandardMaterial color="#0c0e10" emissive="#1bd4a8" emissiveIntensity={0.5} />
      </mesh>

      {/* Knobs */}
      {knobs.map((x, i) => (
        <mesh key={i} position={[x, H - 0.07, D / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.03, 20]} />
          <meshStandardMaterial color={f.accent} metalness={0.6} roughness={0.35} />
        </mesh>
      ))}

      {/* Oven door */}
      <mesh position={[0, H * 0.42, D / 2 + 0.005]}>
        <boxGeometry args={[W * 0.92, H * 0.6, 0.02]} />
        <meshStandardMaterial color={f.body} metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Oven window */}
      <mesh position={[0, H * 0.44, D / 2 + 0.018]}>
        <planeGeometry args={[W * 0.66, H * 0.34]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.2} roughness={0.1} />
      </mesh>

      {/* Handle */}
      <mesh position={[0, H * 0.73, D / 2 + 0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.013, 0.013, W * 0.8, 16]} />
        <meshStandardMaterial color={f.accent} metalness={0.8} roughness={0.25} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * W * 0.4, H * 0.69, D / 2 + 0.03]}>
          <cylinderGeometry args={[0.008, 0.008, 0.05, 12]} />
          <meshStandardMaterial color={f.accent} metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Feet */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => (
        <mesh key={i} position={[sx * W * 0.44, 0.02, sz * D * 0.42]}>
          <cylinderGeometry args={[0.02, 0.02, 0.04, 12]} />
          <meshStandardMaterial color="#1a1c1f" metalness={0.4} roughness={0.6} />
        </mesh>
      ))}

      {/* Subtle 120V badge */}
      <mesh position={[W * 0.3, H * 0.1, D / 2 + 0.012]}>
        <planeGeometry args={[W * 0.18, 0.04]} />
        <meshStandardMaterial color="#0e7c66" emissive="#0e7c66" emissiveIntensity={0.25} />
      </mesh>

      {selected && <SelectionRing w={W} d={D} />}
    </group>
  )
}

function SelectionRing({ w, d }) {
  const r = Math.max(w, d) * 0.75
  return (
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[r, r + 0.04, 48]} />
      <meshBasicMaterial color="#0e7c66" transparent opacity={0.9} side={2} />
    </mesh>
  )
}
