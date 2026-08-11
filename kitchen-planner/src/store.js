import { create } from 'zustand'
import { CATALOG, RANGE_FINISHES, IN, COUNTER_DEPTH } from './data.js'

let idCounter = 1
const nextId = () => `item-${idCounter++}`

// Room is centered on the origin. Half-extents used for clamping.
export const ROOM = { width: 6, depth: 5, height: 2.6 }

function catalogItem(type) {
  return CATALOG.find((c) => c.type === type)
}

// Effective footprint for an item, accounting for the range size selector.
export function footprint(item) {
  if (item.type === 'range') {
    const w = item.rangeSizeIn * IN
    return [w, item.size[1], item.size[2]]
  }
  return item.size
}

function makeItem(type, opts = {}) {
  const c = catalogItem(type)
  const base = {
    id: nextId(),
    type,
    name: c.name,
    size: c.size,
    color: c.color,
    x: opts.x ?? 0,
    z: opts.z ?? 0,
    rot: opts.rot ?? 0
  }
  if (type === 'range') {
    base.rangeSizeIn = 30
    base.finish = 'stainless'
    base.style = 'realistic' // 'realistic' (GLB) | 'stylized'
    base.model = 'tem605'
  }
  return base
}

const BACK = -ROOM.depth / 2 + COUNTER_DEPTH / 2 + 0.05

// A starter layout so the scene is never empty.
const startItems = [
  makeItem('fridge', { x: -2.1, z: BACK - 0.05 }),
  makeItem('baseCabinet', { x: -1.2, z: BACK }),
  makeItem('range', { x: -0.6, z: BACK }),
  makeItem('counterRun', { x: 0.6, z: BACK }),
  makeItem('sink', { x: 1.7, z: BACK })
]

export const useStore = create((set, get) => ({
  items: startItems,
  selectedId: startItems[0].id,
  floor: 'oak',
  wall: 'cloud',
  view: '3d', // '3d' | 'top'

  addItem: (type) => {
    const item = makeItem(type, { x: 0, z: 0.5 })
    set((s) => ({ items: [...s.items, item], selectedId: item.id }))
  },

  removeItem: (id) =>
    set((s) => ({
      items: s.items.filter((i) => i.id !== id),
      selectedId: s.selectedId === id ? null : s.selectedId
    })),

  duplicateItem: (id) =>
    set((s) => {
      const src = s.items.find((i) => i.id === id)
      if (!src) return s
      const copy = { ...src, id: nextId(), x: src.x + 0.3, z: src.z + 0.3 }
      return { items: [...s.items, copy], selectedId: copy.id }
    }),

  select: (id) => set({ selectedId: id }),

  moveItem: (id, x, z) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, x, z } : i))
    })),

  rotateItem: (id) =>
    set((s) => ({
      items: s.items.map((i) =>
        i.id === id ? { ...i, rot: (i.rot + Math.PI / 2) % (Math.PI * 2) } : i
      )
    })),

  setRangeSize: (id, sizeIn) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, rangeSizeIn: sizeIn } : i))
    })),

  setRangeFinish: (id, finishId) => {
    const f = RANGE_FINISHES.find((x) => x.id === finishId)
    set((s) => ({
      items: s.items.map((i) =>
        i.id === id ? { ...i, finish: finishId, color: f.body } : i
      )
    }))
  },

  setRangeModel: (id, model) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, model } : i))
    })),

  setRangeStyle: (id, style) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, style } : i))
    })),

  setFloor: (floor) => set({ floor }),
  setWall: (wall) => set({ wall }),
  setView: (view) => set({ view }),

  clearRoom: () => set({ items: [], selectedId: null }),

  selectedItem: () => {
    const s = get()
    return s.items.find((i) => i.id === s.selectedId) || null
  }
}))
