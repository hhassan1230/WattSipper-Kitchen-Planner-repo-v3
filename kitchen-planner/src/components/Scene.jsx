import React, { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  Grid,
  ContactShadows,
  Environment,
  Lightformer,
  Html
} from '@react-three/drei'
import * as THREE from 'three'
import { useStore, ROOM, footprint } from '../store.js'
import { FLOORS, WALLS, COUNTER_HEIGHT } from '../data.js'
import Range from './Range.jsx'
import RangeModel from './RangeModel.jsx'
import Furniture from './Furniture.jsx'

export default function Scene() {
  const view = useStore((s) => s.view)
  const [dragging, setDragging] = useState(null)

  // Always release a drag when the pointer goes up anywhere.
  useEffect(() => {
    const up = () => setDragging(null)
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [])

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [5.5, 5, 6.5], fov: 38 }}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <color attach="background" args={['#dfe6ec']} />
      <fog attach="fog" args={['#dfe6ec', 16, 30]} />

      <hemisphereLight intensity={0.55} groundColor="#b9b0a3" />
      <directionalLight
        castShadow
        position={[6, 9, 4]}
        intensity={1.5}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
      >
        <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.1, 30]} />
      </directionalLight>
      <directionalLight position={[-6, 5, -4]} intensity={0.35} />

      {/* Self-contained studio environment for metal reflections (no network). */}
      <Environment resolution={256}>
        <Lightformer intensity={1.6} position={[0, 5, -2]} scale={[8, 4, 1]} color="#ffffff" />
        <Lightformer intensity={0.8} position={[-4, 3, 3]} scale={[3, 3, 1]} color="#eaf2ff" />
        <Lightformer intensity={0.8} position={[4, 2, 2]} scale={[3, 3, 1]} color="#fff3e6" />
      </Environment>

      <Suspense fallback={<Html center><div className="loading-3d">Loading models…</div></Html>}>
        <RoomAndItems dragging={dragging} setDragging={setDragging} />
      </Suspense>

      <CameraRig view={view} />
      <OrbitControls
        makeDefault
        enabled={!dragging}
        enableRotate={view === '3d'}
        minDistance={3}
        maxDistance={16}
        maxPolarAngle={Math.PI / 2.15}
        target={[0, 0.7, 0]}
      />
    </Canvas>
  )
}

function CameraRig({ view }) {
  const { camera } = useThree()
  useEffect(() => {
    if (view === 'top') {
      camera.position.set(0.001, 11, 0.001)
    } else {
      camera.position.set(5.5, 5, 6.5)
    }
    camera.lookAt(0, 0.6, 0)
  }, [view, camera])
  return null
}

function RoomAndItems({ dragging, setDragging }) {
  const items = useStore((s) => s.items)
  const floorId = useStore((s) => s.floor)
  const wallId = useStore((s) => s.wall)
  const select = useStore((s) => s.select)
  const moveItem = useStore((s) => s.moveItem)

  const floor = FLOORS.find((f) => f.id === floorId) || FLOORS[0]
  const wall = WALLS.find((w) => w.id === wallId) || WALLS[0]
  const hw = ROOM.width / 2
  const hd = ROOM.depth / 2

  const onGroundMove = (e) => {
    if (!dragging) return
    e.stopPropagation()
    const fp = footprint(dragging.item)
    const mx = hw - fp[0] / 2 - 0.05
    const mz = hd - fp[2] / 2 - 0.05
    const x = THREE.MathUtils.clamp(e.point.x, -mx, mx)
    const z = THREE.MathUtils.clamp(e.point.z, -mz, mz)
    moveItem(dragging.id, x, z)
  }

  return (
    <group>
      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        onPointerMove={onGroundMove}
        onPointerUp={() => setDragging(null)}
        onPointerDown={(e) => {
          // click empty floor to deselect
          if (e.button === 0 && !dragging) select(null)
        }}
      >
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
        <meshStandardMaterial color={floor.color} roughness={0.85} />
      </mesh>

      {/* Soft grid overlay for the build-mode look */}
      <Grid
        position={[0, 0.002, 0]}
        args={[ROOM.width, ROOM.depth]}
        cellSize={0.3}
        cellThickness={0.6}
        cellColor="#9fb1bd"
        sectionSize={0.9}
        sectionThickness={1.1}
        sectionColor="#0e7c66"
        fadeDistance={22}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid={false}
      />

      {/* Back + left walls */}
      <mesh position={[0, ROOM.height / 2, -hd]} receiveShadow>
        <boxGeometry args={[ROOM.width, ROOM.height, 0.1]} />
        <meshStandardMaterial color={wall.color} roughness={0.95} />
      </mesh>
      <mesh position={[-hw, ROOM.height / 2, 0]} receiveShadow>
        <boxGeometry args={[0.1, ROOM.height, ROOM.depth]} />
        <meshStandardMaterial color={wall.color} roughness={0.95} />
      </mesh>
      {/* baseboards */}
      <mesh position={[0, 0.05, -hd + 0.06]}>
        <boxGeometry args={[ROOM.width, 0.1, 0.02]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={14} blur={2.2} far={4} />

      {items.map((item) => (
        <InteractiveItem
          key={item.id}
          item={item}
          dragging={dragging}
          setDragging={setDragging}
        />
      ))}
    </group>
  )
}

function InteractiveItem({ item, dragging, setDragging }) {
  const select = useStore((s) => s.select)
  const selectedId = useStore((s) => s.selectedId)
  const selected = selectedId === item.id
  const [hovered, setHovered] = useState(false)
  const groupRef = useRef()

  const yOffset = item.type === 'upperCabinet' ? COUNTER_HEIGHT + 0.55 : 0

  const startDrag = (e) => {
    e.stopPropagation()
    if (e.button !== 0) return
    select(item.id)
    setDragging({ id: item.id, item })
  }

  return (
    <group
      ref={groupRef}
      position={[item.x, yOffset, item.z]}
      rotation={[0, item.rot, 0]}
      onPointerDown={startDrag}
      onPointerUp={() => setDragging(null)}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        document.body.style.cursor = 'grab'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
    >
      {item.type === 'range' ? (
        item.style === 'realistic' ? (
          <Suspense fallback={<FallbackBox item={item} />}>
            <RangeModel modelId={item.model} widthIn={item.rangeSizeIn} selected={selected || hovered} />
          </Suspense>
        ) : (
          <Range widthIn={item.rangeSizeIn} finish={item.finish} selected={selected || hovered} />
        )
      ) : (
        <>
          <Furniture item={item} />
          {(selected || hovered) && <SelRing item={item} />}
        </>
      )}
    </group>
  )
}

function FallbackBox({ item }) {
  return (
    <mesh position={[0, item.size[1] / 2, 0]}>
      <boxGeometry args={item.size} />
      <meshStandardMaterial color="#c2c8cd" wireframe />
    </mesh>
  )
}

function SelRing({ item }) {
  const r = Math.max(item.size[0], item.size[2]) * 0.7
  return (
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[r, r + 0.04, 48]} />
      <meshBasicMaterial color="#0e7c66" transparent opacity={0.9} side={THREE.DoubleSide} />
    </mesh>
  )
}
