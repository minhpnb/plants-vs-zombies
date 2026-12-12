export const GRID = {
  LANES: 5,
  ROWS: 9,
  TILE_SIZE: 1.15,
};

// Derived world bounds for the longer 5x9 lawn centered at (0, 0, 0)
export const LAWN_WIDTH = GRID.LANES * GRID.TILE_SIZE; // 5.75
export const LAWN_DEPTH = GRID.ROWS * GRID.TILE_SIZE;  // 10.35
export const SPAWN_Z = -LAWN_DEPTH / 2 - 1.1;          // Top edge (road) where zombies appear
export const MOWER_Z = LAWN_DEPTH / 2 + 0.62;          // Bottom edge where lawnmowers park
export const HOUSE_BREACH_Z = LAWN_DEPTH / 2 + 1.18;   // Game over threshold if mower already gone

export function laneToX(lane) {
  return (lane - (GRID.LANES - 1) / 2) * GRID.TILE_SIZE;
}

export function rowToZ(row) {
  return (row - (GRID.ROWS - 1) / 2) * GRID.TILE_SIZE;
}

export function worldToGrid(x, z) {
  const lane = Math.round(x / GRID.TILE_SIZE + (GRID.LANES - 1) / 2);
  const row = Math.round(z / GRID.TILE_SIZE + (GRID.ROWS - 1) / 2);
  if (lane < 0 || lane >= GRID.LANES || row < 0 || row >= GRID.ROWS) {
    return null;
  }
  return { lane, row };
}

export const ECONOMY = {
  SUN_VALUE: 25,
  SKY_SUN_FIRST_DELAY: 2.0,
  SKY_SUN_INTERVAL: 5.0,
  SUN_LIFETIME: 12.0,
};

export const PLANT_TYPES = {
  sunflower: {
    id: 'sunflower',
    name: 'နေကြာ',
    cost: 50,
    hp: 150,
    cooldown: 4.2,
    firstSunDelay: 4.8,
    sunInterval: 9.8,
    color: '#fbbf24',
    accent: '#92400e',
    tip: 'နေရောင် +25 ထုတ်ပေးသည်',
  },
  peashooter: {
    id: 'peashooter',
    name: 'ပဲပစ်ပင်',
    cost: 100,
    hp: 150,
    cooldown: 4.2,
    fireRate: 1.3,
    damage: 20,
    peaSpeed: 7.6,
    color: '#4ade80',
    accent: '#15803d',
    tip: 'လမ်းကြောင်းတစ်လျှောက် ပဲစေ့ပစ်သည်',
  },
  wallnut: {
    id: 'wallnut',
    name: 'သစ်ကြား',
    cost: 50,
    hp: 1000,
    cooldown: 9.5,
    color: '#d97706',
    accent: '#78350f',
    tip: 'ဇွန်ဘီများကို တားဆီးပေးသည်',
  },
  snowpea: {
    id: 'snowpea',
    name: 'ရေခဲပဲ',
    cost: 175,
    hp: 150,
    cooldown: 5.2,
    fireRate: 1.3,
    damage: 20,
    peaSpeed: 7.6,
    chillDuration: 4.5,
    chillFactor: 0.45,
    color: '#38bdf8',
    accent: '#0369a1',
    tip: 'ဇွန်ဘီများကို အေးခဲနှေးစေသည်',
  },
  cherrybomb: {
    id: 'cherrybomb',
    name: 'ချယ်ရီဗုံး',
    cost: 150,
    hp: 9999,
    cooldown: 13.0,
    fuseTime: 0.82,
    damage: 1800,
    radius: GRID.TILE_SIZE * 1.65,
    color: '#ef4444',
    accent: '#7f1d1d',
    tip: '3×3 ဧရိယာ ဗုံးခွဲတိုက်ခိုက်သည်!',
  },
};

export const PLANT_ORDER = ['sunflower', 'peashooter', 'wallnut', 'snowpea', 'cherrybomb'];

export const ZOMBIE_TYPES = {
  basic: {
    id: 'basic',
    name: 'ဇွန်ဘီ',
    hp: 100,
    armorHp: 0,
    armorType: null,
    speed: 0.39,
    biteDamage: 18,
    biteInterval: 0.54,
    scale: 1.0,
  },
  flag: {
    id: 'flag',
    name: 'အလံကိုင်ဇွန်ဘီ',
    hp: 120,
    armorHp: 0,
    armorType: null,
    speed: 0.47,
    biteDamage: 18,
    biteInterval: 0.52,
    scale: 1.04,
  },
  cone: {
    id: 'cone',
    name: 'ကတော့ဆောင်းဇွန်ဘီ',
    hp: 100,
    armorHp: 130,
    armorType: 'cone',
    speed: 0.38,
    biteDamage: 18,
    biteInterval: 0.54,
    scale: 1.02,
  },
  bucket: {
    id: 'bucket',
    name: 'ပုံးဆောင်းဇွန်ဘီ',
    hp: 100,
    armorHp: 250,
    armorType: 'bucket',
    speed: 0.36,
    biteDamage: 20,
    biteInterval: 0.54,
    scale: 1.05,
  },
};

const frontLawnEvents = [
  { time: 1.0, banner: 'ဇွန်ဘီများ ရောက်လာပြီ!', sub: 'နေကြာနှင့် ပဲပစ်ပင်များ အရင်စိုက်ပါ', style: 'info' },
  { time: 5.5, type: 'basic' },
  { time: 14.0, type: 'basic' },

  { time: 22.0, type: 'basic' },
  { time: 26.5, type: 'cone' },
  { time: 33.0, type: 'basic' },
  { time: 36.5, type: 'cone' },

  { time: 43.5, type: 'basic' },
  { time: 46.5, type: 'cone' },
  { time: 51.0, type: 'bucket' },
  { time: 54.0, type: 'basic' },

  { time: 60.0, banner: 'ဇွန်ဘီအုပ်စုကြီး ချီတက်လာနေပြီ!', style: 'warning', sound: 'wave' },
  { time: 63.0, banner: 'နောက်ဆုံးလှိုင်း!', style: 'danger' },
  { time: 63.3, type: 'flag', forcedLane: 2 },
  { time: 64.1, type: 'cone', forcedLane: 0 },
  { time: 64.9, type: 'basic', forcedLane: 4 },
  { time: 65.8, type: 'bucket', forcedLane: 1 },
  { time: 66.8, type: 'cone', forcedLane: 3 },
];

// Start on the outside lanes, then bring pairs closer together as the sun sets.
const sunsetEvents = [
  { time: 1, banner: 'နေဝင်ချိန် မြက်ခင်း', sub: 'အစွန်ဆုံးလမ်းနှစ်ခုကို အရင်ကာကွယ်ပါ', style: 'info' },
  { time: 8, type: 'basic', forcedLane: 0 },
  { time: 10, type: 'basic', forcedLane: 4 },
  { time: 20, type: 'basic', forcedLane: 1 },
  { time: 22, type: 'basic', forcedLane: 3 },
  { time: 30, type: 'cone', forcedLane: 2 },
  { time: 36, type: 'basic', forcedLane: 0 },
  { time: 37, type: 'cone', forcedLane: 4 },
  { time: 46, type: 'cone', forcedLane: 1 },
  { time: 47, type: 'basic', forcedLane: 3 },
  { time: 55, type: 'bucket', forcedLane: 2 },
  { time: 56, type: 'basic', forcedLane: 1 },
  { time: 64, type: 'cone', forcedLane: 3 },
  { time: 65, type: 'basic', forcedLane: 0 },

  { time: 73, banner: 'လမ်းငါးခုလုံးကို ကာကွယ်ပါ!', style: 'warning', sound: 'wave' },
  { time: 77, banner: 'နောက်ဆုံးလှိုင်း!', style: 'danger' },
  { time: 77, type: 'flag', forcedLane: 2 },
  { time: 78, type: 'bucket', forcedLane: 0 },
  { time: 79, type: 'cone', forcedLane: 4 },
  { time: 81, type: 'basic', forcedLane: 1 },
  { time: 82, type: 'bucket', forcedLane: 3 },
  { time: 84, type: 'cone', forcedLane: 2 },
  { time: 85, type: 'basic', forcedLane: 4 },
];

export const LEVELS = [
  {
    label: 'အဆင့် ၁',
    startingSun: 175,
    sky: 0x7dd3fc, fog: 0x8fd8f8, sunlight: 0xfff4d6, sunPosition: [8, 15.5, 8],
    events: frontLawnEvents,
  },
  {
    label: 'အဆင့် ၂',
    startingSun: 225,
    sky: 0xffbb91, fog: 0xffc6ac, sunlight: 0xffae75, sunPosition: [-10, 9, 6],
    events: sunsetEvents,
  },
].map((level) => ({
  ...level,
  totalZombies: level.events.filter((event) => event.type).length,
  spawnDuration: Math.ceil(level.events.at(-1).time),
}));
