// Asset paths manifest for The Letter 2027
const FALLING_ASSETS = [
  "assets/falling/petal-01.png",
  "assets/falling/petal-02.png",
  "assets/falling/petal-03.png",
  "assets/falling/petal-04.png",
  "assets/falling/petal-05.png",
  "assets/falling/petal-06.png",
  "assets/falling/petal-07.png",
  "assets/falling/petal-08.png"
];

const DEFAULT_BG_AUDIO = "assets/audio/wave-to-earth-love.m4a";

const WRAPPER_STYLES = [
  {
    id: "classic",
    name: "Klasik",
    back: "assets/wrappers/classic-back.png",
    front: "assets/wrappers/classic-front.png",
    height: 248
  },
  {
    id: "korean",
    name: "Korea Blush",
    back: "assets/wrappers/korean-back.webp",
    front: "assets/wrappers/korean-front.webp",
    height: 258
  },
  {
    id: "burgundy",
    name: "Burgundy Renda",
    back: "assets/wrappers/burgundy-back.webp",
    front: "assets/wrappers/burgundy-front.webp",
    height: 256
  },
  {
    id: "noir",
    name: "Hitam Emas",
    back: "assets/wrappers/noir-back.webp",
    front: "assets/wrappers/noir-front.webp",
    height: 256
  },
  {
    id: "sage",
    name: "Sage Linen",
    back: "assets/wrappers/sage-back.webp",
    front: "assets/wrappers/sage-front.webp",
    height: 256
  },
  {
    id: "lilac",
    name: "Lavender Mist",
    back: "assets/wrappers/lilac-back.webp",
    front: "assets/wrappers/lilac-front.webp",
    height: 256
  }
];

const FLOWERS = [
  {
    id: "casablanca_pink",
    name: "Lily Casablanca Pink",
    cat: "main",
    src: "assets/flowers/lily-casablanca-pink.png",
    meaning: "Cinta yang hangat, lembut, dan kekaguman mendalam untukmu."
  },
  {
    id: "whitelily",
    name: "Lily Putih",
    cat: "main",
    src: "assets/flowers/lily-putih.png",
    meaning: "Ketulusan hati dan awal baru yang indah di 2027."
  },
  {
    id: "pinkrose",
    name: "Mawar Pink",
    cat: "main",
    src: "assets/flowers/mawar-pink.png",
    meaning: "Rasa sayang yang manis dan syukur karena memilikimu."
  },
  {
    id: "peony",
    name: "Peony Peach",
    cat: "main",
    src: "assets/flowers/peony-peach.png",
    meaning: "Kehangatan di setiap hal kecil yang kita jalani bersama."
  },
  {
    id: "tulip_pink",
    name: "Tulip Pink",
    cat: "main",
    src: "assets/flowers/tulip-pink.webp",
    meaning: "Kasih sayang tulus yang selalu tumbuh di antara kita."
  },
  {
    id: "hydrangea",
    name: "Hydrangea",
    cat: "main",
    src: "assets/flowers/hydrangea.webp",
    meaning: "Rasa syukur penuh karena selalu merasa dimengerti olehmu."
  },
  {
    id: "redrose",
    name: "Mawar Merah",
    cat: "main",
    src: "assets/flowers/mawar-merah.png",
    meaning: "Cinta yang dalam, komitmen, dan keromantisan klasik yang tak lekang waktu."
  },
  {
    id: "sunflower",
    name: "Bunga Matahari",
    cat: "main",
    src: "assets/flowers/bunga-matahari.png",
    meaning: "Kesetiaan, keceriaan, dan energi hangat yang selalu membuat hariku cerah."
  },
  {
    id: "orchid",
    name: "Anggrek Putih",
    cat: "main",
    src: "assets/flowers/anggrek-putih.png",
    meaning: "Keanggunan, ketahanan cinta, dan kekaguman tulus untuk sosok yang langka."
  },
  {
    id: "carnation",
    name: "Anyelir Pink",
    cat: "main",
    src: "assets/flowers/anyelir-pink.png",
    meaning: "Kasih sayang yang abadi dan janji bahwa aku tidak akan pernah melupakanmu."
  },
  {
    id: "callalily",
    name: "Calla Lily",
    cat: "main",
    src: "assets/flowers/calla-lily.png",
    meaning: "Kemurnian, keindahan yang tenang, dan kesetiaan di babak baru bersama."
  },
  {
    id: "gerbera",
    name: "Gerbera Coral",
    cat: "main",
    src: "assets/flowers/gerbera-coral.png",
    meaning: "Senyum yang tulus, kebahagiaan ringan, dan rasa nyaman di dekatmu."
  },
  {
    id: "lavender",
    name: "Lavender",
    cat: "filler",
    src: "assets/flowers/lavender.png",
    meaning: "Rasa tenang setiap kali mendengar ceritamu."
  },
  {
    id: "daisy",
    name: "Chamomile Daisy",
    cat: "filler",
    src: "assets/flowers/chamomile-daisy.png",
    meaning: "Doa agar harimu selalu cerah dan ringan."
  },
  {
    id: "babysbreath",
    name: "Baby's Breath",
    cat: "filler",
    src: "assets/flowers/babys-breath.webp",
    meaning: "Cinta murni yang abadi dan selalu menemani di setiap langkah."
  },
  {
    id: "eucalyptus",
    name: "Eucalyptus",
    cat: "filler",
    src: "assets/flowers/eucalyptus.webp",
    meaning: "Kesegaran, keteduhan, dan ruang pulang yang menenangkan."
  },
  {
    id: "fern",
    name: "Pakis Hijau",
    cat: "filler",
    src: "assets/flowers/pakis-hijau.webp",
    meaning: "Keanggunan alami, ketulusan, dan perlindungan yang lembut."
  },
  {
    id: "olive",
    name: "Daun Zaitun",
    cat: "filler",
    src: "assets/flowers/daun-zaitun.webp",
    meaning: "Kedamaian, kesetiaan, dan harapan tenang di masa depan."
  },
  {
    id: "pampas",
    name: "Pampas Emas",
    cat: "filler",
    src: "assets/flowers/pampas-emas.webp",
    meaning: "Kehangatan senja, kelembutan, dan keindahan yang menenangkan."
  },
  {
    id: "berry",
    name: "Berry Merah",
    cat: "filler",
    src: "assets/flowers/berry-merah.webp",
    meaning: "Semangat cinta, keberuntungan, dan manisnya kebersamaan."
  }
];

const BOUQUET_PRESETS = {
  klasik: {
    wrapperStyle: "classic",
    stems: [
      { uid: 101, flowerId: "eucalyptus", x: -56, y: -56, rot: -26, scale: 0.96, z: 3, flipX: false },
      { uid: 102, flowerId: "eucalyptus", x: 56, y: -56, rot: 26, scale: 0.96, z: 3, flipX: true },
      { uid: 103, flowerId: "babysbreath", x: -34, y: -64, rot: -14, scale: 0.92, z: 5, flipX: false },
      { uid: 104, flowerId: "whitelily", x: -30, y: -44, rot: -16, scale: 0.90, z: 9, flipX: false },
      { uid: 105, flowerId: "casablanca_pink", x: 0, y: -52, rot: 0, scale: 1.00, z: 14, flipX: false },
      { uid: 106, flowerId: "pinkrose", x: 34, y: -46, rot: 18, scale: 0.88, z: 11, flipX: false },
      { uid: 107, flowerId: "peony", x: 46, y: -26, rot: 28, scale: 0.82, z: 7, flipX: true }
    ]
  },
  korean_lush: {
    wrapperStyle: "korean",
    stems: [
      { uid: 201, flowerId: "babysbreath", x: -48, y: -66, rot: -18, scale: 0.96, z: 4, flipX: false },
      { uid: 202, flowerId: "babysbreath", x: 48, y: -66, rot: 18, scale: 0.96, z: 4, flipX: true },
      { uid: 203, flowerId: "hydrangea", x: -26, y: -50, rot: -12, scale: 0.94, z: 8, flipX: false },
      { uid: 204, flowerId: "tulip_pink", x: 30, y: -58, rot: 16, scale: 0.94, z: 10, flipX: false },
      { uid: 205, flowerId: "casablanca_pink", x: 2, y: -48, rot: -2, scale: 0.98, z: 14, flipX: false },
      { uid: 206, flowerId: "tulip_pink", x: -42, y: -40, rot: -26, scale: 0.86, z: 11, flipX: true },
      { uid: 207, flowerId: "pinkrose", x: 42, y: -32, rot: 24, scale: 0.84, z: 12, flipX: false }
    ]
  },
  burgundy_royal: {
    wrapperStyle: "burgundy",
    stems: [
      { uid: 301, flowerId: "eucalyptus", x: -44, y: -62, rot: -20, scale: 0.98, z: 3, flipX: false },
      { uid: 302, flowerId: "eucalyptus", x: 44, y: -62, rot: 20, scale: 0.98, z: 3, flipX: true },
      { uid: 303, flowerId: "lavender", x: -24, y: -66, rot: -10, scale: 0.92, z: 6, flipX: false },
      { uid: 304, flowerId: "lavender", x: 24, y: -66, rot: 10, scale: 0.92, z: 6, flipX: true },
      { uid: 305, flowerId: "whitelily", x: -26, y: -44, rot: -14, scale: 0.92, z: 10, flipX: false },
      { uid: 306, flowerId: "casablanca_pink", x: 4, y: -52, rot: 2, scale: 1.00, z: 15, flipX: false },
      { uid: 307, flowerId: "hydrangea", x: 28, y: -38, rot: 14, scale: 0.86, z: 12, flipX: false },
      { uid: 308, flowerId: "pinkrose", x: -4, y: -28, rot: -6, scale: 0.84, z: 17, flipX: true }
    ]
  },
  noir_glam: {
    wrapperStyle: "noir",
    stems: [
      { uid: 401, flowerId: "pampas", x: -52, y: -64, rot: -22, scale: 0.98, z: 3, flipX: false },
      { uid: 402, flowerId: "pampas", x: 52, y: -64, rot: 22, scale: 0.98, z: 3, flipX: true },
      { uid: 403, flowerId: "berry", x: -34, y: -52, rot: -16, scale: 0.88, z: 6, flipX: false },
      { uid: 404, flowerId: "berry", x: 34, y: -52, rot: 16, scale: 0.88, z: 6, flipX: true },
      { uid: 405, flowerId: "whitelily", x: -24, y: -46, rot: -12, scale: 0.92, z: 10, flipX: false },
      { uid: 406, flowerId: "redrose", x: 0, y: -48, rot: 0, scale: 1.00, z: 14, flipX: false },
      { uid: 407, flowerId: "redrose", x: 28, y: -38, rot: 16, scale: 0.90, z: 12, flipX: true }
    ]
  },
  sage_garden: {
    wrapperStyle: "sage",
    stems: [
      { uid: 501, flowerId: "fern", x: -56, y: -58, rot: -24, scale: 0.98, z: 3, flipX: false },
      { uid: 502, flowerId: "fern", x: 56, y: -58, rot: 24, scale: 0.98, z: 3, flipX: true },
      { uid: 503, flowerId: "olive", x: -34, y: -64, rot: -14, scale: 0.94, z: 5, flipX: false },
      { uid: 504, flowerId: "olive", x: 34, y: -64, rot: 14, scale: 0.94, z: 5, flipX: true },
      { uid: 505, flowerId: "whitelily", x: -18, y: -48, rot: -10, scale: 0.94, z: 10, flipX: false },
      { uid: 506, flowerId: "daisy", x: 24, y: -52, rot: 14, scale: 0.88, z: 9, flipX: false },
      { uid: 507, flowerId: "pinkrose", x: 4, y: -36, rot: 4, scale: 0.92, z: 14, flipX: false }
    ]
  },
  lilac_dream: {
    wrapperStyle: "lilac",
    stems: [
      { uid: 601, flowerId: "lavender", x: -52, y: -64, rot: -22, scale: 0.96, z: 3, flipX: false },
      { uid: 602, flowerId: "lavender", x: 52, y: -64, rot: 22, scale: 0.96, z: 3, flipX: true },
      { uid: 603, flowerId: "babysbreath", x: -30, y: -66, rot: -12, scale: 0.92, z: 5, flipX: false },
      { uid: 604, flowerId: "babysbreath", x: 30, y: -66, rot: 12, scale: 0.92, z: 5, flipX: true },
      { uid: 605, flowerId: "hydrangea", x: -24, y: -46, rot: -12, scale: 0.94, z: 9, flipX: false },
      { uid: 606, flowerId: "orchid", x: 2, y: -52, rot: 2, scale: 0.98, z: 14, flipX: false },
      { uid: 607, flowerId: "tulip_pink", x: 32, y: -44, rot: 18, scale: 0.90, z: 12, flipX: false }
    ]
  }
};

const OPENER_ASSETS = {
  boxBase: "assets/openers/box-base.webp",
  boxLid: "assets/openers/box-lid.webp",
  parcel: "assets/openers/parcel.webp",
  shipBase: "assets/openers/ship-base.webp",
  shipLid: "assets/openers/ship-lid.webp",
  suitcase: "assets/openers/suitcase-base.webp",
  suitcaseBase: "assets/openers/suitcase-base.webp",
  suitcaseLid: "assets/openers/suitcase-lid.webp?v=12.10",
  bottle: "assets/openers/bottle.webp",
  bottleBody: "assets/openers/bottle-body.webp",
  bottleCork: "assets/openers/bottle-cork.webp",
  bottleScroll: "assets/openers/bottle-scroll.webp",
  diary: "assets/openers/diary-cover.webp",
  diaryCover: "assets/openers/diary-cover.webp",
  diaryOpen: "assets/openers/diary-open.webp",
  cassette: "assets/openers/cassette-body.webp",
  cassetteBody: "assets/openers/cassette-body.webp",
  locket: "assets/openers/locket-closed.webp",
  locketClosed: "assets/openers/locket-closed.webp",
  locketOpen: "assets/openers/locket-open.webp",
};
