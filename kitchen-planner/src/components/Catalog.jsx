import React from 'react'
import { useStore } from '../store.js'
import { CATALOG, FLOORS, WALLS } from '../data.js'

const ICONS = {
  range: '🍳',
  baseCabinet: '🗄️',
  counterRun: '🧱',
  island: '🏝️',
  sink: '🚰',
  fridge: '🧊',
  upperCabinet: '📦',
  stool: '🪑'
}

export default function Catalog() {
  const addItem = useStore((s) => s.addItem)
  const floor = useStore((s) => s.floor)
  const wall = useStore((s) => s.wall)
  const setFloor = useStore((s) => s.setFloor)
  const setWall = useStore((s) => s.setWall)

  return (
    <aside className="panel catalog">
      <h2 className="panel-title">Build Mode</h2>
      <p className="panel-sub">Tap a piece to drop it in the room, then drag it into place.</p>

      <div className="catalog-grid">
        {CATALOG.map((c) => (
          <button
            key={c.type}
            className={`catalog-card ${c.hero ? 'hero' : ''}`}
            onClick={() => addItem(c.type)}
            title={c.name}
          >
            <span className="catalog-icon">{ICONS[c.type] || '▫️'}</span>
            <span className="catalog-name">{c.name}</span>
            {c.hero && <span className="catalog-tag">120V</span>}
          </button>
        ))}
      </div>

      <h3 className="panel-section">Flooring</h3>
      <div className="swatch-row">
        {FLOORS.map((f) => (
          <button
            key={f.id}
            className={`swatch ${floor === f.id ? 'active' : ''}`}
            style={{ background: f.color }}
            onClick={() => setFloor(f.id)}
            title={f.label}
          />
        ))}
      </div>

      <h3 className="panel-section">Wall Color</h3>
      <div className="swatch-row">
        {WALLS.map((w) => (
          <button
            key={w.id}
            className={`swatch ${wall === w.id ? 'active' : ''}`}
            style={{ background: w.color }}
            onClick={() => setWall(w.id)}
            title={w.label}
          />
        ))}
      </div>
    </aside>
  )
}
