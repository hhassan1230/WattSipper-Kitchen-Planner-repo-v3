import React from 'react'
import Scene from './components/Scene.jsx'
import Catalog from './components/Catalog.jsx'
import Inspector from './components/Inspector.jsx'
import TopBar from './components/TopBar.jsx'
import { useStore } from './store.js'

export default function App() {
  const selectedItem = useStore((s) => s.selectedItem())

  return (
    <div className="app">
      <TopBar />
      <div className="layout">
        <Catalog />
        <div className="stage">
          <Scene />
          <div className="stage-hint">
            Drag pieces to move • Click to select • Use the panels to build your kitchen
          </div>
        </div>
        <Inspector item={selectedItem} />
      </div>
    </div>
  )
}
