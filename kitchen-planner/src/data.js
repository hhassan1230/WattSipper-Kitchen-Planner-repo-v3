// Product + catalog data for the WattSipper Kitchen Planner.
// WattSipper makes 120V induction ranges in three sizes with multiple finishes.
// Source: https://www.wattsipper.com/products

export const PRODUCT_URL = 'https://www.wattsipper.com/products'

// One scene unit = 1 meter. Counter depth is a standard 0.61m (24").
export const IN = 0.0254 // meters per inch
export const COUNTER_DEPTH = 0.61
export const COUNTER_HEIGHT = 0.91

// The three WattSipper 120V range sizes.
export const RANGE_SIZES = [
  { id: 20, label: '20"', widthIn: 20, blurb: 'Compact — perfect for apartments, ADUs and tight galley kitchens.' },
  { id: 24, label: '24"', widthIn: 24, blurb: 'The flexible mid-size. Fits where a dishwasher-width gap lives.' },
  { id: 30, label: '30"', widthIn: 30, blurb: 'Full-size cooking power on a standard 120V outlet.' }
]

// Real WattSipper 3D models (GLB) provided by the brand.
// rendered with drei useGLTF; auto-centered + auto-scaled to the chosen size.
export const RANGE_MODELS = [
  { id: 'tem605', label: 'WattSipper Pro', url: 'models/TEM605BW.glb', blurb: 'Full-feature 120V range, glossy front.' },
  { id: 'tem205', label: 'WattSipper Classic', url: 'models/TEM205BW.glb', blurb: 'Clean classic styling, induction top.' }
]

// Finish / style options.
export const RANGE_FINISHES = [
  { id: 'stainless', label: 'Stainless', body: '#b9bfc6', trim: '#8a9099', accent: '#d7dce1' },
  { id: 'graphite', label: 'Graphite', body: '#3a3d42', trim: '#26282b', accent: '#54585e' },
  { id: 'white', label: 'White', body: '#eef0f1', trim: '#cdd1d4', accent: '#ffffff' },
  { id: 'black', label: 'Matte Black', body: '#202225', trim: '#121315', accent: '#34373b' }
]

// Why 120V: the core sales message. Values are illustrative marketing figures.
export const ENERGY_FACTS = [
  { k: 'Plugs into a standard 120V outlet', v: 'No costly 240V electrician rewire' },
  { k: 'Induction efficiency', v: '~85% energy to the pan vs ~40% for gas' },
  { k: 'Install anywhere', v: 'Apartments, ADUs, rentals & new builds' }
]

// Catalog of furniture items the user can drop into the room.
// width (x) and depth (z) in meters; height (y) in meters.
export const CATALOG = [
  {
    type: 'range',
    name: 'WattSipper 120V Range',
    hero: true,
    size: [0.61, COUNTER_HEIGHT, COUNTER_DEPTH],
    color: '#b9bfc6'
  },
  {
    type: 'baseCabinet',
    name: 'Base Cabinet',
    size: [0.6, COUNTER_HEIGHT, COUNTER_DEPTH],
    color: '#e9e4da'
  },
  {
    type: 'counterRun',
    name: 'Counter Run (1.2m)',
    size: [1.2, COUNTER_HEIGHT, COUNTER_DEPTH],
    color: '#e9e4da'
  },
  {
    type: 'island',
    name: 'Kitchen Island',
    size: [1.4, COUNTER_HEIGHT, 0.9],
    color: '#dfd8cb'
  },
  {
    type: 'sink',
    name: 'Sink Base',
    size: [0.9, COUNTER_HEIGHT, COUNTER_DEPTH],
    color: '#e9e4da'
  },
  {
    type: 'fridge',
    name: 'Refrigerator',
    size: [0.91, 1.78, 0.7],
    color: '#cfd4d8'
  },
  {
    type: 'upperCabinet',
    name: 'Upper Cabinet',
    size: [0.8, 0.7, 0.33],
    color: '#efeae1'
  },
  {
    type: 'stool',
    name: 'Bar Stool',
    size: [0.36, 0.7, 0.36],
    color: '#9a7b56'
  }
]

export const FLOORS = [
  { id: 'oak', label: 'Oak', color: '#d8b384' },
  { id: 'walnut', label: 'Walnut', color: '#7c5436' },
  { id: 'tile', label: 'Tile', color: '#dadfe3' },
  { id: 'slate', label: 'Slate', color: '#5b6066' }
]

export const WALLS = [
  { id: 'cloud', label: 'Cloud', color: '#eef1f4' },
  { id: 'sage', label: 'Sage', color: '#cdd6c5' },
  { id: 'clay', label: 'Clay', color: '#e3cdbd' },
  { id: 'ink', label: 'Ink', color: '#2c3138' }
]
