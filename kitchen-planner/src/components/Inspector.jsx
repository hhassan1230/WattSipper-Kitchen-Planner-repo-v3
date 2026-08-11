import React from 'react'
import { useStore } from '../store.js'
import {
  RANGE_SIZES,
  RANGE_FINISHES,
  RANGE_MODELS,
  ENERGY_FACTS,
  PRODUCT_URL
} from '../data.js'

export default function Inspector({ item }) {
  const rotateItem = useStore((s) => s.rotateItem)
  const removeItem = useStore((s) => s.removeItem)
  const duplicateItem = useStore((s) => s.duplicateItem)

  if (!item) {
    return (
      <aside className="panel inspector">
        <div className="empty-inspector">
          <h2 className="panel-title">Nothing selected</h2>
          <p className="panel-sub">
            Click any piece in the room to edit it — or drop a{' '}
            <strong>WattSipper 120V Range</strong> from Build Mode to get cooking.
          </p>
          <EnergyCard />
        </div>
      </aside>
    )
  }

  return (
    <aside className="panel inspector">
      <h2 className="panel-title">{item.name}</h2>

      <div className="btn-row">
        <button className="ghost" onClick={() => rotateItem(item.id)}>⟳ Rotate</button>
        <button className="ghost" onClick={() => duplicateItem(item.id)}>⧉ Duplicate</button>
        <button className="danger" onClick={() => removeItem(item.id)}>🗑 Delete</button>
      </div>

      {item.type === 'range' ? <RangeControls item={item} /> : <p className="panel-sub">Drag to reposition. Use Rotate to spin it 90°.</p>}

      <EnergyCard />
    </aside>
  )
}

function RangeControls({ item }) {
  const setRangeSize = useStore((s) => s.setRangeSize)
  const setRangeFinish = useStore((s) => s.setRangeFinish)
  const setRangeModel = useStore((s) => s.setRangeModel)
  const setRangeStyle = useStore((s) => s.setRangeStyle)

  const size = RANGE_SIZES.find((s) => s.id === item.rangeSizeIn) || RANGE_SIZES[2]

  return (
    <div className="range-controls">
      <h3 className="panel-section">Style</h3>
      <div className="seg">
        <button
          className={item.style === 'realistic' ? 'active' : ''}
          onClick={() => setRangeStyle(item.id, 'realistic')}
        >
          Realistic 3D
        </button>
        <button
          className={item.style === 'stylized' ? 'active' : ''}
          onClick={() => setRangeStyle(item.id, 'stylized')}
        >
          Stylized
        </button>
      </div>

      {item.style === 'realistic' && (
        <>
          <h3 className="panel-section">Model</h3>
          <div className="chip-col">
            {RANGE_MODELS.map((m) => (
              <button
                key={m.id}
                className={`model-chip ${item.model === m.id ? 'active' : ''}`}
                onClick={() => setRangeModel(item.id, m.id)}
              >
                <strong>{m.label}</strong>
                <span>{m.blurb}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <h3 className="panel-section">Size</h3>
      <div className="seg">
        {RANGE_SIZES.map((s) => (
          <button
            key={s.id}
            className={item.rangeSizeIn === s.id ? 'active' : ''}
            onClick={() => setRangeSize(item.id, s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="size-blurb">{size.blurb}</p>

      {item.style === 'stylized' && (
        <>
          <h3 className="panel-section">Finish</h3>
          <div className="swatch-row">
            {RANGE_FINISHES.map((f) => (
              <button
                key={f.id}
                className={`swatch ${item.finish === f.id ? 'active' : ''}`}
                style={{ background: f.body }}
                onClick={() => setRangeFinish(item.id, f.id)}
                title={f.label}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function EnergyCard() {
  return (
    <div className="energy-card">
      <h3>Why 120V?</h3>
      <ul>
        {ENERGY_FACTS.map((f) => (
          <li key={f.k}>
            <span className="dot" />
            <span><strong>{f.k}.</strong> {f.v}</span>
          </li>
        ))}
      </ul>
      <a className="cta full" href={PRODUCT_URL} target="_blank" rel="noreferrer">
        Explore WattSipper Ranges →
      </a>
    </div>
  )
}
