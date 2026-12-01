import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// 1. CATALOG DATA (XMAS THEMED COLLECTIONS)
// ==========================================
const CATALOG_ITEMS = [
  {
    id: 'tree_classic', name: 'Lush Pine Christmas Tree', emoji: '🎄', theme: 'maximal', category: 'tree', price: 320,
    surface: 'floor', interactable: 'tree', desc: 'Full-bodied winter pine with warm serial lights. Click branches in Decorate mode to hang ornaments!',
    swatches: [{ name: 'Deep Forest', color: '#274e37' }, { name: 'Snow Flocked', color: '#dce6e2' }, { name: 'Frosted Sage', color: '#6b8e7b' }]
  },
  {
    id: 'tree_pastel', name: 'Pastel Blush Velvet Tree', emoji: '🌸', theme: 'pastel', category: 'tree', price: 360,
    surface: 'floor', interactable: 'tree', desc: 'Dreamy soft rose-pink Christmas tree with champagne glow. Supports individual branch ornaments.',
    swatches: [{ name: 'Rose Blush', color: '#e6a8b7' }, { name: 'Champagne Cream', color: '#efe2d0' }, { name: 'Lavender Frost', color: '#c8b8db' }]
  },
  {
    id: 'tree_mini', name: 'Tabletop Mini Pine Tree', emoji: '🌲', theme: 'minimal', category: 'tree', price: 95,
    surface: 'surface', interactable: 'tree', desc: 'Compact tabletop tree for desks, window seats, or mantels.',
    swatches: [{ name: 'Nordic Pine', color: '#355c47' }, { name: 'Snowy White', color: '#eceae4' }]
  },
  {
    id: 'serial_lights_garland', name: 'Warm Serial Light Strand', emoji: '✨', theme: 'vintage', category: 'lights', price: 75,
    surface: 'wall_or_surface', interactable: 'light', desc: 'Soft amber fairy/serial lights for mantels, railings, windows, or walls.',
    swatches: [{ name: 'Candle Amber', color: '#ffbe6b' }, { name: 'Soft Pearl', color: '#fff0d4' }, { name: 'Rose Gold', color: '#f5a9b8' }]
  },
  {
    id: 'yard_serial_wrap', name: 'Yard Tree Serial Light Wrap', emoji: '💡', theme: 'outdoor', category: 'lights', price: 110,
    surface: 'floor', interactable: 'light', desc: 'Spiral of warm outdoor serial bulbs that wraps around trees or porch posts.',
    swatches: [{ name: 'Warm Honey', color: '#ffbe6b' }, { name: 'Starlight Cream', color: '#fff3d6' }]
  },
  {
    id: 'sofa_vintage', name: 'Tufted Velvet Sofa', emoji: '🛋️', theme: 'vintage', category: 'seating', price: 890,
    surface: 'floor', interactable: 'sit', desc: 'Deep, plush three-seater sofa. Click in Explore mode to sit and lounge!',
    swatches: [{ name: 'Warm Cream', color: '#ede2d2' }, { name: 'Cranberry Velvet', color: '#8f343e' }, { name: 'Dusty Rose', color: '#cfa0a8' }, { name: 'Forest Moss', color: '#3b5946' }]
  },
  {
    id: 'armchair_cozy', name: 'Bouclé Fireside Armchair', emoji: '🪑', theme: 'minimal', category: 'seating', price: 420,
    surface: 'floor', interactable: 'sit', desc: 'Curved cozy reading chair ideal beside the fireplace or window seat.',
    swatches: [{ name: 'Oatmeal Bouclé', color: '#efe7dc' }, { name: 'Blush Pink', color: '#e5b7c0' }, { name: 'Caramel', color: '#b57b52' }]
  },
  {
    id: 'bed_canopy', name: 'Vintage Spindle Double Bed', emoji: '🛏️', theme: 'vintage', category: 'seating', price: 1150,
    surface: 'floor', interactable: 'sit', desc: 'Warm wooden bed frame layered with fluffy winter duvet and throw pillows.',
    swatches: [{ name: 'Cream & Plaid', color: '#f2e8dc' }, { name: 'Pastel Rose', color: '#ebd0d6' }, { name: 'Holly Berry', color: '#9e3b43' }]
  },
  {
    id: 'coffee_table', name: 'Carved Oak Coffee Table', emoji: '🪵', theme: 'vintage', category: 'tables', price: 280,
    surface: 'floor', interactable: null, desc: 'Warm solid wood table ready for candles, books, and hot cocoa mugs.',
    swatches: [{ name: 'Honey Oak', color: '#a8764c' }, { name: 'Antique Walnut', color: '#5c3c28' }, { name: 'Chalk White', color: '#ebe4da' }]
  },
  {
    id: 'dining_set', name: 'Cozy Round Dining Table', emoji: '🍽️', theme: 'minimal', category: 'tables', price: 540,
    surface: 'floor', interactable: null, desc: 'Intimate round wooden dining table for holiday dinners.',
    swatches: [{ name: 'Natural Ash', color: '#c8a37e' }, { name: 'Espresso', color: '#4d3324' }]
  },
  {
    id: 'bookshelf_tall', name: 'Vintage Arched Bookshelf', emoji: '📚', theme: 'vintage', category: 'tables', price: 460,
    surface: 'floor', interactable: null, desc: 'Tall display bookcase stocked with colorful books and display shelves.',
    swatches: [{ name: 'Warm Cherry', color: '#7d4932' }, { name: 'Cream Wash', color: '#e6ddd0' }]
  },
  {
    id: 'mantel_garland', name: 'Pine & Berry Mantel Garland', emoji: '🌿', theme: 'maximal', category: 'decor', price: 130,
    surface: 'wall_or_surface', interactable: 'light', desc: 'Lush evergreen garland woven with warm micro-lights and ribbons.',
    swatches: [{ name: 'Classic Red Bow', color: '#2d573b' }, { name: 'Pastel Ribbon', color: '#6f9482' }]
  },
  {
    id: 'stockings_trio', name: 'Knit Fireplace Stockings', emoji: '🧦', theme: 'maximal', category: 'decor', price: 65,
    surface: 'wall_or_surface', interactable: null, desc: 'Trio of cozy cable-knit stockings to hang along your fireplace mantel.',
    swatches: [{ name: 'Red & Cream', color: '#b53c3c' }, { name: 'Blush & Ivory', color: '#e09fae' }]
  },
  {
    id: 'wreath_door', name: 'Festive Door & Window Wreath', emoji: '⭕', theme: 'vintage', category: 'decor', price: 85,
    surface: 'wall_or_surface', interactable: 'light', desc: 'Evergreen wreath with warm glowing bulbs for doors, windows, or above the mantel.',
    swatches: [{ name: 'Gold & Berry', color: '#2b5438' }, { name: 'Frosted Pink', color: '#9bb5a8' }]
  },
  {
    id: 'gift_boxes', name: 'Stacked Wrapped Gift Boxes', emoji: '🎁', theme: 'maximal', category: 'decor', price: 90,
    surface: 'floor', interactable: null, desc: 'Cluster of satin-ribboned presents to tuck beneath your Christmas trees.',
    swatches: [{ name: 'Classic Gold & Red', color: '#c44545' }, { name: 'Pastel Mint & Pink', color: '#f0b6c4' }, { name: 'Kraft & Cream', color: '#cbb094' }]
  },
  {
    id: 'xmas_village', name: 'Glowing Ceramic Xmas Village', emoji: '🏘️', theme: 'vintage', category: 'decor', price: 185,
    surface: 'surface', interactable: 'light', desc: 'Miniature snow-roofed cottages with warm glowing windows for mantels or window seats.',
    swatches: [{ name: 'Porcelain Snow', color: '#f5efe6' }, { name: 'Gingerbread', color: '#a66841' }]
  },
  {
    id: 'lamp_vintage', name: 'Pleated Shade Table Lamp', emoji: '🪔', theme: 'vintage', category: 'lights', price: 140,
    surface: 'surface', interactable: 'light', desc: 'Cast-brass base with a soft pleated fabric shade emitting a gentle golden glow.',
    swatches: [{ name: 'Warm Cream Silk', color: '#f7e5c6' }, { name: 'Blush Pleat', color: '#f0c4cc' }]
  },
  {
    id: 'candles_cluster', name: 'Pillar Candle & Cocoa Tray', emoji: '🕯️', theme: 'pastel', category: 'decor', price: 55,
    surface: 'surface', interactable: 'light', desc: 'Wooden tray with flickering vanilla candles and two steaming hot cocoa mugs.',
    swatches: [{ name: 'Vanilla & Cocoa', color: '#f5ebd8' }, { name: 'Berry & Cream', color: '#e6a5b2' }]
  },
  {
    id: 'rug_plush', name: 'Woven Vintage Area Rug', emoji: '🧶', theme: 'vintage', category: 'rugs', price: 240,
    surface: 'floor', interactable: null, desc: 'Soft patterned rug that anchors your living room, bedroom, or balcony.',
    swatches: [{ name: 'Persian Rose', color: '#b86b6b' }, { name: 'Cream Shag', color: '#efe6d8' }, { name: 'Sage Medallion', color: '#7b9683' }]
  },
  {
    id: 'white_flower_planter', name: 'White Gardenia & Rose Planter', emoji: '🤍', theme: 'outdoor', category: 'decor', price: 95,
    surface: 'floor', interactable: null, desc: 'Lush white blossoms in a vintage stone planter for your front yard or balcony.',
    swatches: [{ name: 'Pure White', color: '#faf8f5' }, { name: 'Cream Pearl', color: '#f2eadc' }]
  },
  {
    id: 'vintage_tv', name: 'Cozy Yule Log & Snow TV', emoji: '📺', theme: 'vintage', category: 'decor', price: 480,
    surface: 'surface', interactable: 'tv', desc: 'Retro-chic screen playing a warm crackling Yule log video. Click to toggle on/off!',
    swatches: [{ name: 'Walnut Frame', color: '#69432d' }, { name: 'Cream Frame', color: '#ede3d5' }]
  }
];

const COZY_TASKS = [
  { id: 'task_lights', title: 'Turn on the Front Yard Tree Serial Lights', reward: 500, done: false },
  { id: 'task_tree', title: 'Place a Christmas Tree inside your Loft', reward: 800, done: false },
  { id: 'task_ornament', title: 'Hang an Individual Ornament on a Tree Branch', reward: 600, done: false },
  { id: 'task_mall', title: 'Visit the 3D Boutique Shopping Mall', reward: 750, done: false },
  { id: 'task_paint', title: 'Customize a Wall Color or Room Floor', reward: 500, done: false }
];

// ==========================================
// 2. APPLICATION STATE
// ==========================================
const state = {
  mode: 'explore', // explore | decorate | mall | tour
  budget: 15000,
  unlimitedBudget: false,
  inventory: [], // { uid, itemId, swatchIdx, label }
  placedItems: [], // { uid, itemId, swatchIdx, x, y, z, rotY, scale, tiltX, isOn, ornaments: [] }
  wishlist: [],
  mallCart: [],
  tasks: JSON.parse(JSON.stringify(COZY_TASKS)),
  yardLightsOn: true,
  twinkleMode: true,
  kitchenWallClosed: false,
  noclip: false,
  audioOn: false,
  selectedOrnamentColor: '#d94e4e',
  xmasPacked: false,
  roomStyles: {
    living: { wallColor: '#f3eadf', pattern: 'solid', floor: 'oak', warmth: 75, brightness: 0.95 },
    kitchen: { wallColor: '#ece3d5', pattern: 'wainscot', floor: 'checker', warmth: 70, brightness: 0.95 },
    bedroom: { wallColor: '#f2e4e4', pattern: 'blush', floor: 'herringbone', warmth: 80, brightness: 0.9 },
    study: { wallColor: '#e4ebe3', pattern: 'sage', floor: 'oak', warmth: 75, brightness: 0.9 },
    bathroom: { wallColor: '#ebe6df', pattern: 'solid', floor: 'checker', warmth: 70, brightness: 0.95 }
  },
  timeOfDay: 'golden',
  weather: 'snow',
  exterior: 'city'
};

let undoStack = [];
let selectedPlacedObj = null;
let ghostPreviewObj = null;
let ghostItemData = null;
let isDraggingObject = false;
let currentPreviewItem = null;
let currentPreviewSwatch = 0;

// ==========================================
// 3. THREE.JS SCENE SETUP (WARM & SOFT)
// ==========================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#2b211b');
scene.fog = new THREE.FogExp2('#2b211b', 0.014);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 160);
// Start outside in the front yard looking toward the warm lit entrance
camera.position.set(0, 1.7, 15.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const orbitControls = new OrbitControls(camera, renderer.domElement);
orbitControls.enableDamping = true;
orbitControls.dampingFactor = 0.06;
orbitControls.maxPolarAngle = Math.PI * 0.495;
orbitControls.target.set(0, 2.0, 2.0);
orbitControls.enabled = false;

// Groups for clean switching between Apartment & 3D Mall
const homeWorldGroup = new THREE.Group();
const mallWorldGroup = new THREE.Group();
mallWorldGroup.visible = false;
scene.add(homeWorldGroup);
scene.add(mallWorldGroup);

const placedObjectsGroup = new THREE.Group();
homeWorldGroup.add(placedObjectsGroup);

// ==========================================
// 4. PROCEDURAL TEXTURES (WOOD, TILE, FABRIC)
// ==========================================
function makeCanvasTexture(type, baseColor = '#d8b48a') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  if (type === 'oak' || type === 'walnut') {
    ctx.strokeStyle = 'rgba(45, 25, 12, 0.16)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 256; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = 'rgba(60, 35, 15, 0.05)';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 60, 2);
    }
  } else if (type === 'herringbone') {
    ctx.strokeStyle = 'rgba(55, 32, 16, 0.18)';
    for (let x = -256; x < 512; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 256, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 256, 0); ctx.lineTo(x, 256); ctx.stroke();
    }
  } else if (type === 'checker') {
    ctx.fillStyle = 'rgba(130, 155, 138, 0.25)';
    for (let y = 0; y < 256; y += 64) {
      for (let x = 0; x < 256; x += 64) {
        if ((x + y) % 128 === 0) ctx.fillRect(x, y, 64, 64);
      }
    }
  } else if (type === 'brick') {
    ctx.strokeStyle = 'rgba(245, 235, 225, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 256; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
      const offset = (y / 24) % 2 === 0 ? 0 : 24;
      for (let x = offset; x < 256; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 24); ctx.stroke();
      }
    }
  } else if (type === 'wainscot') {
    ctx.strokeStyle = 'rgba(80, 60, 45, 0.18)';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 130, 96, 110);
    ctx.strokeRect(144, 130, 96, 110);
  } else if (type === 'floral') {
    ctx.fillStyle = 'rgba(210, 130, 145, 0.22)';
    for (let y = 24; y < 256; y += 64) {
      for (let x = 24; x < 256; x += 64) {
        ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

// ==========================================
// 5. LIGHTING (STRICTLY WARM, ZERO HARSH LIGHT)
// ==========================================
const hemiLight = new THREE.HemisphereLight('#ffe9cc', '#5c4638', 0.65);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#ffd199', 1.15);
sunLight.position.set(14, 22, 16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

// Soft warm interior room lights (no harsh white)
const roomLights = {
  living: new THREE.PointLight('#ffca85', 1.4, 16, 1.5),
  kitchen: new THREE.PointLight('#ffd49e', 1.1, 12, 1.5),
  bedroom: new THREE.PointLight('#ffc48c', 1.1, 12, 1.5),
  study: new THREE.PointLight('#ffd09b', 0.95, 10, 1.5),
  entrance: new THREE.PointLight('#ffbe6b', 1.35, 11, 1.5)
};
roomLights.living.position.set(-1.5, 4.4, 1.0);
roomLights.kitchen.position.set(4.2, 2.7, -2.5);
roomLights.bedroom.position.set(-2.2, 5.4, -2.6);
roomLights.study.position.set(3.8, 5.4, -2.6);
roomLights.entrance.position.set(0, 2.5, 6.8);
Object.values(roomLights).forEach(l => homeWorldGroup.add(l));

// ==========================================
// 6. BUILD FRONT YARD (WHITE FLOWERS + LIGHTABLE TREES)
// ==========================================
const yardTreeSerialBulbs = [];
const yardTreeLights = [];

function buildFrontYard() {
  // Lush soft grass lawn
  const lawn = new THREE.Mesh(
    new THREE.BoxGeometry(34, 0.3, 24),
    new THREE.MeshStandardMaterial({ color: '#4c6b49', roughness: 0.9 })
  );
  lawn.position.set(0, -0.15, 10);
  lawn.receiveShadow = true;
  homeWorldGroup.add(lawn);

  // Cobblestone / Warm Brick Garden Walkway leading to Front Door
  const path = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.05, 11.5),
    new THREE.MeshStandardMaterial({ color: '#cbbba8', roughness: 0.85 })
  );
  path.position.set(0, 0.02, 11.5);
  path.receiveShadow = true;
  homeWorldGroup.add(path);

  // White Flower Beds lining both sides of the front yard path & porch
  const flowerLeafMat = new THREE.MeshStandardMaterial({ color: '#3f633d', roughness: 0.8 });
  const whitePetalMat = new THREE.MeshStandardMaterial({ color: '#fcfaf7', emissive: '#fff4e0', emissiveIntensity: 0.12, roughness: 0.5 });
  const flowerCenterMat = new THREE.MeshStandardMaterial({ color: '#f2c86b', roughness: 0.6 });

  const flowerCoords = [];
  for (let z = 6.5; z <= 16.5; z += 0.85) {
    flowerCoords.push([-1.75, z], [1.75, z], [-2.35, z + 0.3], [2.35, z + 0.3]);
  }
  // Extra white flower clusters near porch and yard trees
  flowerCoords.push([-4.2, 7.2], [-4.8, 7.6], [4.2, 7.2], [4.8, 7.6], [-5.5, 11.2], [5.5, 11.2]);

  flowerCoords.forEach(([fx, fz]) => {
    const bush = new THREE.Group();
    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 1), flowerLeafMat);
    foliage.scale.set(1.2, 0.65, 1.2);
    foliage.position.y = 0.16;
    bush.add(foliage);

    for (let b = 0; b < 5; b++) {
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), whitePetalMat);
      bloom.position.set((Math.random() - 0.5) * 0.42, 0.28 + Math.random() * 0.1, (Math.random() - 0.5) * 0.42);
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), flowerCenterMat);
      center.position.y = 0.06;
      bloom.add(center);
      bush.add(bloom);
    }
    bush.position.set(fx, 0, fz);
    homeWorldGroup.add(bush);
  });

  // Yard Trees with Spiral Serial Lights
  const treePositions = [
    { x: -4.8, z: 9.5, scale: 1.15 },
    { x: 4.8, z: 9.5, scale: 1.1 },
    { x: -6.2, z: 14.2, scale: 1.3 },
    { x: 6.2, z: 14.2, scale: 1.25 }
  ];

  const trunkMat = new THREE.MeshStandardMaterial({ color: '#593d2b', roughness: 0.9 });
  const pineMat = new THREE.MeshStandardMaterial({ color: '#2d5239', roughness: 0.85 });

  treePositions.forEach((tp) => {
    const treeGrp = new THREE.Group();
    treeGrp.position.set(tp.x, 0, tp.z);
    treeGrp.scale.setScalar(tp.scale);
    treeGrp.userData = { isYardTree: true };

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.3, 10), trunkMat);
    trunk.position.y = 0.65;
    trunk.castShadow = true;
    treeGrp.add(trunk);

    const tiers = [
      { r: 1.45, h: 1.8, y: 1.8 },
      { r: 1.15, h: 1.6, y: 2.9 },
      { r: 0.8, h: 1.4, y: 3.9 }
    ];
    tiers.forEach(t => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 14), pineMat);
      cone.position.y = t.y;
      cone.castShadow = true;
      treeGrp.add(cone);
    });

    // Spiral Serial Lights wrapped around each Yard Tree
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#ffcf87',
      emissive: '#ffaa44',
      emissiveIntensity: 1.8,
      roughness: 0.2
    });
    const steps = 34;
    for (let i = 0; i < steps; i++) {
      const frac = i / steps;
      const angle = frac * Math.PI * 6.5;
      const y = 1.1 + frac * 3.3;
      const radius = (1.45 * (1 - frac * 0.78)) + 0.06;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bulbMat.clone());
      bulb.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      bulb.userData.phase = i * 0.4;
      treeGrp.add(bulb);
      yardTreeSerialBulbs.push(bulb);
    }

    const warmGlow = new THREE.PointLight('#ffb966', 0.9, 6.5, 1.6);
    warmGlow.position.set(0, 2.4, 0);
    treeGrp.add(warmGlow);
    yardTreeLights.push(warmGlow);

    homeWorldGroup.add(treeGrp);
  });

  // Warm Entrance Porch Lanterns
  [-1.35, 1.35].forEach(lx => {
    const lantern = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.34, 0.24),
      new THREE.MeshStandardMaterial({ color: '#ffcf87', emissive: '#ffad4c', emissiveIntensity: 1.6 })
    );
    lantern.position.set(lx, 2.35, 6.15);
    homeWorldGroup.add(lantern);
  });
}

// ==========================================
// 7. BUILD ECLECTIC VINTAGE DUPLEX LOFT SHELL
// ==========================================
const roomMeshes = {
  livingWalls: [], kitchenWalls: [], bedroomWalls: [], studyWalls: [], bathroomWalls: [],
  livingFloor: null, kitchenFloor: null, bedroomFloor: null, studyFloor: null, bathroomFloor: null
};
let kitchenPartitionWall = null;
let frontDoorPivot = null;
let fireplaceFlameLight = null;
let fireplaceFlames = [];
const interactiveSceneObjects = [];

function buildDuplexLoft() {
  // Main Downstairs Slab (Width 12m: x -6 to +6, Depth 11m: z -5 to +6)
  const downFloorMat = new THREE.MeshStandardMaterial({ map: makeCanvasTexture('oak', '#c79b6e'), roughness: 0.72 });
  const livingFloor = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.2, 11), downFloorMat);
  livingFloor.position.set(-2.2, -0.1, 0.5);
  livingFloor.receiveShadow = true;
  homeWorldGroup.add(livingFloor);
  roomMeshes.livingFloor = livingFloor;

  const kitchenFloorMat = new THREE.MeshStandardMaterial({ map: makeCanvasTexture('checker', '#ede5da'), roughness: 0.65 });
  const kitchenFloor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 11), kitchenFloorMat);
  kitchenFloor.position.set(3.8, -0.1, 0.5);
  kitchenFloor.receiveShadow = true;
  homeWorldGroup.add(kitchenFloor);
  roomMeshes.kitchenFloor = kitchenFloor;

  // Outdoor Balcony off the Left Living Room Wall (x: -8.6 to -6)
  const balconyDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.2, 6.2),
    new THREE.MeshStandardMaterial({ map: makeCanvasTexture('walnut', '#7a543a'), roughness: 0.8 })
  );
  balconyDeck.position.set(-7.3, -0.05, 0.5);
  balconyDeck.receiveShadow = true;
  homeWorldGroup.add(balconyDeck);

  // Vintage Wrought-Iron Balcony Railing
  const railMat = new THREE.MeshStandardMaterial({ color: '#3b2e28', metalness: 0.4, roughness: 0.5 });
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 6.2), railMat);
  railTop.position.set(-8.55, 1.0, 0.5);
  homeWorldGroup.add(railTop);
  for (let bz = -2.4; bz <= 3.4; bz += 0.35) {
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 6), railMat);
    spindle.position.set(-8.55, 0.5, bz);
    homeWorldGroup.add(spindle);
  }

  // Helper to create walls
  function addWall(w, h, d, x, y, z, targetList, color = '#f3eadf') {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    homeWorldGroup.add(mesh);
    if (targetList) targetList.push(mesh);
    return mesh;
  }

  // Exterior Shell Walls (Double-height 6.6m)
  // Back Wall (z = -5)
  addWall(7.6, 6.6, 0.25, -2.2, 3.3, -5.0, roomMeshes.livingWalls);
  addWall(4.4, 6.6, 0.25, 3.8, 3.3, -5.0, roomMeshes.kitchenWalls, '#ece3d5');

  // Right Wall (x = +6)
  addWall(0.25, 6.6, 11.2, 6.0, 3.3, 0.5, roomMeshes.kitchenWalls, '#ece3d5');

  // Left Wall (x = -6) with Tall Arched Bay Window Opening & Balcony Access
  addWall(0.25, 6.6, 3.2, -6.0, 3.3, -3.5, roomMeshes.livingWalls);
  addWall(0.25, 6.6, 3.2, -6.0, 3.3, 4.5, roomMeshes.livingWalls);
  addWall(0.25, 2.2, 4.8, -6.0, 5.5, 0.5, roomMeshes.livingWalls);

  // Cushioned Vintage Window Seat along Left Arched Bay Window
  const windowSeatBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.55, 4.4),
    new THREE.MeshStandardMaterial({ color: '#e8dfd1', roughness: 0.75 })
  );
  windowSeatBase.position.set(-5.6, 0.275, 0.5);
  homeWorldGroup.add(windowSeatBase);
  const windowCushion = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.14, 4.35),
    new THREE.MeshStandardMaterial({ color: '#dfb8be', roughness: 0.9 })
  );
  windowCushion.position.set(-5.6, 0.62, 0.5);
  homeWorldGroup.add(windowCushion);

  // Front Wall (z = +6) flanking the Front Entrance Door (x: -0.7 to +0.7)
  addWall(5.3, 6.6, 0.25, -3.35, 3.3, 6.0, roomMeshes.livingWalls);
  addWall(5.3, 6.6, 0.25, 3.35, 3.3, 6.0, roomMeshes.kitchenWalls, '#ece3d5');
  addWall(1.4, 4.2, 0.25, 0, 4.5, 6.0, roomMeshes.livingWalls);

  // Interactive Vintage Wooden Front Door
  frontDoorPivot = new THREE.Group();
  frontDoorPivot.position.set(-0.68, 0, 6.0);
  const doorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 2.38, 0.1),
    new THREE.MeshStandardMaterial({ color: '#7a4b32', roughness: 0.65 })
  );
  doorMesh.position.set(0.68, 1.19, 0);
  const doorKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 10, 10),
    new THREE.MeshStandardMaterial({ color: '#e6b85c', metalness: 0.8, roughness: 0.25 })
  );
  doorKnob.position.set(1.2, 1.1, 0.08);
  doorMesh.userData = { interactType: 'door', pivot: frontDoorPivot, isOpen: false };
  interactiveSceneObjects.push(doorMesh);
  frontDoorPivot.add(doorMesh, doorKnob);
  homeWorldGroup.add(frontDoorPivot);

  // Toggleable Interior Kitchen Partition Wall
  kitchenPartitionWall = addWall(0.18, 3.3, 5.8, 1.6, 1.65, -2.0, roomMeshes.kitchenWalls, '#ece3d5');
  kitchenPartitionWall.visible = state.kitchenWallClosed;

  // ==========================================
  // ORNATE VINTAGE MANTEL FIREPLACE (Living Room)
  // ==========================================
  const fpGroup = new THREE.Group();
  fpGroup.position.set(-2.5, 0, -4.55);

  const mantelMat = new THREE.MeshStandardMaterial({ color: '#f2ebe1', roughness: 0.6 });
  const brickBackMat = new THREE.MeshStandardMaterial({ map: makeCanvasTexture('brick', '#9e5c49'), roughness: 0.85 });

  const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.9), mantelMat);
  hearth.position.y = 0.08;
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.5, 0.7), mantelMat);
  leftPillar.position.set(-0.85, 0.8, 0);
  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.5, 0.7), mantelMat);
  rightPillar.position.set(0.85, 0.8, 0);
  const mantelShelf = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.22, 0.85), mantelMat);
  mantelShelf.position.set(0, 1.62, 0.04);
  const firebox = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.4, 0.55), brickBackMat);
  firebox.position.set(0, 0.8, -0.05);
  const chimneyBreast = new THREE.Mesh(new THREE.BoxGeometry(2.1, 4.9, 0.55), mantelMat);
  chimneyBreast.position.set(0, 4.15, -0.1);

  fpGroup.add(hearth, leftPillar, rightPillar, mantelShelf, firebox, chimneyBreast);

  // Animated Crackling Flames & Warm Light
  const flameColors = ['#ff9436', '#ffbe55', '#ff6f2c'];
  for (let f = 0; f < 5; f++) {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.42, 8),
      new THREE.MeshBasicMaterial({ color: flameColors[f % 3] })
    );
    flame.position.set((f - 2) * 0.18, 0.36, 0.05);
    flame.userData.offset = f * 1.3;
    fpGroup.add(flame);
    fireplaceFlames.push(flame);
  }
  fireplaceFlameLight = new THREE.PointLight('#ff9e44', 1.6, 8.5, 1.6);
  fireplaceFlameLight.position.set(0, 0.7, 0.5);
  fireplaceFlameLight.userData = { interactType: 'fireplace', isOn: true };
  fpGroup.add(fireplaceFlameLight);

  firebox.userData = { interactType: 'fireplace' };
  interactiveSceneObjects.push(firebox);
  homeWorldGroup.add(fpGroup);

  // ==========================================
  // BUILT-IN WOOD & TILE KITCHEN COUNTERS
  // ==========================================
  const cabMat = new THREE.MeshStandardMaterial({ color: '#7d9483', roughness: 0.7 });
  const counterTopMat = new THREE.MeshStandardMaterial({ color: '#f5efe6', roughness: 0.4 });
  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 0.75), cabMat);
  counterBase.position.set(3.9, 0.45, -4.5);
  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 0.82), counterTopMat);
  counterTop.position.set(3.9, 0.94, -4.5);
  const upperCab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.85, 0.42), cabMat);
  upperCab.position.set(3.9, 2.35, -4.68);
  homeWorldGroup.add(counterBase, counterTop, upperCab);

  // ==========================================
  // UPSTAIRS MEZZANINE LOFT & SPINDLE STAIRCASE
  // ==========================================
  // Mezzanine Floor (Back half of upstairs: z from -5 to +0.6, y = 3.4)
  const mezzBedFloor = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.24, 5.6),
    new THREE.MeshStandardMaterial({ map: makeCanvasTexture('herringbone', '#cfa378'), roughness: 0.7 })
  );
  mezzBedFloor.position.set(-2.3, 3.4, -2.2);
  mezzBedFloor.receiveShadow = true;
  homeWorldGroup.add(mezzBedFloor);
  roomMeshes.bedroomFloor = mezzBedFloor;

  const mezzStudyFloor = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.24, 5.6),
    new THREE.MeshStandardMaterial({ map: makeCanvasTexture('oak', '#c79b6e'), roughness: 0.7 })
  );
  mezzStudyFloor.position.set(3.6, 3.4, -2.2);
  mezzStudyFloor.receiveShadow = true;
  homeWorldGroup.add(mezzStudyFloor);
  roomMeshes.studyFloor = mezzStudyFloor;

  // Mezzanine Loft Railing overlooking Double-Height Living Room
  const woodRailMat = new THREE.MeshStandardMaterial({ color: '#7d4f33', roughness: 0.6 });
  const mezzTopRail = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.1, 0.12), woodRailMat);
  mezzTopRail.position.set(-1.1, 4.45, 0.55);
  homeWorldGroup.add(mezzTopRail);
  for (let rx = -5.8; rx <= 3.6; rx += 0.32) {
    const baluster = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.95, 8), woodRailMat);
    baluster.position.set(rx, 3.98, 0.55);
    homeWorldGroup.add(baluster);
  }

  // Spindle Wooden Staircase along the Right Side (x = 5.1, climbing from z = 4.6 up to z = 0.4)
  const numSteps = 14;
  for (let s = 0; s < numSteps; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.34), woodRailMat);
    const sy = ((s + 1) / numSteps) * 3.4;
    const sz = 4.6 - (s / numSteps) * 4.2;
    step.position.set(5.15, sy, sz);
    step.castShadow = true;
    step.receiveShadow = true;
    homeWorldGroup.add(step);
  }

  // Ceiling Roof
  const ceiling = new THREE.Mesh(
    new THREE.BoxGeometry(12.4, 0.25, 11.4),
    new THREE.MeshStandardMaterial({ color: '#f7f1e8', roughness: 0.9 })
  );
  ceiling.position.set(0, 6.72, 0.5);
  homeWorldGroup.add(ceiling);
}

// ==========================================
// 8. EXTERIOR BACKDROP (VINTAGE STREET / PINE FOREST) & WEATHER
// ==========================================
const exteriorGroup = new THREE.Group();
homeWorldGroup.add(exteriorGroup);

function buildExteriorScenery() {
  while (exteriorGroup.children.length) exteriorGroup.remove(exteriorGroup.children[0]);

  if (state.exterior === 'city') {
    const bldgColors = ['#b88976', '#c9a68b', '#9e7868', '#d4b89e'];
    for (let i = -3; i <= 3; i++) {
      if (Math.abs(i) < 1) continue;
      const h = 8 + Math.abs(i % 3) * 3;
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(6.5, h, 6),
        new THREE.MeshStandardMaterial({ color: bldgColors[Math.abs(i) % 4], roughness: 0.85 })
      );
      bldg.position.set(i * 8.2, h / 2, -16);
      exteriorGroup.add(bldg);

      // Warm glowing neighbor windows
      const winMat = new THREE.MeshBasicMaterial({ color: '#ffd08a' });
      for (let wy = 2; wy < h - 1.5; wy += 2.4) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.4), winMat);
        win.position.set(i * 8.2, wy, -12.95);
        exteriorGroup.add(win);
      }
    }
  } else {
    // Peaceful Snowy Pine Forest
    const snowHill = new THREE.Mesh(
      new THREE.CylinderGeometry(28, 32, 4, 24),
      new THREE.MeshStandardMaterial({ color: '#eceae6', roughness: 0.9 })
    );
    snowHill.position.set(0, -1.8, -22);
    exteriorGroup.add(snowHill);

    const pineMat = new THREE.MeshStandardMaterial({ color: '#2b4a38', roughness: 0.85 });
    for (let t = 0; t < 24; t++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.8, 6.5, 10), pineMat);
      cone.position.set((Math.random() - 0.5) * 44, 3.2, -13 - Math.random() * 18);
      exteriorGroup.add(cone);
    }
  }
}

// Weather Particle System (Gentle Snow / Soft Rain)
const weatherCount = 700;
const weatherGeo = new THREE.BufferGeometry();
const weatherPos = new Float32Array(weatherCount * 3);
for (let i = 0; i < weatherCount; i++) {
  weatherPos[i * 3] = (Math.random() - 0.5) * 36;
  weatherPos[i * 3 + 1] = Math.random() * 14;
  weatherPos[i * 3 + 2] = (Math.random() - 0.5) * 36;
}
weatherGeo.setAttribute('position', new THREE.BufferAttribute(weatherPos, 3));
const weatherMat = new THREE.PointsMaterial({ color: '#fffaf2', size: 0.11, transparent: true, opacity: 0.85 });
const weatherParticles = new THREE.Points(weatherGeo, weatherMat);
homeWorldGroup.add(weatherParticles);

// ==========================================
// 9. PROCEDURAL 3D FURNITURE & CHRISTMAS MODELS
// ==========================================
function createItemMesh(itemId, swatchColor = '#ffffff') {
  const group = new THREE.Group();
  const mainMat = new THREE.MeshStandardMaterial({ color: swatchColor, roughness: 0.72 });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#7a4e32', roughness: 0.65 });
  const warmBulbMat = new THREE.MeshStandardMaterial({ color: '#ffd38c', emissive: '#ffaa44', emissiveIntensity: 1.7 });

  if (itemId === 'tree_classic' || itemId === 'tree_pastel' || itemId === 'tree_mini') {
    const scaleFactor = itemId === 'tree_mini' ? 0.36 : 1.0;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.7, 10), woodMat);
    trunk.position.y = 0.35;
    group.add(trunk);

    [
      { r: 1.05, h: 1.35, y: 1.15 },
      { r: 0.82, h: 1.2, y: 1.95 },
      { r: 0.56, h: 1.05, y: 2.65 }
    ].forEach(t => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 16), mainMat);
      cone.position.y = t.y;
      cone.castShadow = true;
      cone.userData.isTreeBranch = true;
      group.add(cone);
    });

    // Warm Golden Star Topper
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshStandardMaterial({ color: '#ffe082', emissive: '#ffbe44', emissiveIntensity: 1.4 })
    );
    star.position.y = 3.25;
    group.add(star);

    // Built-in Fairy Lights on Tree
    for (let i = 0; i < 20; i++) {
      const f = i / 20;
      const ang = f * Math.PI * 5;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), warmBulbMat);
      const rad = 1.0 * (1 - f * 0.78);
      bulb.position.set(Math.cos(ang) * rad, 0.75 + f * 2.2, Math.sin(ang) * rad);
      bulb.userData.isLightBulb = true;
      group.add(bulb);
    }
    group.scale.setScalar(scaleFactor);
  } else if (itemId === 'sofa_vintage') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 0.92), mainMat);
    base.position.y = 0.28;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 0.24), mainMat);
    back.position.set(0, 0.65, -0.34);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 0.92), mainMat);
    armL.position.set(-0.98, 0.48, 0);
    const armR = armL.clone();
    armR.position.x = 0.98;
    group.add(base, back, armL, armR);
  } else if (itemId === 'armchair_cozy') {
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.45, 0.42, 16), mainMat);
    seat.position.y = 0.24;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.55, 16, 1, false, Math.PI * 0.6, Math.PI * 0.8), mainMat);
    back.position.y = 0.55;
    group.add(seat, back);
  } else if (itemId === 'bed_canopy') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.35, 2.2), woodMat);
    frame.position.y = 0.22;
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.32, 2.08), mainMat);
    mattress.position.y = 0.52;
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.15, 0.14), woodMat);
    headboard.position.set(0, 0.65, -1.05);
    const pillow1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 0.42), new THREE.MeshStandardMaterial({ color: '#fffaf2' }));
    pillow1.position.set(-0.44, 0.72, -0.75);
    const pillow2 = pillow1.clone();
    pillow2.position.x = 0.44;
    group.add(frame, mattress, headboard, pillow1, pillow2);
  } else if (itemId === 'coffee_table' || itemId === 'dining_set') {
    const w = itemId === 'dining_set' ? 1.45 : 1.25;
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.85), mainMat);
    top.position.y = itemId === 'dining_set' ? 0.76 : 0.44;
    group.add(top);
    [[-w / 2 + 0.1, -0.32], [w / 2 - 0.1, -0.32], [-w / 2 + 0.1, 0.32], [w / 2 - 0.1, 0.32]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, top.position.y, 8), mainMat);
      leg.position.set(lx, top.position.y / 2, lz);
      group.add(leg);
    });
  } else if (itemId === 'bookshelf_tall') {
    const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.1, 0.35), mainMat);
    shelfBack.position.y = 1.05;
    group.add(shelfBack);
    const bookColors = ['#b85c5c', '#5e826b', '#d9a85b', '#e6d5c3', '#7a6885'];
    for (let sy = 0.45; sy <= 1.8; sy += 0.45) {
      for (let bx = -0.42; bx <= 0.42; bx += 0.14) {
        const book = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.28, 0.24),
          new THREE.MeshStandardMaterial({ color: bookColors[Math.floor(Math.random() * bookColors.length)] })
        );
        book.position.set(bx, sy, 0.06);
        group.add(book);
      }
    }
  } else if (itemId === 'serial_lights_garland' || itemId === 'mantel_garland') {
    const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 8), mainMat);
    strand.rotation.z = Math.PI / 2;
    strand.position.y = 0.08;
    group.add(strand);
    for (let x = -0.8; x <= 0.8; x += 0.2) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), warmBulbMat);
      b.position.set(x, 0.05, 0.04);
      b.userData.isLightBulb = true;
      group.add(b);
    }
  } else if (itemId === 'wreath_door') {
    const torus = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 10, 20), mainMat);
    torus.position.y = 0.4;
    group.add(torus);
  } else if (itemId === 'gift_boxes') {
    [
      { s: [0.42, 0.32, 0.42], p: [-0.15, 0.16, 0], c: swatchColor },
      { s: [0.32, 0.28, 0.32], p: [0.22, 0.14, 0.12], c: '#f2e6d8' },
      { s: [0.26, 0.22, 0.26], p: [-0.05, 0.42, -0.04], c: '#e3b05c' }
    ].forEach(g => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(...g.s), new THREE.MeshStandardMaterial({ color: g.c }));
      box.position.set(...g.p);
      group.add(box);
    });
  } else if (itemId === 'lamp_vintage') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.28, 12), woodMat);
    base.position.y = 0.14;
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.24, 14, 1, true),
      new THREE.MeshStandardMaterial({ color: swatchColor, emissive: '#ffbe6b', emissiveIntensity: 0.7, side: THREE.DoubleSide })
    );
    shade.position.y = 0.36;
    group.add(base, shade);
  } else if (itemId === 'rug_plush') {
    const rug = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.03, 1.8), mainMat);
    rug.position.y = 0.015;
    group.add(rug);
  } else if (itemId === 'vintage_tv') {
    const casing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.16), mainMat);
    casing.position.y = 0.42;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.02, 0.58),
      new THREE.MeshBasicMaterial({ color: '#ff9e44' })
    );
    screen.position.set(0, 0.42, 0.085);
    screen.userData.isTvScreen = true;
    group.add(casing, screen);
  } else {
    // Cozy decorative cluster fallback (candles, village, stockings, planter)
    const deco = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.36, 12), mainMat);
    deco.position.y = 0.18;
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), warmBulbMat);
    glow.position.y = 0.4;
    glow.userData.isLightBulb = true;
    group.add(deco, glow);
  }

  group.traverse(child => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return group;
}

// ==========================================
// 10. BUILD WALKABLE 3D BOUTIQUE MALL SCENE
// ==========================================
const mallDisplays = [];

function buildBoutiqueMall() {
  const mallLight = new THREE.PointLight('#ffd69e', 1.8, 35, 1.2);
  mallLight.position.set(0, 5.5, 0);
  mallWorldGroup.add(mallLight);

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.2, 22),
    new THREE.MeshStandardMaterial({ map: makeCanvasTexture('herringbone', '#d8b794'), roughness: 0.6 })
  );
  floor.position.y = -0.1;
  mallWorldGroup.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(24, 6, 0.3),
    new THREE.MeshStandardMaterial({ color: '#efe5d8', roughness: 0.85 })
  );
  backWall.position.set(0, 3, -9);
  mallWorldGroup.add(backWall);

  // Create 4 Themed Boutique Showrooms in the Mall
  const booths = [
    { title: 'Xmas Minimalism', x: -7.5, color: '#e8e2d8', items: ['tree_mini', 'armchair_cozy', 'dining_set'] },
    { title: 'Xmas Pastels', x: -2.5, color: '#efd6dc', items: ['tree_pastel', 'candles_cluster', 'gift_boxes'] },
    { title: 'Xmas Maximalism', x: 2.5, color: '#d9c5b8', items: ['tree_classic', 'mantel_garland', 'stockings_trio'] },
    { title: 'Vintage & Yard', x: 7.5, color: '#d7dfd4', items: ['sofa_vintage', 'lamp_vintage', 'white_flower_planter'] }
  ];

  booths.forEach(b => {
    const podium = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 0.16, 4.5),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.75 })
    );
    podium.position.set(b.x, 0.08, -4.5);
    mallWorldGroup.add(podium);

    b.items.forEach((itemId, idx) => {
      const catItem = CATALOG_ITEMS.find(c => c.id === itemId);
      if (!catItem) return;
      const mesh = createItemMesh(itemId, catItem.swatches[0].color);
      mesh.position.set(b.x + (idx - 1) * 1.25, 0.16, -4.5);
      mesh.userData.mallCatalogItem = catItem;
      mallWorldGroup.add(mesh);
      mallDisplays.push(mesh);
    });
  });
}

// ==========================================
// 11. UI RENDERING, SHOPPING & DECORATING LOGIC
// ==========================================
const budgetDisplay = document.getElementById('budget-display');
const unlimitedToggle = document.getElementById('unlimited-toggle');

function updateBudgetUI() {
  budgetDisplay.textContent = state.unlimitedBudget ? '∞ Unlimited' : `$${state.budget.toLocaleString()}`;
  unlimitedToggle.textContent = state.unlimitedBudget ? '∞ On' : '∞ Off';
  unlimitedToggle.classList.toggle('active', state.unlimitedBudget);
}

function completeTask(taskId) {
  const t = state.tasks.find(x => x.id === taskId);
  if (t && !t.done) {
    t.done = true;
    state.budget += t.reward;
    updateBudgetUI();
    renderTasksList();
  }
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const query = document.getElementById('catalog-search').value.toLowerCase();
  const theme = document.getElementById('theme-filter').value;
  const cat = document.getElementById('category-filter').value;
  const wishOnly = document.getElementById('wishlist-filter-btn').classList.contains('active');

  grid.innerHTML = '';
  CATALOG_ITEMS.filter(item => {
    if (theme !== 'all' && item.theme !== theme) return false;
    if (cat !== 'all' && item.category !== cat) return false;
    if (wishOnly && !state.wishlist.includes(item.id)) return false;
    if (query && !item.name.toLowerCase().includes(query) && !item.desc.toLowerCase().includes(query)) return false;
    return true;
  }).forEach(item => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <div class="item-card-top">
        <span class="item-emoji">${item.emoji}</span>
        <span class="item-theme-tag">${item.theme}</span>
      </div>
      <div class="item-title">${item.name}</div>
      <div class="small-note">$${item.price}</div>
      <div class="item-card-actions">
        <button class="btn-preview">3D View</button>
        <button class="btn-quick-buy primary-btn">Buy</button>
      </div>
    `;
    card.querySelector('.btn-preview').onclick = () => openPreviewModal(item);
    card.querySelector('.btn-quick-buy').onclick = () => buyItem(item, 0, true);
    grid.appendChild(card);
  });
}

function renderInventory() {
  const grid = document.getElementById('inventory-grid');
  document.getElementById('inv-count').textContent = state.inventory.length;
  grid.innerHTML = '';

  if (state.inventory.length === 0) {
    grid.innerHTML = '<p class="small-note" style="padding:12px;">Your inventory is empty—buy items from the Boutique Catalog or visit the 3D Mall!</p>';
    return;
  }

  state.inventory.forEach((invItem, index) => {
    const meta = CATALOG_ITEMS.find(c => c.id === invItem.itemId);
    if (!meta) return;
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <div class="item-card-top">
        <span class="item-emoji">${meta.emoji}</span>
        <span class="item-theme-tag">${meta.swatches[invItem.swatchIdx]?.name || ''}</span>
      </div>
      <div class="item-title">${meta.name}</div>
      <div class="item-card-actions">
        <button class="primary-btn btn-place">Place in Room</button>
      </div>
    `;
    card.querySelector('.btn-place').onclick = () => {
      placeFromInventory(index);
    };
    grid.appendChild(card);
  });
}

function buyItem(item, swatchIdx = 0, autoPlace = false) {
  if (!state.unlimitedBudget && state.budget < item.price) {
    alert('Not enough budget! Complete a Cozy Task or toggle Unlimited Budget (∞) in the top bar.');
    return false;
  }
  if (!state.unlimitedBudget) state.budget -= item.price;
  updateBudgetUI();

  const invEntry = { uid: 'item_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), itemId: item.id, swatchIdx };
  state.inventory.push(invEntry);
  renderInventory();
  autoSave();

  if (autoPlace) {
    placeFromInventory(state.inventory.length - 1);
  }
  return true;
}

function placeFromInventory(invIndex) {
  const entry = state.inventory.splice(invIndex, 1)[0];
  if (!entry) return;
  const meta = CATALOG_ITEMS.find(c => c.id === entry.itemId);
  const swatchColor = meta.swatches[entry.swatchIdx]?.color || '#ffffff';

  const mesh = createItemMesh(entry.itemId, swatchColor);
  // Place neatly in front of camera focus
  const target = orbitControls.target;
  mesh.position.set(target.x, target.y > 2.8 ? 3.52 : 0, target.z);
  mesh.userData.placedData = {
    uid: entry.uid,
    itemId: entry.itemId,
    swatchIdx: entry.swatchIdx,
    isOn: true,
    ornaments: []
  };

  placedObjectsGroup.add(mesh);
  selectPlacedObject(mesh);
  renderInventory();

  if (entry.itemId.startsWith('tree_')) completeTask('task_tree');
  pushUndoState();
  autoSave();
}

// ==========================================
// 12. 3D ITEM PREVIEW MODAL & GHOST PREVIEW
// ==========================================
const previewModal = document.getElementById('preview-modal');
const previewContainer = document.getElementById('preview-3d-canvas');
const pScene = new THREE.Scene();
pScene.add(new THREE.HemisphereLight('#fff2de', '#543f32', 1.4));
const pDir = new THREE.DirectionalLight('#ffd79e', 1.2);
pDir.position.set(3, 5, 4);
pScene.add(pDir);
const pCamera = new THREE.PerspectiveCamera(45, 420 / 220, 0.1, 30);
pCamera.position.set(0, 1.4, 3.2);
const pRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
pRenderer.setSize(420, 220);
previewContainer.appendChild(pRenderer.domElement);
let pMesh = null;

function openPreviewModal(item) {
  currentPreviewItem = item;
  currentPreviewSwatch = 0;
  document.getElementById('preview-title').textContent = `${item.emoji} ${item.name}`;
  document.getElementById('preview-desc').textContent = item.desc;
  document.getElementById('preview-price').textContent = `$${item.price}`;

  const swatchRow = document.getElementById('preview-swatches');
  swatchRow.innerHTML = '';
  item.swatches.forEach((sw, idx) => {
    const btn = document.createElement('button');
    btn.className = 'swatch-btn';
    btn.style.background = sw.color;
    btn.textContent = sw.name;
    btn.onclick = () => {
      currentPreviewSwatch = idx;
      rebuildPreviewMesh();
    };
    swatchRow.appendChild(btn);
  });

  rebuildPreviewMesh();
  previewModal.classList.remove('hidden');
}

function rebuildPreviewMesh() {
  if (pMesh) pScene.remove(pMesh);
  const color = currentPreviewItem.swatches[currentPreviewSwatch].color;
  pMesh = createItemMesh(currentPreviewItem.id, color);
  pScene.add(pMesh);
}

document.getElementById('close-preview-btn').onclick = () => previewModal.classList.add('hidden');
document.getElementById('preview-buy-btn').onclick = () => {
  if (buyItem(currentPreviewItem, currentPreviewSwatch, true)) {
    previewModal.classList.add('hidden');
  }
};
document.getElementById('preview-wishlist-btn').onclick = () => {
  if (!state.wishlist.includes(currentPreviewItem.id)) state.wishlist.push(currentPreviewItem.id);
  renderCatalog();
};
document.getElementById('preview-ghost-btn').onclick = () => {
  if (ghostPreviewObj) placedObjectsGroup.remove(ghostPreviewObj);
  ghostItemData = { item: currentPreviewItem, swatchIdx: currentPreviewSwatch };
  ghostPreviewObj = createItemMesh(currentPreviewItem.id, currentPreviewItem.swatches[currentPreviewSwatch].color);
  ghostPreviewObj.traverse(c => {
    if (c.isMesh) {
      c.material = c.material.clone();
      c.material.transparent = true;
      c.material.opacity = 0.52;
    }
  });
  ghostPreviewObj.position.set(orbitControls.target.x, 0, orbitControls.target.z);
  placedObjectsGroup.add(ghostPreviewObj);
  previewModal.classList.add('hidden');
};

// ==========================================
// 13. OBJECT SELECTION, GIZMOS & ORNAMENT HANGING
// ==========================================
const inspector = document.getElementById('object-inspector');
const rotSlider = document.getElementById('obj-rot-slider');
const scaleSlider = document.getElementById('obj-scale-slider');
const elevSlider = document.getElementById('obj-elev-slider');
const tiltSlider = document.getElementById('obj-tilt-slider');

function selectPlacedObject(obj) {
  selectedPlacedObj = obj;
  if (!obj) {
    inspector.classList.add('hidden');
    return;
  }
  const meta = CATALOG_ITEMS.find(c => c.id === obj.userData.placedData.itemId);
  document.getElementById('selected-item-name').textContent = meta ? `${meta.emoji} ${meta.name}` : 'Item';
  rotSlider.value = Math.round(THREE.MathUtils.radToDeg(obj.rotation.y)) % 360;
  scaleSlider.value = obj.scale.x.toFixed(2);
  elevSlider.value = obj.position.y.toFixed(2);
  tiltSlider.value = Math.round(THREE.MathUtils.radToDeg(obj.rotation.x));
  inspector.classList.remove('hidden');
}

rotSlider.oninput = () => {
  if (selectedPlacedObj) selectedPlacedObj.rotation.y = THREE.MathUtils.degToRad(Number(rotSlider.value));
};
scaleSlider.oninput = () => {
  if (selectedPlacedObj) selectedPlacedObj.scale.setScalar(Number(scaleSlider.value));
};
elevSlider.oninput = () => {
  if (selectedPlacedObj) selectedPlacedObj.position.y = Number(elevSlider.value);
};
tiltSlider.oninput = () => {
  if (selectedPlacedObj) selectedPlacedObj.rotation.x = THREE.MathUtils.degToRad(Number(tiltSlider.value));
};

document.getElementById('deselect-btn').onclick = () => selectPlacedObject(null);

document.getElementById('obj-duplicate-btn').onclick = () => {
  if (!selectedPlacedObj) return;
  const d = selectedPlacedObj.userData.placedData;
  const meta = CATALOG_ITEMS.find(c => c.id === d.itemId);
  if (meta) buyItem(meta, d.swatchIdx, true);
};

document.getElementById('obj-store-btn').onclick = () => {
  if (!selectedPlacedObj) return;
  const d = selectedPlacedObj.userData.placedData;
  state.inventory.push({ uid: d.uid, itemId: d.itemId, swatchIdx: d.swatchIdx });
  placedObjectsGroup.remove(selectedPlacedObj);
  selectPlacedObject(null);
  renderInventory();
  autoSave();
};

document.getElementById('obj-refund-btn').onclick = () => {
  if (!selectedPlacedObj) return;
  const d = selectedPlacedObj.userData.placedData;
  const meta = CATALOG_ITEMS.find(c => c.id === d.itemId);
  if (meta && !state.unlimitedBudget) state.budget += meta.price;
  updateBudgetUI();
  placedObjectsGroup.remove(selectedPlacedObj);
  selectPlacedObject(null);
  autoSave();
};

document.getElementById('obj-interact-btn').onclick = () => {
  if (!selectedPlacedObj) return;
  toggleObjectState(selectedPlacedObj);
};

function toggleObjectState(obj) {
  const d = obj.userData.placedData;
  if (!d) return;
  d.isOn = !d.isOn;
  obj.traverse(c => {
    if (c.userData.isLightBulb) {
      c.material.emissiveIntensity = d.isOn ? 1.7 : 0.05;
    }
    if (c.userData.isTvScreen) {
      c.material.color.set(d.isOn ? '#ff9e44' : '#1b1817');
    }
  });
}

// ==========================================
// 14. RAYCASTING (CLICK FLOOR TO WALK, PLACE & ORNAMENTS)
// ==========================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let walkTargetPos = null;

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  // 1. 3D Mall Mode: Clicking display items adds to cart
  if (state.mode === 'mall') {
    const hits = raycaster.intersectObjects(mallDisplays, true);
    if (hits.length > 0) {
      let root = hits[0].object;
      while (root && !root.userData.mallCatalogItem) root = root.parent;
      if (root && root.userData.mallCatalogItem) {
        state.mallCart.push(root.userData.mallCatalogItem);
        updateMallCartUI();
      }
    }
    return;
  }

  // 2. Ghost Preview Placement
  if (ghostPreviewObj && ghostItemData) {
    if (buyItem(ghostItemData.item, ghostItemData.swatchIdx, false)) {
      const entry = state.inventory.pop();
      const mesh = createItemMesh(entry.itemId, ghostItemData.item.swatches[entry.swatchIdx].color);
      mesh.position.copy(ghostPreviewObj.position);
      mesh.userData.placedData = { uid: entry.uid, itemId: entry.itemId, swatchIdx: entry.swatchIdx, isOn: true, ornaments: [] };
      placedObjectsGroup.add(mesh);
      selectPlacedObject(mesh);
      renderInventory();
      autoSave();
    }
    placedObjectsGroup.remove(ghostPreviewObj);
    ghostPreviewObj = null;
    ghostItemData = null;
    return;
  }

  // 3. Decorate Mode: Select, Drag, or Hang Individual Ornaments on Tree Branches
  if (state.mode === 'decorate') {
    const hits = raycaster.intersectObjects(placedObjectsGroup.children, true);
    if (hits.length > 0) {
      const hit = hits[0];
      // Check if user clicked a Christmas tree branch to hang an individual ornament!
      if (hit.object.userData.isTreeBranch) {
        const orn = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 12, 12),
          new THREE.MeshStandardMaterial({ color: state.selectedOrnamentColor, metalness: 0.55, roughness: 0.25 })
        );
        const localPt = hit.object.parent.worldToLocal(hit.point.clone());
        orn.position.copy(localPt);
        hit.object.parent.add(orn);
        completeTask('task_ornament');
      }
      let root = hit.object;
      while (root && !root.userData.placedData) root = root.parent;
      if (root) {
        selectPlacedObject(root);
        isDraggingObject = true;
        orbitControls.enabled = false;
        dragPlane.constant = -root.position.y;
        return;
      }
    }
  }

  // 4. Explore Mode: Interact with Doors, Fireplace, Lights, or Click-to-Walk
  if (state.mode === 'explore') {
    const interactHits = raycaster.intersectObjects([...interactiveSceneObjects, ...placedObjectsGroup.children], true);
    if (interactHits.length > 0) {
      let obj = interactHits[0].object;
      while (obj) {
        if (obj.userData.interactType === 'door') {
          obj.userData.isOpen = !obj.userData.isOpen;
          obj.userData.pivot.rotation.y = obj.userData.isOpen ? -Math.PI * 0.48 : 0;
          return;
        }
        if (obj.userData.interactType === 'fireplace') {
          fireplaceFlameLight.visible = !fireplaceFlameLight.visible;
          fireplaceFlames.forEach(f => f.visible = fireplaceFlameLight.visible);
          return;
        }
        if (obj.userData.placedData) {
          const meta = CATALOG_ITEMS.find(c => c.id === obj.userData.placedData.itemId);
          if (meta?.interactable === 'sit') {
            camera.position.set(obj.position.x, obj.position.y + 1.05, obj.position.z + 0.15);
            return;
          }
          toggleObjectState(obj);
          return;
        }
        obj = obj.parent;
      }
    }

    // Click-to-walk on ground/floors
    const floorHits = raycaster.intersectObjects(homeWorldGroup.children, true);
    if (floorHits.length > 0 && floorHits[0].face.normal.y > 0.8) {
      walkTargetPos = floorHits[0].point.clone();
    }
  }
});

renderer.domElement.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  // Move Ghost Preview across floors & tabletops
  if (ghostPreviewObj) {
    const hits = raycaster.intersectObjects(homeWorldGroup.children, true);
    if (hits.length > 0) {
      ghostPreviewObj.position.copy(hits[0].point);
    }
  }

  // Drag Selected Object smoothly across surfaces
  if (isDraggingObject && selectedPlacedObj) {
    const targetPt = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(dragPlane, targetPt)) {
      selectedPlacedObj.position.x = THREE.MathUtils.clamp(targetPt.x, -8.2, 5.6);
      selectedPlacedObj.position.z = THREE.MathUtils.clamp(targetPt.z, -4.6, 16.5);
      // Smart surface height check (tabletops / window seat)
      const downRay = new THREE.Raycaster(new THREE.Vector3(selectedPlacedObj.position.x, 2.5, selectedPlacedObj.position.z), new THREE.Vector3(0, -1, 0));
      const surfHits = downRay.intersectObjects(placedObjectsGroup.children.filter(c => c !== selectedPlacedObj), true);
      if (surfHits.length > 0 && surfHits[0].point.y < 1.3) {
        selectedPlacedObj.position.y = surfHits[0].point.y;
      }
    }
  }
});

window.addEventListener('pointerup', () => {
  if (isDraggingObject) {
    isDraggingObject = false;
    if (state.mode === 'decorate') orbitControls.enabled = true;
    autoSave();
  }
});

// ==========================================
// 15. FIRST-PERSON WALK, STAIRS & KEYBOARD CONTROLS
// ==========================================
const keysPressed = {};
let yaw = 0;
let pitch = 0;
let isMouseLooking = false;

window.addEventListener('keydown', (e) => {
  if (document.activeElement.tagName === 'INPUT') return;
  keysPressed[e.key.toLowerCase()] = true;

  // H key toggles clean Photo / Screen-Recording Mode
  if (e.key.toLowerCase() === 'h') togglePhotoMode();

  // Arrow keys micro-nudge selected item in Decorate mode
  if (state.mode === 'decorate' && selectedPlacedObj) {
    const step = 0.05;
    if (e.key === 'ArrowUp') selectedPlacedObj.position.z -= step;
    if (e.key === 'ArrowDown') selectedPlacedObj.position.z += step;
    if (e.key === 'ArrowLeft') selectedPlacedObj.position.x -= step;
    if (e.key === 'ArrowRight') selectedPlacedObj.position.x += step;
  }
});
window.addEventListener('keyup', (e) => { keysPressed[e.key.toLowerCase()] = false; });

renderer.domElement.addEventListener('mousedown', (e) => {
  if ((state.mode === 'explore' || state.mode === 'mall') && e.button === 0) {
    isMouseLooking = true;
  }
});
window.addEventListener('mouseup', () => { isMouseLooking = false; });
window.addEventListener('mousemove', (e) => {
  if (isMouseLooking && (state.mode === 'explore' || state.mode === 'mall')) {
    yaw -= e.movementX * 0.0028;
    pitch = THREE.MathUtils.clamp(pitch - e.movementY * 0.0028, -1.1, 1.1);
  }
});

function updateFirstPersonMovement(dt) {
  if (state.mode !== 'explore' && state.mode !== 'mall') return;

  const speed = 4.6 * dt;
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  let moved = false;

  if (keysPressed['w'] || keysPressed['arrowup']) { camera.position.addScaledVector(forward, speed); moved = true; }
  if (keysPressed['s'] || keysPressed['arrowdown']) { camera.position.addScaledVector(forward, -speed); moved = true; }
  if (keysPressed['a'] || keysPressed['arrowleft']) { camera.position.addScaledVector(right, -speed); moved = true; }
  if (keysPressed['d'] || keysPressed['arrowright']) { camera.position.addScaledVector(right, speed); moved = true; }

  if (moved) walkTargetPos = null;

  // Click-to-walk interpolation
  if (walkTargetPos) {
    const dx = walkTargetPos.x - camera.position.x;
    const dz = walkTargetPos.z - camera.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.15) {
      camera.position.x += (dx / dist) * speed;
      camera.position.z += (dz / dist) * speed;
    } else {
      walkTargetPos = null;
    }
  }

  // Automatic Stair Climbing & Mezzanine Floor Height Detection
  if (state.mode === 'explore' && !state.noclip) {
    const cx = camera.position.x;
    const cz = camera.position.z;
    let targetEyeY = 1.72;

    // On staircase zone (x between 4.4 and 5.8, z between 0.3 and 4.7)
    if (cx > 4.3 && cx < 5.9 && cz > 0.2 && cz < 4.8) {
      const climbProgress = THREE.MathUtils.clamp((4.7 - cz) / 4.4, 0, 1);
      targetEyeY = 1.72 + climbProgress * 3.45;
    } else if (cz <= 0.5 && camera.position.y > 3.2) {
      // Upstairs Mezzanine Floor
      targetEyeY = 5.15;
    }
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetEyeY, 0.18);
  }

  // Update Current Room Badge
  updateRoomLabel();

  const euler = new THREE.Euler(pitch, yaw, 0, 'YXZ');
  camera.quaternion.setFromEuler(euler);
}

function updateRoomLabel() {
  const label = document.getElementById('current-room-label');
  if (state.mode === 'mall') { label.textContent = '🛍️ Winter Boutique Mall'; return; }
  const { x, y, z } = camera.position;
  if (z > 6.0) label.textContent = '🌸 Front Yard';
  else if (x < -6.0) label.textContent = '🌙 Balcony';
  else if (y > 3.5 && x < 1.4) label.textContent = '🛏️ Upstairs Loft Bedroom';
  else if (y > 3.5) label.textContent = '📖 Upstairs Reading Nook';
  else if (x > 1.6) label.textContent = '☕ Kitchen & Dining';
  else label.textContent = '🔥 Double-Height Living Room';
}

// ==========================================
// 16. MODE SWITCHING, CUSTOMIZATION & ATMOSPHERE
// ==========================================
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.onclick = () => switchMode(btn.dataset.mode);
});

function switchMode(newMode) {
  state.mode = newMode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === newMode));

  const bottomDock = document.getElementById('bottom-dock');
  const mallHud = document.getElementById('mall-hud');
  const toast = document.getElementById('controls-toast');

  bottomDock.classList.toggle('hidden', newMode !== 'decorate');
  mallHud.classList.toggle('hidden', newMode !== 'mall');
  if (newMode !== 'decorate') selectPlacedObject(null);

  if (newMode === 'mall') {
    homeWorldGroup.visible = false;
    mallWorldGroup.visible = true;
    orbitControls.enabled = false;
    camera.position.set(0, 1.72, 4.5);
    yaw = 0; pitch = 0;
    completeTask('task_mall');
    toast.innerHTML = '<strong>3D Mall:</strong> Walk around with WASD / Arrows • Drag mouse to look • Click display furniture to add to Cart!';
  } else {
    homeWorldGroup.visible = true;
    mallWorldGroup.visible = false;
    if (newMode === 'decorate') {
      orbitControls.enabled = true;
      orbitControls.target.set(camera.position.x, 1.2, Math.min(camera.position.z - 3, 4));
      camera.position.y = Math.max(camera.position.y, 4.5);
      toast.innerHTML = '<strong>Decorate:</strong> Drag mouse to orbit • Scroll to zoom • Click items to move/rotate/resize • Click tree branches to hang ornaments!';
    } else if (newMode === 'explore') {
      orbitControls.enabled = false;
      toast.innerHTML = '<strong>Explore:</strong> WASD / Arrows to walk • Drag mouse to look • Click floor to walk • Click lamps/doors/fireplace to interact';
    } else if (newMode === 'tour') {
      orbitControls.enabled = false;
      toast.innerHTML = '<strong>Cinematic Tour:</strong> Enjoying a relaxing glide through your front yard & dream loft...';
    }
  }
}

// Dock Tabs & Minimize
document.querySelectorAll('.dock-tab').forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll('.dock-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.dock-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  };
});
document.getElementById('collapse-dock-btn').onclick = (e) => {
  const dock = document.getElementById('bottom-dock');
  dock.classList.toggle('minimized');
  e.target.textContent = dock.classList.contains('minimized') ? '▲' : '▼';
};

// Wall Paint, Wallpaper & Flooring Customization
document.getElementById('wall-color-picker').oninput = (e) => applyRoomSurface({ wallColor: e.target.value });
document.querySelectorAll('#wallpaper-swatches .swatch-btn').forEach(btn => {
  btn.onclick = () => applyRoomSurface({ pattern: btn.dataset.pattern, wallColor: btn.style.backgroundColor });
});
document.querySelectorAll('#floor-swatches .swatch-btn').forEach(btn => {
  btn.onclick = () => applyRoomSurface({ floor: btn.dataset.floor });
});
document.getElementById('room-bright-slider').oninput = (e) => {
  const room = document.getElementById('surface-room-select').value;
  if (roomLights[room]) roomLights[room].intensity = Number(e.target.value);
};

function applyRoomSurface(updates) {
  const room = document.getElementById('surface-room-select').value;
  Object.assign(state.roomStyles[room], updates);
  const st = state.roomStyles[room];

  const wallList = roomMeshes[room + 'Walls'];
  if (wallList) {
    const tex = st.pattern === 'solid' ? null : makeCanvasTexture(st.pattern, st.wallColor);
    wallList.forEach(w => {
      w.material.color.set(st.wallColor);
      w.material.map = tex;
      w.material.needsUpdate = true;
    });
  }
  const floorMesh = roomMeshes[room + 'Floor'];
  if (floorMesh && updates.floor) {
    const fColors = { oak: '#c79b6e', herringbone: '#cfa378', walnut: '#785238', checker: '#ede5da', carpet: '#f2eae0' };
    floorMesh.material.map = makeCanvasTexture(st.floor, fColors[st.floor] || '#c79b6e');
    floorMesh.material.needsUpdate = true;
  }
  completeTask('task_paint');
  autoSave();
}

// Christmas & Yard Serial Light Controls
document.getElementById('toggle-yard-lights-btn').onclick = () => {
  state.yardLightsOn = !state.yardLightsOn;
  yardTreeLights.forEach(l => l.visible = state.yardLightsOn);
  yardTreeSerialBulbs.forEach(b => b.material.emissiveIntensity = state.yardLightsOn ? 1.8 : 0.05);
  if (state.yardLightsOn) completeTask('task_lights');
};
document.getElementById('twinkle-mode-btn').onclick = (e) => {
  state.twinkleMode = !state.twinkleMode;
  e.target.textContent = state.twinkleMode ? '💫 Serial Lights: Gentle Twinkle' : '✨ Serial Lights: Steady Glow';
};
document.querySelectorAll('.orn-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.orn-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.selectedOrnamentColor = btn.dataset.orn;
  };
});
document.getElementById('pack-xmas-btn').onclick = () => {
  placedObjectsGroup.children.forEach(obj => {
    const meta = CATALOG_ITEMS.find(c => c.id === obj.userData.placedData?.itemId);
    if (meta && (meta.category === 'tree' || meta.category === 'lights' || meta.theme === 'maximal' || meta.theme === 'pastel')) {
      obj.visible = false;
    }
  });
};
document.getElementById('unpack-xmas-btn').onclick = () => {
  placedObjectsGroup.children.forEach(obj => { obj.visible = true; });
};

// Time of Day, Weather & Exterior Switchers
document.getElementById('time-select').onchange = (e) => {
  state.timeOfDay = e.target.value;
  const palettes = {
    morning: { bg: '#c9d9e6', sun: '#ffe8c2', int: 1.35 },
    golden: { bg: '#6e5244', sun: '#ffc785', int: 1.15 },
    dusk: { bg: '#382a33', sun: '#e09b78', int: 0.65 },
    night: { bg: '#18141c', sun: '#7c8db5', int: 0.32 }
  };
  const p = palettes[state.timeOfDay];
  scene.background.set(p.bg);
  scene.fog.color.set(p.bg);
  sunLight.color.set(p.sun);
  sunLight.intensity = p.int;
};
document.getElementById('weather-select').onchange = (e) => {
  state.weather = e.target.value;
  weatherParticles.visible = state.weather !== 'clear';
  weatherMat.color.set(state.weather === 'rain' ? '#b8d0e8' : '#fffaf2');
};
document.getElementById('exterior-select').onchange = (e) => {
  state.exterior = e.target.value;
  buildExteriorScenery();
};

document.getElementById('noclip-btn').onclick = (e) => {
  state.noclip = !state.noclip;
  e.target.textContent = state.noclip ? '🕊️ Fly: On' : '🕊️ Fly: Off';
  e.target.classList.toggle('active', state.noclip);
};
document.getElementById('kitchen-wall-btn').onclick = (e) => {
  state.kitchenWallClosed = !state.kitchenWallClosed;
  kitchenPartitionWall.visible = state.kitchenWallClosed;
  e.target.textContent = state.kitchenWallClosed ? '🧱 Kitchen Wall: Closed' : '🧱 Kitchen Wall: Open';
};

// Cozy Web Audio Ambient Generator (Crackling Fire + Gentle Music Box)
let audioCtx = null;
let audioInterval = null;
document.getElementById('audio-btn').onclick = (e) => {
  state.audioOn = !state.audioOn;
  e.target.textContent = state.audioOn ? '🎵 Audio: On' : '🎵 Audio: Off';
  e.target.classList.toggle('active', state.audioOn);
  if (state.audioOn) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 783.99];
    let step = 0;
    audioInterval = setInterval(() => {
      if (!state.audioOn) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[step % notes.length];
      gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.15);
      step++;
    }, 950);
  } else if (audioInterval) {
    clearInterval(audioInterval);
  }
};

// Mall Cart Checkout
function updateMallCartUI() {
  document.getElementById('mall-cart-count').textContent = state.mallCart.length;
  const total = state.mallCart.reduce((s, i) => s + i.price, 0);
  document.getElementById('mall-cart-total').textContent = `$${total}`;
}
document.getElementById('mall-checkout-btn').onclick = () => {
  if (state.mallCart.length === 0) return;
  const total = state.mallCart.reduce((s, i) => s + i.price, 0);
  if (!state.unlimitedBudget && state.budget < total) {
    alert('Not enough budget for all cart items! Toggle Unlimited Budget (∞) or remove an item.');
    return;
  }
  state.mallCart.forEach(item => buyItem(item, 0, false));
  state.mallCart = [];
  updateMallCartUI();
  switchMode('decorate');
};
document.getElementById('return-home-btn').onclick = () => switchMode('explore');

// Unlimited Budget, Tasks, Save Slots & Photo Mode
unlimitedToggle.onclick = () => {
  state.unlimitedBudget = !state.unlimitedBudget;
  updateBudgetUI();
};

function renderTasksList() {
  const list = document.getElementById('tasks-list');
  list.innerHTML = '';
  state.tasks.forEach(t => {
    const row = document.createElement('div');
    row.className = 'task-row';
    row.innerHTML = `<span>${t.done ? '✅' : '⬜'} ${t.title}</span><strong>+$${t.reward}</strong>`;
    list.appendChild(row);
  });
}
document.getElementById('tasks-btn').onclick = () => { renderTasksList(); document.getElementById('tasks-modal').classList.remove('hidden'); };
document.getElementById('close-tasks-btn').onclick = () => document.getElementById('tasks-modal').classList.add('hidden');

// Multi-Slot Saving & JSON Export
function serializeWorld() {
  const placed = placedObjectsGroup.children
    .filter(c => c.userData.placedData)
    .map(c => ({
      ...c.userData.placedData,
      x: c.position.x, y: c.position.y, z: c.position.z,
      rotY: c.rotation.y, tiltX: c.rotation.x, scale: c.scale.x
    }));
  return JSON.stringify({ budget: state.budget, unlimitedBudget: state.unlimitedBudget, inventory: state.inventory, placed, roomStyles: state.roomStyles });
}

function loadSerializedWorld(jsonStr) {
  if (!jsonStr) return;
  const data = JSON.parse(jsonStr);
  state.budget = data.budget ?? 15000;
  state.unlimitedBudget = !!data.unlimitedBudget;
  state.inventory = data.inventory || [];
  updateBudgetUI();
  renderInventory();

  while (placedObjectsGroup.children.length) placedObjectsGroup.remove(placedObjectsGroup.children[0]);
  (data.placed || []).forEach(p => {
    const meta = CATALOG_ITEMS.find(c => c.id === p.itemId);
    if (!meta) return;
    const mesh = createItemMesh(p.itemId, meta.swatches[p.swatchIdx]?.color || '#fff');
    mesh.position.set(p.x, p.y, p.z);
    mesh.rotation.set(p.tiltX || 0, p.rotY || 0, 0);
    mesh.scale.setScalar(p.scale || 1);
    mesh.userData.placedData = { uid: p.uid, itemId: p.itemId, swatchIdx: p.swatchIdx, isOn: p.isOn !== false, ornaments: [] };
    placedObjectsGroup.add(mesh);
  });
}

function autoSave() {
  localStorage.setItem('dream_loft_autosave', serializeWorld());
}

function pushUndoState() {
  undoStack.push(serializeWorld());
  if (undoStack.length > 20) undoStack.shift();
}

document.getElementById('save-btn').onclick = () => {
  const slotsList = document.getElementById('save-slots-list');
  slotsList.innerHTML = '';
  for (let s = 1; s <= 3; s++) {
    const exists = !!localStorage.getItem('dream_loft_slot_' + s);
    const row = document.createElement('div');
    row.className = 'task-row';
    row.innerHTML = `
      <span>Design Slot #${s} (${exists ? 'Saved' : 'Empty'})</span>
      <div>
        <button class="slot-save">Save Here</button>
        <button class="slot-load">Load</button>
      </div>
    `;
    row.querySelector('.slot-save').onclick = () => { localStorage.setItem('dream_loft_slot_' + s, serializeWorld()); document.getElementById('save-btn').click(); };
    row.querySelector('.slot-load').onclick = () => { loadSerializedWorld(localStorage.getItem('dream_loft_slot_' + s)); document.getElementById('save-modal').classList.add('hidden'); };
    slotsList.appendChild(row);
  }
  document.getElementById('save-modal').classList.remove('hidden');
};
document.getElementById('close-save-btn').onclick = () => document.getElementById('save-modal').classList.add('hidden');

document.getElementById('export-json-btn').onclick = () => {
  const blob = new Blob([serializeWorld()], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'my-dream-loft-backup.json';
  a.click();
};
document.getElementById('import-json-input').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => loadSerializedWorld(reader.result);
  reader.readAsText(file);
};
document.getElementById('reset-apt-btn').onclick = () => {
  if (confirm('Reset your loft back to its empty starting state?')) {
    localStorage.removeItem('dream_loft_autosave');
    location.reload();
  }
};

// Clean Photo / Screen Recording Hide-UI Mode
function togglePhotoMode() {
  const isHidden = document.getElementById('top-hud').classList.toggle('hidden');
  document.getElementById('env-strip').classList.toggle('hidden', isHidden);
  document.getElementById('controls-toast').classList.toggle('hidden', isHidden);
  if (isHidden) {
    document.getElementById('bottom-dock').classList.add('hidden');
    document.getElementById('object-inspector').classList.add('hidden');
    document.getElementById('restore-ui-btn').classList.remove('hidden');
  } else {
    if (state.mode === 'decorate') document.getElementById('bottom-dock').classList.remove('hidden');
    document.getElementById('restore-ui-btn').classList.add('hidden');
  }
}
document.getElementById('photo-mode-btn').onclick = togglePhotoMode;
document.getElementById('restore-ui-btn').onclick = togglePhotoMode;

// Filter Listeners
['catalog-search', 'theme-filter', 'category-filter'].forEach(id => {
  document.getElementById(id).oninput = renderCatalog;
});
document.getElementById('wishlist-filter-btn').onclick = (e) => {
  e.target.classList.toggle('active');
  renderCatalog();
};

// ==========================================
// 17. ANIMATION LOOP & INITIALIZATION
// ==========================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);
  const elapsed = clock.getElapsedTime();

  // Twinkle Yard Tree Serial Lights gently
  if (state.yardLightsOn && state.twinkleMode) {
    yardTreeSerialBulbs.forEach(b => {
      b.material.emissiveIntensity = 1.35 + Math.sin(elapsed * 2.8 + b.userData.phase) * 0.55;
    });
  }

  // Flicker Fireplace Flames & Warm Light
  if (fireplaceFlameLight && fireplaceFlameLight.visible) {
    fireplaceFlameLight.intensity = 1.45 + Math.sin(elapsed * 9) * 0.22;
    fireplaceFlames.forEach(f => {
      f.scale.y = 0.85 + Math.sin(elapsed * 11 + f.userData.offset) * 0.25;
    });
  }

  // Gentle Falling Snow or Rain Outside
  if (weatherParticles.visible) {
    const pos = weatherGeo.attributes.position.array;
    const fallSpeed = state.weather === 'rain' ? 7.5 : 1.1;
    for (let i = 0; i < weatherCount; i++) {
      pos[i * 3 + 1] -= fallSpeed * dt;
      if (state.weather === 'snow') pos[i * 3] += Math.sin(elapsed + i) * 0.15 * dt;
      if (pos[i * 3 + 1] < 0) pos[i * 3 + 1] = 14;
    }
    weatherGeo.attributes.position.needsUpdate = true;
  }

  // Cinematic Tour Smooth Camera Glide
  if (state.mode === 'tour') {
    const angle = elapsed * 0.18;
    camera.position.set(Math.sin(angle) * 6.5, 2.6 + Math.sin(elapsed * 0.4) * 0.6, 5.5 + Math.cos(angle) * 6.5);
    camera.lookAt(-1.5, 1.6, -2.5);
  } else if (state.mode === 'decorate') {
    orbitControls.update();
  } else {
    updateFirstPersonMovement(dt);
  }

  // Rotate 3D Item Preview if open
  if (!previewModal.classList.contains('hidden') && pMesh) {
    pMesh.rotation.y += dt * 0.9;
    pRenderer.render(pScene, pCamera);
  }

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Boot Up World
buildFrontYard();
buildDuplexLoft();
buildExteriorScenery();
buildBoutiqueMall();
renderCatalog();
renderInventory();
updateBudgetUI();

const saved = localStorage.getItem('dream_loft_autosave');
if (saved) loadSerializedWorld(saved);

setTimeout(() => {
  document.getElementById('loader-fill').style.width = '100%';
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    loader.style.opacity = '0';
    setTimeout(() => loader.classList.add('hidden'), 600);
  }, 350);
}, 400);

animate();