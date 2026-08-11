import React from 'react'
import { useStore } from '../store.js'
import { PRODUCT_URL } from '../data.js'

export default function TopBar() {
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const clearRoom = useStore((s) => s.clearRoom)

  return (
    <header className="topbar">
      <div className="brand">
        <img
          className="brand-logo"
          src="https://www.wattsipper.com/assets/WattsipperAlt-Ct9drQlC.svg"
          alt="WattSipper"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            e.currentTarget.nextSibling.style.display = 'flex'
          }}
        />
        <span className="brand-mark" style={{ display: 'none' }}>⚡</span>
        <span className="brand-divider" />
        <span className="brand-sub">Kitchen Planner</span>
      </div>

      <div className="view-toggle">
        <button className={view === '3d' ? 'active' : ''} onClick={() => setView('3d')}>
          3D View
        </button>
        <button className={view === 'top' ? 'active' : ''} onClick={() => setView('top')}>
          Top-Down
        </button>
      </div>

      <div className="topbar-right">
        <button className="ghost" onClick={clearRoom}>Clear room</button>
        <a className="cta" href={PRODUCT_URL} target="_blank" rel="noreferrer">
          Shop 120V Ranges →
        </a>
      </div>
    </header>
  )
}
