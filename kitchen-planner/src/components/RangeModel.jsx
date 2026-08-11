import React, { useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF, Clone } from '@react-three/drei'
import { RANGE_MODELS, IN } from '../data.js'

// Loads a real WattSipper GLB, auto-centers it on the floor and scales it
// so its width matches the selected size (20/24/30").
export default function RangeModel({ modelId = 'tem605', widthIn = 30, selected = false }) {
  const model = RANGE_MODELS.find((m) => m.id === modelId) || RANGE_MODELS[0]
  const { scene } = useGLTF(model.url)

  // Enable shadows on every mesh. NOTE: in these GLBs the mesh named "Plane*"
  // is the actual stove BODY (not a backdrop), so we must keep all meshes.
  const prepared = useMemo(() => {
    scene.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })
    return scene
  }, [scene])

  const { scale, offset } = useMemo(() => {
    prepared.updateWorldMatrix(true, true)
    const box = new THREE.Box3().setFromObject(prepared)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)
    const target = widthIn * IN
    const s = size.x > 0 ? target / size.x : 1
    return {
      scale: s,
      // center on x/z, rest base on floor (y=0)
      offset: [-center.x * s, -box.min.y * s, -center.z * s]
    }
  }, [prepared, widthIn])

  const ringR = (widthIn * IN) * 0.8

  return (
    <group>
      <group scale={scale} position={offset}>
        <Clone object={scene} castShadow receiveShadow />
      </group>
      {selected && (
        <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringR, ringR + 0.045, 56]} />
          <meshBasicMaterial color="#0e7c66" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}

RANGE_MODELS.forEach((m) => useGLTF.preload(m.url))
