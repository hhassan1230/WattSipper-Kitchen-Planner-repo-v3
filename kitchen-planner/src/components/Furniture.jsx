import React from 'react'

const COUNTERTOP = '#2f3338'
const HANDLE = '#9aa0a6'

// Renders any non-range catalog item from primitives.
export default function Furniture({ item }) {
  const [w, h, d] = item.size
  switch (item.type) {
    case 'baseCabinet':
    case 'counterRun':
    case 'sink':
      return <CounterUnit w={w} h={h} d={d} color={item.color} sink={item.type === 'sink'} doors={item.type !== 'counterRun' ? 1 : 2} />
    case 'island':
      return <Island w={w} h={h} d={d} color={item.color} />
    case 'fridge':
      return <Fridge w={w} h={h} d={d} color={item.color} />
    case 'upperCabinet':
      return <UpperCabinet w={w} h={h} d={d} color={item.color} />
    case 'stool':
      return <Stool w={w} h={h} d={d} color={item.color} />
    default:
      return (
        <mesh position={[0, h / 2, 0]} castShadow>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color={item.color} />
        </mesh>
      )
  }
}

function Cabinet({ w, h, d, color }) {
  return (
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} roughness={0.7} metalness={0.05} />
    </mesh>
  )
}

function CounterTop({ w, h, d }) {
  return (
    <mesh position={[0, h + 0.02, 0]} castShadow receiveShadow>
      <boxGeometry args={[w + 0.02, 0.04, d + 0.02]} />
      <meshStandardMaterial color={COUNTERTOP} roughness={0.35} metalness={0.2} />
    </mesh>
  )
}

function DoorHandles({ w, h, d, count }) {
  const xs = count === 2 ? [-w * 0.2, w * 0.2] : [w * 0.3]
  return xs.map((x, i) => (
    <mesh key={i} position={[x, h * 0.55, d / 2 + 0.015]}>
      <boxGeometry args={[0.015, 0.12, 0.015]} />
      <meshStandardMaterial color={HANDLE} metalness={0.7} roughness={0.3} />
    </mesh>
  ))
}

function CounterUnit({ w, h, d, color, sink, doors }) {
  return (
    <group>
      <Cabinet w={w} h={h} d={d} color={color} />
      <CounterTop w={w} h={h} d={d} />
      <DoorHandles w={w} h={h} d={d} count={doors} />
      {sink && (
        <>
          <mesh position={[0, h + 0.03, 0]}>
            <boxGeometry args={[w * 0.55, 0.06, d * 0.55]} />
            <meshStandardMaterial color="#c7ccd1" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, h + 0.09, -d * 0.18]}>
            <cylinderGeometry args={[0.02, 0.02, 0.16, 12]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, h + 0.17, -d * 0.13]} rotation={[Math.PI / 3, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.12, 12]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.2} />
          </mesh>
        </>
      )}
    </group>
  )
}

function Island({ w, h, d, color }) {
  return (
    <group>
      <Cabinet w={w} h={h} d={d} color={color} />
      <mesh position={[0, h + 0.02, 0]} castShadow>
        <boxGeometry args={[w + 0.18, 0.05, d + 0.12]} />
        <meshStandardMaterial color={COUNTERTOP} roughness={0.3} metalness={0.25} />
      </mesh>
      <DoorHandles w={w} h={h} d={d} count={2} />
    </group>
  )
}

function Fridge({ w, h, d, color }) {
  return (
    <group>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.35} />
      </mesh>
      {/* split line */}
      <mesh position={[0, h * 0.62, d / 2 + 0.002]}>
        <boxGeometry args={[w * 0.98, 0.008, 0.004]} />
        <meshStandardMaterial color="#9aa0a6" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* handles */}
      {[h * 0.4, h * 0.8].map((y, i) => (
        <mesh key={i} position={[w * 0.4, y, d / 2 + 0.02]}>
          <boxGeometry args={[0.02, h * 0.18, 0.02]} />
          <meshStandardMaterial color={HANDLE} metalness={0.75} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function UpperCabinet({ w, h, d, color }) {
  // Mounted on the wall — placed at counter+gap height in Scene.
  return (
    <group>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <DoorHandles w={w} h={h} d={d} count={2} />
    </group>
  )
}

function Stool({ w, h, d, color }) {
  const legR = 0.018
  const seatY = h - 0.04
  return (
    <group>
      <mesh position={[0, seatY, 0]} castShadow>
        <cylinderGeometry args={[w * 0.5, w * 0.5, 0.06, 24]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => (
        <mesh key={i} position={[sx * w * 0.32, seatY / 2, sz * d * 0.32]} castShadow>
          <cylinderGeometry args={[legR, legR, seatY, 10]} />
          <meshStandardMaterial color="#3a3d42" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}
