// Main application logic for The Letter 2027
// Flag set to true automatically inside exported recipient-only HTML
const RECIPIENT_LOCKED = false;

const RECIPIENT_PAGES = ["envelope", "puzzle", "letter", "scratch", "counter", "bouquet"];

/* BAKED_DATA_START */
const DEFAULT_DATA = {
  theme: "burgundy",
  wrapperStyle: "korean",
  bouquetCardStyle: "cream",
  bouquetNote: "Setiap tangkai ini dirangkai khusus untukmu. Simpan hangatnya sampai kita bertemu ya ♡",
  ldrMode: true,
  openerStyle: "envelope",
  letterStyle: "lined",
  pinEnabled: false,
  pinCode: "1001",
  pinHint: "Tanggal spesial kita (4 angka)",
  startDate: "2025-01-01",
  recipient: "My Love",
  sender: "Yours always, Aku",
  meetDate: "2027-01-10",
  meetLabel: "10 & 11 Januari 2027",
  letterTitle: "Untukmu, Sampai 10 Januari Nanti",
  letterBody:
    "Di penghujung tahun ini, aku ingin menulis sedikit lebih panjang untukmu—bukan karena ada hal besar yang mendesak, melainkan karena ada begitu banyak hal kecil tentangmu yang selalu ingin aku simpan baik-baik.\n\nMenjalani hubungan jarak jauh tidak selalu mudah. Ada hari-hari ketika layar ponsel terasa terlalu dingin, ketika aku cuma ingin duduk di sebelahmu tanpa perlu banyak bicara, atau sekadar menggenggam tanganmu setelah hari yang melelahkan.\n\nTerima kasih sudah memilih untuk tetap bertahan. Terima kasih untuk setiap pesan singkat di sela kesibukan, setiap panggilan larut malam yang membuatku tenang, dan setiap tawa kecil yang selalu berhasil mengubah hariku menjadi lebih ringan.\n\nKalau nanti kamu membaca surat ini pelan-pelan sambil mendengarkan lagunya, aku harap kamu bisa merasakan betapa berharganya dirimu bagiku—bahkan ketika kita masih dipisahkan oleh jarak dan peta.\n\nSelamat menyambut tahun 2027, sayang. Sebentar lagi kita tidak perlu lagi menghitung berapa jauh jarak di antara kita—hanya menghitung mundur menuju 10 dan 11 Januari. Aku sudah tidak sabar melihat senyummu langsung, mendengar ceritamu tanpa jeda sinyal, dan memelukmu selama yang kita mau.",
  psNote: "P.S. Simpan semua cerita dan pelukanmu untuk tanggal 10 & 11 Januari nanti ya. Aku sudah menyiapkan hari itu khusus untuk kita berdua!",
  counterQuote: "“Jarak cuma sementara—sebentar lagi semua rindu ini terbayar di 10 & 11 Januari.”",
  customAudio: "",
  customAudioName: "",
  photos: [
    { src: "assets/photos/memory-01.jpg", date: "Malam Tahun Baru", caption: "Cahaya kecil untuk menyambut 2027 bersama.", posX: 50, posY: 50, filter: "warm", tilt: -1.5 },
    { src: "assets/photos/memory-02.jpg", date: "Sore di Meja Kafe", caption: "Obrolan santai yang selalu bikin hari terasa ringan.", posX: 50, posY: 50, filter: "vintage", tilt: 1.5 },
    { src: "assets/photos/memory-03.jpg", date: "Perjalanan Malam", caption: "Lampu jalan, lagu pelan, dan rasa pulang paling nyaman.", posX: 50, posY: 50, filter: "warm", tilt: -1 }
  ],
  bouquet: [
    { uid: 1, flowerId: "lavender", x: -30, y: -32, rot: -18, scale: 0.82, z: 6 },
    { uid: 2, flowerId: "whitelily", x: -20, y: -24, rot: -12, scale: 0.84, z: 9 },
    { uid: 3, flowerId: "casablanca_pink", x: 0, y: -30, rot: 1, scale: 0.88, z: 14 },
    { uid: 4, flowerId: "pinkrose", x: 22, y: -24, rot: 12, scale: 0.82, z: 11 },
    { uid: 5, flowerId: "peony", x: 30, y: -14, rot: 18, scale: 0.78, z: 7 }
  ],
  reasonsTitle: "Alasan Aku Memilihmu",
  reasonsSub: "Ketuk kartu atau tombol navigasi untuk membaca tiap alasan.",
  reasons: [
    "Cara kamu tetap hangat dan sabar bahkan di hari-hari yang paling melelahkan.",
    "Hal-hal kecil yang selalu kamu ingat tentangku tanpa pernah diminta.",
    "Tawamu yang selalu bisa mengubah hari biasa menjadi momen yang ingin kusimpan.",
    "Rasa pulang yang selalu kutemukan setiap kali mendengar suaramu.",
    "Karena bersamamu, aku selalu punya alasan untuk menantikan hari esok."
  ],
  couponsTitle: "Kupon Cinta Untukmu",
  couponsSub: "Ketuk kupon mana saja untuk mengklaimnya—berlaku selamanya.",
  coupons: [
    { id: "hug", title: "Pelukan Tanpa Batas", desc: "Berlaku kapan saja saat kita bertemu—tanpa batas waktu." },
    { id: "date", title: "Kencan Malam Pilihanmu", desc: "Kamu bebas pilih tempat makan, rute jalan, dan dessert favoritmu." },
    { id: "movie", title: "Movie & Late Night Talk", desc: "Malam santai nonton film favoritmu sambil ngobrol sampai ketiduran." }
  ],
  capsuleTitle: "Kapsul Harapan 2027",
  capsuleSub: "Tulis satu harapan atau tempat yang ingin kita kunjungi bersama di 2027.",
  capsulePlaceholder: "Semoga di 2027 kita bisa...",
  capsuleSenderWish: "Semoga di 2027 kita makin sering bertemu langsung, sehat selalu, dan semua rencana baik kita dipermudah.",
  openWhen: [
    { id: "miss", title: "Buka saat kamu kangen aku", body: "Tarik napas pelan ya. Ingat kalau di ujung kota lain aku juga lagi mikirin kamu. Kirim pesan singkat sekarang, aku selalu punya waktu buatmu." },
    { id: "tired", title: "Buka saat harimu terasa berat", body: "Kamu sudah berusaha sangat hebat hari ini. Tidak apa-apa istirahat sebentar—nanti ceritakan semuanya ke aku tanpa perlu merasa merepotkan." },
    { id: "sleep", title: "Buka saat susah tidur malam ini", body: "Letakkan beban pikiranmu dulu ya. Putar lagu favorit kita di kanan atas, pejamkan mata pelan, dan anggap aku sedang menggenggam tanganmu." },
    { id: "meet", title: "Buka saat kita akhirnya bertemu", body: "Akhirnya semua hitungan mundur selesai. Jangan lupa tukarkan kupon pelukan tanpa batasmu hari ini juga!" }
  ]
};
/* BAKED_DATA_END */

const STORE_KEY = "romantic_letter_studio_v11";

function unpackGiftHash(hashStr) {
  const b64 = hashStr.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
  const obj = JSON.parse(decodeURIComponent(escape(atob(b64 + pad))));
  if (obj && obj._c === 1) {
    return {
      theme: obj.t,
      openerStyle: obj.os || "envelope",
      letterStyle: obj.ls || "lined",
      pinEnabled: !!obj.pe,
      pinCode: obj.pc || "1001",
      pinHint: obj.ph || "Tanggal spesial kita (4 angka)",
      wrapperStyle: obj.w,
      bouquetCardStyle: obj.cs,
      bouquetNote: obj.bn,
      ldrMode: obj.lm !== 0,
      startDate: obj.sd,
      recipient: obj.r,
      sender: obj.s,
      meetDate: obj.md,
      meetLabel: obj.ml,
      letterTitle: obj.lt,
      letterBody: obj.lb,
      psNote: obj.ps,
      bouquet: (obj.b || []).map((a, i) => ({
        uid: 100 + i,
        flowerId: a[0],
        x: a[1],
        y: a[2],
        rot: a[3],
        scale: a[4],
        z: a[5],
        flipX: !!a[6]
      })),
      ...(obj.rt ? { reasonsTitle: obj.rt } : {}),
      ...(obj.rs ? { reasonsSub: obj.rs } : {}),
      ...(Array.isArray(obj.rl) ? { reasons: obj.rl } : {}),
      ...(obj.ct ? { couponsTitle: obj.ct } : {}),
      ...(obj.cb ? { couponsSub: obj.cb } : {}),
      ...(Array.isArray(obj.cl) ? { coupons: obj.cl.map((c, i) => ({ id: "cp_" + i, title: c[0], desc: c[1] })) } : {}),
      ...(obj.kt ? { capsuleTitle: obj.kt } : {}),
      ...(obj.ks ? { capsuleSub: obj.ks } : {}),
      ...(obj.kp ? { capsulePlaceholder: obj.kp } : {}),
      ...(typeof obj.kw === "string" ? { capsuleSenderWish: obj.kw } : {}),
      ...(Array.isArray(obj.ow) ? { openWhen: obj.ow.map((o, i) => ({ id: "ow_" + i, title: o[0], body: o[1] })) } : {})
    };
  }
  return obj;
}

function loadData() {
  if (RECIPIENT_LOCKED) return JSON.parse(JSON.stringify(DEFAULT_DATA));
  try {
    if ((location.hash.startsWith("#gift=") || location.hash.startsWith("#giftz="))) {
      const decoded = unpackGiftHash(location.hash.slice(6));
      return { ...JSON.parse(JSON.stringify(DEFAULT_DATA)), ...decoded };
    }
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return { ...JSON.parse(JSON.stringify(DEFAULT_DATA)), ...JSON.parse(raw) };
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData() {
  if (RECIPIENT_LOCKED) return;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state.data)); } catch (e) {}
}

const state = {
  data: loadData(),
  mode: RECIPIENT_LOCKED || location.hash === "#kado" || (location.hash.startsWith("#gift=") || location.hash.startsWith("#giftz=")) ? "recipient" : "editor",
  editorTab: "bouquet", // bouquet | letter | photos
  flowerCat: "all", // all | main | filler
  bqPanel: "flowers", // DigiBouquet-inspired 4 steps: flowers | greenery | wrap | stem
  undoStack: [],
  selectedStemUid: null,
  page: "envelope", // envelope | puzzle | letter | scratch | counter | bouquet
  puzzleOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  selectedTile: null,
  puzzleSolved: false,
  pinUnlocked: false,
  pinBuf: "",
  ambienceMode: "flowers",
  reasonIdx: 0,
  edReasonSub: "reasons",
  edSelOw: 0,
  edSelCoupon: 0,
  lastSwapped: [],
  isShuffling: false,
  letterFontSize: 19,
  photoIdx: 0,
  scratched: new Set(),
  activeFlowerId: "casablanca_pink",
  typeTimer: null,
  counterTimer: null,
  audioPlaying: false,
  audioCtx: null,
  musicTimer: null
};

if (state.data.bouquet && state.data.bouquet.length) {
  state.selectedStemUid = state.data.bouquet[2] ? state.data.bouquet[2].uid : state.data.bouquet[0].uid;
}

const stage = document.getElementById("stage");
const stepDots = document.getElementById("stepDots");

function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* Soft Romantic Music-Box Audio */
function chime(freq = 523.25) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!state.audioCtx) state.audioCtx = new AC();
    if (state.audioCtx.state === "suspended") state.audioCtx.resume();
    const now = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  } catch (e) {}
}

let currentVolume = 45; // default 45%

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function getBgAudioEl() {
  return document.getElementById("bgAudio");
}

function syncAudioSource() {
  const el = getBgAudioEl();
  if (!el) return;
  const desired = state.data.customAudio || DEFAULT_BG_AUDIO;
  if (el.dataset.srcKey !== desired.slice(0, 64)) {
    const wasPlaying = !el.paused;
    el.src = desired;
    el.dataset.srcKey = desired.slice(0, 64);
    el.volume = currentVolume / 100;
    if (wasPlaying) el.play().catch(() => {});
  }
}

let fadeTimer = null;
const ICON_PLAY = '<svg class="icon-svg" viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5-9-5.5z"/></svg>';
const ICON_PAUSE = '<svg class="icon-svg" viewBox="0 0 16 16"><path d="M3.5 2.5h3v11h-3v-11zm6 0h3v11h-3v-11z"/></svg>';

function updateAudioUI() {
  const el = getBgAudioEl();
  const isLive = Boolean(el && !el.paused && !el.ended);
  state.audioPlaying = isLive;

  const lbl = document.getElementById("soundLbl");
  const eq = document.getElementById("eqBars");
  const dot = document.getElementById("audioDot");
  const txt = document.getElementById("audioStatusTxt");
  const playBtn = document.getElementById("dockPlayBtn");
  const pct = document.getElementById("volPctLbl");
  const slider = document.getElementById("volSlider");
  const timeLbl = document.getElementById("audioTimeLbl");

  if (pct) pct.textContent = `${currentVolume}%`;
  if (slider && Number(slider.value) !== currentVolume) slider.value = String(currentVolume);
  if (lbl) lbl.textContent = isLive ? `${currentVolume}%` : "Musik";
  if (eq) eq.classList.toggle("playing", isLive && currentVolume > 0);
  if (dot) {
    dot.className = "audio-status-dot" + (isLive && currentVolume > 0 ? " live" : isLive && currentVolume === 0 ? " warn" : "");
  }
  if (txt) {
    if (isLive && currentVolume === 0) txt.textContent = "Bisukan";
    else if (isLive) txt.textContent = "Sedang diputar";
    else txt.textContent = "Dijeda";
  }
  if (playBtn) playBtn.innerHTML = isLive ? `${ICON_PAUSE}<span>Jeda</span>` : `${ICON_PLAY}<span>Putar</span>`;
  if (timeLbl && el) {
    const dur = Number.isFinite(el.duration) && el.duration > 0 ? ` / ${fmtTime(el.duration)}` : "";
    timeLbl.textContent = `${fmtTime(el.currentTime)}${dur}`;
  }
}

function applyVolume(vol) {
  if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
  currentVolume = Math.max(0, Math.min(100, Math.round(Number(vol))));
  const el = getBgAudioEl();
  if (el) {
    el.volume = currentVolume / 100;
    el.muted = currentVolume === 0;
  }
  updateAudioUI();
}

function stopAllMusic() {
  if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
  const el = getBgAudioEl();
  if (el) { try { el.pause(); } catch (e) {} }
  updateAudioUI();
}

function toggleSound(forcePlay = false, smoothFade = false) {
  const el = getBgAudioEl();
  if (!el) return;
  syncAudioSource();

  if (forcePlay && !el.paused) {
    updateAudioUI();
    return;
  }
  if (!el.paused) {
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    el.pause();
    updateAudioUI();
    return;
  }

  const targetVol = currentVolume / 100;
  el.muted = currentVolume === 0;
  el.volume = smoothFade && targetVol > 0 ? 0.04 : targetVol;

  const p = el.play();
  const runFade = () => {
    if (smoothFade && targetVol > 0) {
      if (fadeTimer) clearInterval(fadeTimer);
      let cur = 0.04;
      fadeTimer = setInterval(() => {
        cur = Math.min(targetVol, cur + targetVol / 15);
        el.volume = cur;
        if (cur >= targetVol) { clearInterval(fadeTimer); fadeTimer = null; }
      }, 90);
    }
    updateAudioUI();
  };
  if (p && p.then) {
    p.then(runFade).catch(() => {
      updateAudioUI();
      showToast("Ketuk tombol Putar di panel suara untuk memulai musik.");
    });
  } else {
    runFade();
  }
}

function initAudioEvents() {
  const el = getBgAudioEl();
  if (!el) return;
  syncAudioSource();
  el.volume = currentVolume / 100;
  ["play", "playing", "pause", "ended", "volumechange", "timeupdate", "loadedmetadata"].forEach((ev) => {
    el.addEventListener(ev, updateAudioUI);
  });
  updateAudioUI();
}

function spawnHugBurst(originEl) {
  const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const icons = ["♡", "✈", "✿", "♡", "✦"];
  for (let i = 0; i < 6; i++) {
    const sp = document.createElement("span");
    sp.className = "hug-burst";
    sp.textContent = icons[i % icons.length];
    sp.style.left = `${rect.left + rect.width / 2 + (Math.random() * 44 - 22)}px`;
    sp.style.top = `${rect.top + rect.height / 2}px`;
    sp.style.color = i % 2 === 0 ? "#e37c96" : "#e7c587";
    sp.style.setProperty("--hx", `${Math.round(Math.random() * 70 - 35)}px`);
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 1250);
  }
}

function initAmbient() {
  const layer = document.getElementById("ambientLayer");
  layer.innerHTML = "";
  // 8 warm golden bokeh orbs
  for (let i = 0; i < 8; i++) {
    const orb = document.createElement("div");
    orb.className = "bokeh-orb";
    const sz = 44 + (i % 3) * 34;
    orb.style.width = `${sz}px`;
    orb.style.height = `${sz}px`;
    orb.style.left = `${(i * 13 + 5) % 92}%`;
    orb.style.top = `${(i * 17 + 8) % 88}%`;
    orb.style.animationDuration = `${6 + (i % 4) * 2}s`;
    orb.style.animationDelay = `${-i * 1.4}s`;
    layer.appendChild(orb);
  }
  // 14 twinkling golden starlight dust motes
  for (let i = 0; i < 14; i++) {
    const mote = document.createElement("div");
    mote.className = "star-mote";
    const sz = 3 + (i % 3) * 2;
    mote.style.width = `${sz}px`;
    mote.style.height = `${sz}px`;
    mote.style.left = `${(i * 19 + 7) % 94}%`;
    mote.style.top = `${(i * 23 + 11) % 90}%`;
    mote.style.animationDuration = `${3.2 + (i % 4) * 1.1}s`;
    mote.style.animationDelay = `${-i * 0.7}s`;
    layer.appendChild(mote);
  }
  if (state.ambienceMode === "calm") return;
  if (state.ambienceMode === "fireflies") {
    for (let i = 0; i < 16; i++) {
      const m = document.createElement("div");
      m.className = "star-mote";
      const sz = 4 + (i % 3) * 3;
      m.style.width = `${sz}px`; m.style.height = `${sz}px`;
      m.style.left = `${(i * 17 + 4) % 93}%`; m.style.top = `${(i * 29 + 6) % 91}%`;
      m.style.animationDuration = `${2.4 + (i % 4) * 0.9}s`;
      m.style.animationDelay = `${-i * 0.6}s`;
      layer.appendChild(m);
    }
    return;
  }
  // 10 crisp varied watercolor flower heads (full blooms, ZERO stems)
  for (let i = 0; i < 10; i++) {
    const img = document.createElement("img");
    img.src = FALLING_ASSETS[i % FALLING_ASSETS.length];
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.className = "falling-flower";
    const dir = i % 2 === 0 ? 1 : -1;
    const sz = 28 + (i % 4) * 5; // 28px..43px crisp full flower heads
    img.style.width = `${sz}px`;
    img.style.height = "auto";
    img.style.opacity = `${(0.68 + (i % 3) * 0.09).toFixed(2)}`;
    img.style.left = `${5 + ((i * 9.6 + (i % 3) * 2.5) % 89)}%`;
    img.style.animationDuration = `${15 + (i % 4) * 2.8}s`;
    img.style.animationDelay = `${-(i * 2.4 + 0.7)}s`;
    img.style.setProperty("--sx1", `${dir * (20 + (i % 3) * 10)}px`);
    img.style.setProperty("--sx2", `${-dir * (16 + (i % 2) * 12)}px`);
    img.style.setProperty("--sx3", `${dir * (24 + (i % 3) * 9)}px`);
    img.style.setProperty("--dx", `${dir * (12 + (i % 3) * 10)}px`);
    img.style.setProperty("--r1", `${dir * (55 + i * 9)}deg`);
    img.style.setProperty("--r2", `${dir * (135 + i * 11)}deg`);
    img.style.setProperty("--r3", `${dir * (220 + i * 9)}deg`);
    img.style.setProperty("--rot", `${dir * (300 + i * 14)}deg`);
    layer.appendChild(img);
  }
}

function clearTimers() {
  if (state.typeTimer) { clearInterval(state.typeTimer); state.typeTimer = null; }
  if (state.counterTimer) { clearInterval(state.counterTimer); state.counterTimer = null; }
}

function shufflePuzzle() {
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, i) => v === i)) [arr[0], arr[1]] = [arr[1], arr[0]];
  state.puzzleOrder = arr;
  state.selectedTile = null;
  state.puzzleSolved = false;
}

function renderBouquetWrapSvgs() {
  const styleId = state.data.wrapperStyle || "classic";
  const ws = WRAPPER_STYLES.find((w) => w.id === styleId) || WRAPPER_STYLES[0];
  return {
    back: `<img class="bouquet-wrap-back" style="height:${ws.height}px;" src="${ws.back}" alt="" decoding="async" />`,
    front: `<img class="bouquet-wrap-front" style="height:${ws.height}px;" src="${ws.front}" alt="" decoding="async" />`
  };
}

function clampStemToBouquet(x, y) {
  const ny = Math.max(-38, Math.min(14, Math.round(Number(y) || 0)));
  const t = (ny + 38) / 52; // 0 at top crown, 1 near ribbon knot
  const maxX = Math.round(38 - t * 16); // ±38px at top crown, ±22px near ribbon
  const nx = Math.max(-maxX, Math.min(maxX, Math.round(Number(x) || 0)));
  return { x: nx, y: ny };
}

function stemTransformCss(st) {
  const pos = clampStemToBouquet(st.x, st.y);
  const fx = st.flipX ? -1 : 1;
  const safeScale = Math.max(0.62, Math.min(0.96, Number(st.scale) || 0.85));
  const safeRot = Math.max(-28, Math.min(28, Number(st.rot) || 0));
  return `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) rotate(${safeRot}deg) scale(${fx * safeScale}, ${safeScale})`;
}

function pushUndo() {
  state.undoStack.push(JSON.stringify({ wrapperStyle: state.data.wrapperStyle, bouquet: state.data.bouquet }));
  if (state.undoStack.length > 15) state.undoStack.shift();
}

    const CARD_STYLES = [
  { id: "cream", name: "Classic Cream", cls: "bq-card-cream" },
  { id: "kraft", name: "Vintage Kraft", cls: "bq-card-kraft" },
  { id: "rosegold", name: "Rose Gold", cls: "bq-card-rosegold" },
  { id: "blush", name: "Watercolor Blush", cls: "bq-card-blush" },
  { id: "midnight", name: "Midnight Gold", cls: "bq-card-midnight" }
];

const MAX_PER_FLOWER = 4;
const MAX_TOTAL_STEMS = 14;

function findBestStemSlot(flowerId) {
  const fl = FLOWERS.find((x) => x.id === flowerId);
  const isFiller = fl && fl.cat === "filler";
  const candidates = isFiller
    ? [
        { x: -34, y: -34, rot: -20, scale: 0.84, z: 4, flipX: false },
        { x: 34, y: -34, rot: 20, scale: 0.84, z: 4, flipX: true },
        { x: -22, y: -36, rot: -12, scale: 0.82, z: 5, flipX: false },
        { x: 22, y: -36, rot: 12, scale: 0.82, z: 5, flipX: true },
        { x: 0, y: -36, rot: 0, scale: 0.82, z: 5, flipX: false },
        { x: -32, y: -22, rot: -22, scale: 0.80, z: 3, flipX: false },
        { x: 32, y: -22, rot: 22, scale: 0.80, z: 3, flipX: true }
      ]
    : [
        { x: 0, y: -30, rot: 0, scale: 0.88, z: 16, flipX: false },
        { x: -22, y: -26, rot: -12, scale: 0.84, z: 14, flipX: false },
        { x: 22, y: -26, rot: 12, scale: 0.84, z: 14, flipX: true },
        { x: -12, y: -34, rot: -6, scale: 0.84, z: 12, flipX: false },
        { x: 12, y: -34, rot: 6, scale: 0.84, z: 12, flipX: true },
        { x: -30, y: -16, rot: -18, scale: 0.80, z: 11, flipX: false },
        { x: 30, y: -16, rot: 18, scale: 0.80, z: 11, flipX: true },
        { x: 0, y: -16, rot: 1, scale: 0.84, z: 18, flipX: false },
        { x: -16, y: -14, rot: -10, scale: 0.80, z: 17, flipX: false },
        { x: 16, y: -14, rot: 10, scale: 0.80, z: 17, flipX: true },
        { x: -28, y: -30, rot: -16, scale: 0.82, z: 10, flipX: false },
        { x: 28, y: -30, rot: 16, scale: 0.82, z: 10, flipX: true },
        { x: -8, y: -22, rot: -4, scale: 0.84, z: 15, flipX: false },
        { x: 8, y: -22, rot: 4, scale: 0.84, z: 15, flipX: true }
      ];
  const existing = state.data.bouquet;
  if (!existing.length) return candidates[0];
  let best = candidates[0];
  let bestMinDist = -1;
  for (const c of candidates) {
    let minDist = Infinity;
    for (const s of existing) {
      const d = Math.hypot((s.x || 0) - c.x, (s.y || 0) - c.y);
      if (d < minDist) minDist = d;
    }
    if (minDist > bestMinDist) {
      bestMinDist = minDist;
      best = c;
    }
  }
  return best;
}

function spawnSparkleBurst(containerEl, cxPct = 50, cyPct = 38) {
  if (!containerEl) return;
  for (let i = 0; i < 8; i++) {
    const sp = document.createElement("span");
    sp.className = "bq-sparkle";
    const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 24 + Math.random() * 34;
    sp.style.left = `${cxPct}%`;
    sp.style.top = `${cyPct}%`;
    sp.style.setProperty("--sx", `${Math.round(Math.cos(ang) * dist)}px`);
    sp.style.setProperty("--sy", `${Math.round(Math.sin(ang) * dist)}px`);
    containerEl.appendChild(sp);
    setTimeout(() => sp.remove(), 760);
  }
}

function addFlowerStem(flowerId) {
  if (state.data.bouquet.length >= MAX_TOTAL_STEMS) {
    showToast("Maksimal 14 tangkai agar buket tetap rapi ya ♡");
    return;
  }
  const sameCnt = state.data.bouquet.filter((s) => s.flowerId === flowerId).length;
  if (sameCnt >= MAX_PER_FLOWER) {
    showToast("Maksimal 4 tangkai per jenis bunga agar tidak menumpuk ♡");
    return;
  }
  pushUndo();
  const uid = Date.now() + Math.floor(Math.random() * 1000);
  const slot = findBestStemSlot(flowerId);
  state.data.bouquet.push({
    uid,
    flowerId,
    x: slot.x,
    y: slot.y,
    rot: slot.rot,
    scale: slot.scale,
    z: slot.z,
    flipX: slot.flipX
  });
  state.selectedStemUid = uid;
  saveData();
  chime(659.25);
  render();
  spawnSparkleBurst(document.getElementById("editorBouquetBox"), 50 + (slot.x / 3.4), 50 + (slot.y / 3.2));
}

function removeOneFlowerStem(flowerId) {
  let idx = -1;
  for (let i = state.data.bouquet.length - 1; i >= 0; i--) {
    if (state.data.bouquet[i].flowerId === flowerId) {
      idx = i;
      break;
    }
  }
  if (idx === -1) return;
  pushUndo();
  const removed = state.data.bouquet.splice(idx, 1)[0];
  if (state.selectedStemUid === removed.uid) {
    state.selectedStemUid = state.data.bouquet[0] ? state.data.bouquet[0].uid : null;
  }
  saveData();
  chime(440);
  render();
}

function toggleFlowerCard(flowerId) {
  const cnt = state.data.bouquet.filter((s) => s.flowerId === flowerId).length;
  if (cnt === 0) {
    addFlowerStem(flowerId);
    return;
  }
  pushUndo();
  state.data.bouquet = state.data.bouquet.filter((s) => s.flowerId !== flowerId);
  if (!state.data.bouquet.some((s) => s.uid === state.selectedStemUid)) {
    state.selectedStemUid = state.data.bouquet[0] ? state.data.bouquet[0].uid : null;
  }
  saveData();
  chime(440);
  const fl = FLOWERS.find((x) => x.id === flowerId);
  showToast(`${fl ? fl.name : "Bunga"} dilepas dari buket`);
  render();
}

function autoArrangeBouquet() {
  const stems = state.data.bouquet;
  if (!stems.length) return;
  pushUndo();
  const fillers = stems.filter((s) => {
    const f = FLOWERS.find((x) => x.id === s.flowerId);
    return f && f.cat === "filler";
  });
  const mains = stems.filter((s) => !fillers.includes(s));

  // Place fillers as tight symmetrical halo inside bouquet cone
  fillers.forEach((st, idx) => {
    const n = fillers.length;
    const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1; // -1..1
    const pos = clampStemToBouquet(t * 34, -36 + Math.abs(t) * 10);
    st.x = pos.x;
    st.y = pos.y;
    st.rot = Math.round(t * 20);
    st.scale = 0.84;
    st.z = 3 + idx;
    st.flipX = t > 0;
  });
  // Place main blooms snugly inside the bouquet wrap
  mains.forEach((st, idx) => {
    const n = mains.length;
    const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1;
    const pos = clampStemToBouquet(t * 30, -30 + Math.abs(t) * 12 + (idx % 2 === 0 ? -2 : 4));
    st.x = pos.x;
    st.y = pos.y;
    st.rot = Math.round(t * 18);
    st.scale = idx === Math.floor(n / 2) ? 0.88 : 0.82;
    st.z = 10 + (n - Math.abs(idx - Math.floor(n / 2)));
  });
  saveData();
  chime(659.25);
  showToast("Buket ditata otomatis seperti florist ♡");
  render();
  spawnSparkleBurst(document.getElementById("editorBouquetBox"), 50, 36);
}

function applyGreeneryStyle(mode) {
  pushUndo();
  // Remove existing auto greenery fillers while keeping user's main blooms
  const mains = state.data.bouquet.filter((s) => {
    const f = FLOWERS.find((x) => x.id === s.flowerId);
    return !f || f.cat !== "filler";
  });
  const baseUid = Date.now();
  let added = [];
  if (mode === "eucalyptus") {
    added = [
      { uid: baseUid + 1, flowerId: "eucalyptus", x: -58, y: -58, rot: -26, scale: 0.98, z: 3, flipX: false },
      { uid: baseUid + 2, flowerId: "eucalyptus", x: 58, y: -58, rot: 26, scale: 0.98, z: 3, flipX: true }
    ];
  } else if (mode === "babysbreath") {
    added = [
      { uid: baseUid + 1, flowerId: "babysbreath", x: -48, y: -66, rot: -18, scale: 0.96, z: 4, flipX: false },
      { uid: baseUid + 2, flowerId: "babysbreath", x: 48, y: -66, rot: 18, scale: 0.96, z: 4, flipX: true }
    ];
  } else if (mode === "lavender") {
    added = [
      { uid: baseUid + 1, flowerId: "lavender", x: -52, y: -62, rot: -22, scale: 0.94, z: 4, flipX: false },
      { uid: baseUid + 2, flowerId: "lavender", x: 52, y: -62, rot: 22, scale: 0.94, z: 4, flipX: true },
      { uid: baseUid + 3, flowerId: "daisy", x: 0, y: -68, rot: 0, scale: 0.86, z: 5, flipX: false }
    ];
  } else if (mode === "mix") {
    added = [
      { uid: baseUid + 1, flowerId: "eucalyptus", x: -60, y: -56, rot: -28, scale: 0.96, z: 3, flipX: false },
      { uid: baseUid + 2, flowerId: "eucalyptus", x: 60, y: -56, rot: 28, scale: 0.96, z: 3, flipX: true },
      { uid: baseUid + 3, flowerId: "babysbreath", x: -30, y: -68, rot: -12, scale: 0.92, z: 5, flipX: false },
      { uid: baseUid + 4, flowerId: "babysbreath", x: 30, y: -68, rot: 12, scale: 0.92, z: 5, flipX: true }
    ];
  } else if (mode === "botanical") {
    added = [
      { uid: baseUid + 1, flowerId: "fern", x: -60, y: -58, rot: -26, scale: 0.98, z: 3, flipX: false },
      { uid: baseUid + 2, flowerId: "fern", x: 60, y: -58, rot: 26, scale: 0.98, z: 3, flipX: true },
      { uid: baseUid + 3, flowerId: "olive", x: -34, y: -66, rot: -14, scale: 0.92, z: 5, flipX: false },
      { uid: baseUid + 4, flowerId: "olive", x: 34, y: -66, rot: 14, scale: 0.92, z: 5, flipX: true }
    ];
  } else if (mode === "luxgold") {
    added = [
      { uid: baseUid + 1, flowerId: "pampas", x: -56, y: -64, rot: -22, scale: 0.98, z: 3, flipX: false },
      { uid: baseUid + 2, flowerId: "pampas", x: 56, y: -64, rot: 22, scale: 0.98, z: 3, flipX: true },
      { uid: baseUid + 3, flowerId: "berry", x: -34, y: -54, rot: -16, scale: 0.88, z: 6, flipX: false },
      { uid: baseUid + 4, flowerId: "berry", x: 34, y: -54, rot: 16, scale: 0.88, z: 6, flipX: true }
    ];
  }
  state.data.bouquet = [...added, ...mains].slice(0, 14);
  saveData();
  chime(587.33);
  render();
}

function truncateWords(str, max) {
  const clean = String(str || "").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = lastSpace > Math.floor(max * 0.55) ? cut.slice(0, lastSpace) : cut;
  return trimmed.replace(/[\s,.;:!?-]+$/, "") + "…";
}

function renderMiniBouquetCardHtml(clickable = false) {
  const st = CARD_STYLES.find((c) => c.id === (state.data.bouquetCardStyle || "cream")) || CARD_STYLES[0];
  const notePreview = truncateWords(state.data.bouquetNote || "Untukmu ♡", 44);
  return `<button type="button" ${clickable ? 'id="openBqCardBtn"' : 'data-bqpanel="wrap"'} class="bq-mini-card ${st.cls}" title="Buka kartu buket">
    <div style="font-size:8.5px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.72;">Untuk ${esc(state.data.recipient)}</div>
    <div class="font-hand" style="font-size:12.5px;line-height:1.18;margin-top:2px;">${esc(notePreview)}</div>
    <div style="font-size:8px;opacity:0.68;margin-top:3px;">${clickable ? "Buka kartu" : "Edit kartu"}</div>
  </button>`;
}

function setMode(mode) {
  clearTimers();
  state.mode = mode;
  document.getElementById("btnModeEditor").classList.toggle("active", mode === "editor");
  document.getElementById("btnModePreview").classList.toggle("active", mode === "recipient");
  if (mode === "recipient") {
    stopAllMusic();
    state.page = "envelope";
    state.pinUnlocked = false;
    state.pinBuf = "";
    shufflePuzzle();
  }
  render();
}

function goPage(page) {
  clearTimers();
  state.page = page;
  stage.style.animation = "none";
  void stage.offsetWidth;
  stage.style.animation = "";
  render();
}

function render() {
  document.body.setAttribute("data-theme", state.data.theme || "burgundy");

  if (RECIPIENT_LOCKED || location.hash === "#kado" || (location.hash.startsWith("#gift=") || location.hash.startsWith("#giftz="))) {
    document.getElementById("creatorSwitch").classList.add("hidden");
    document.getElementById("openQrBtn").classList.add("hidden");
  }

  stage.classList.toggle("is-studio", state.mode === "editor");
  if (state.mode === "editor") {
    stepDots.classList.add("hidden");
    renderEditorStudio();
  } else {
    const showDots = state.page !== "envelope";
    stepDots.classList.toggle("hidden", !showDots);
    if (showDots) {
      const innerPages = RECIPIENT_PAGES.slice(1);
      stepDots.innerHTML = innerPages
        .map((p, i) => `<button type="button" data-dp="${p}" class="step-dot ${p === state.page ? "active" : ""}" aria-label="Halaman ${i + 1}"></button>`)
        .join("");
      stepDots.querySelectorAll("[data-dp]").forEach((b) => {
        b.addEventListener("click", () => {
          if (!state.puzzleSolved && b.dataset.dp !== "puzzle") {
            showToast("Susun fotonya dulu (atau klik Susun Cepat) ya ♡");
            return;
          }
          goPage(b.dataset.dp);
        });
      });
    }
    renderRecipientPage();
  }
  stage.querySelectorAll(".stationery-card").forEach((card) => {
    if (!card.querySelector(".card-ornament")) {
      ["tl", "tr", "bl", "br"].forEach((pos) => {
        const o = document.createElement("span");
        o.className = `card-ornament ${pos}`;
        o.setAttribute("aria-hidden", "true");
        card.appendChild(o);
      });
    }
  });
}

/* ================= CREATOR STUDIO EDITOR ================= */
function renderEditorStudio() {
  const wraps = renderBouquetWrapSvgs();
  const tab = state.editorTab;

  let tabBody = "";
  if (tab === "bouquet") {
    const selStem = state.data.bouquet.find((s) => s.uid === state.selectedStemUid) || state.data.bouquet[0] || null;
    if (selStem) state.selectedStemUid = selStem.uid;
    const selFlowerInfo = selStem ? FLOWERS.find((f) => f.id === selStem.flowerId) || FLOWERS[0] : null;
    const curWrapId = state.data.wrapperStyle || "classic";
    const curCardId = state.data.bouquetCardStyle || "cream";
    const bp = state.bqPanel || "flowers";
    const mainFlowers = FLOWERS.filter((f) => f.cat === "main");
    const countById = (fid) => state.data.bouquet.filter((s) => s.flowerId === fid).length;

    let rightPanelHtml = "";
    if (bp === "flowers") {
      const totalStems = state.data.bouquet.length;
      rightPanelHtml = `
        <div class="studio-desktop-card" style="margin-bottom:0;">
          <div class="studio-section-lbl" style="margin-top:0;">
            <span>Pilih Bunga Utama</span>
            <div style="display:flex;gap:5px;align-items:center;">
              <button type="button" id="autoArrangeBtn" class="preset-btn">Susun Otomatis</button>
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--sub);margin:-2px 0 10px;line-height:1.4;">Ketuk kartu untuk memilih bunga, atau atur jumlahnya dengan <strong>− / +</strong> (maks. ${MAX_PER_FLOWER} per jenis).</div>
          <div class="flower-card-grid">
            ${mainFlowers
              .map((f) => {
                const cnt = countById(f.id);
                const atMax = cnt >= MAX_PER_FLOWER || totalStems >= MAX_TOTAL_STEMS;
                return `<div role="button" tabindex="0" data-toggle-f="${f.id}" class="flower-vis-card ${cnt ? "has-stems" : ""}" title="${cnt ? "Ketuk untuk melepas semua " + esc(f.name) : "Ketuk untuk menambah " + esc(f.name)}">
                  ${cnt ? `<span class="flower-cnt-badge">×${cnt}</span>` : ""}
                  <img src="${esc(f.src)}" alt="${esc(f.name)}" />
                  <span class="fn">${esc(f.name)}</span>
                  ${cnt ? `<div class="flower-stepper">
                    <button type="button" data-dec-f="${f.id}" class="flower-step-btn" aria-label="Kurangi ${esc(f.name)}">−</button>
                    <span class="flower-step-val">${cnt}</span>
                    <button type="button" data-inc-f="${f.id}" class="flower-step-btn" aria-label="Tambah ${esc(f.name)}" ${atMax ? "disabled" : ""}>+</button>
                  </div>` : ""}
                </div>`;
              })
              .join("")}
          </div>
        </div>`;
    } else if (bp === "greenery") {
      const euc = FLOWERS.find((f) => f.id === "eucalyptus");
      const bby = FLOWERS.find((f) => f.id === "babysbreath");
      const lav = FLOWERS.find((f) => f.id === "lavender");
      const dsy = FLOWERS.find((f) => f.id === "daisy");
      const frn = FLOWERS.find((f) => f.id === "fern");
      const pmp = FLOWERS.find((f) => f.id === "pampas");
      const fillerList = FLOWERS.filter((f) => f.cat === "filler");
      const activeFillers = fillerList.reduce((acc, f) => acc + countById(f.id), 0);
      rightPanelHtml = `
        <div class="bq-stack">
          <div class="ed-card-box">
            <div class="ed-sec-head" style="margin-bottom:9px;">
              <span class="ed-sec-title">Pilih Gaya Daun &amp; Pengisi</span>
              <button type="button" data-green="clear" class="preset-btn" style="padding:3px 10px;font-size:10px;">Bersihkan</button>
            </div>
            <div class="greenery-grid" style="margin-bottom:0;">
              <button type="button" data-green="eucalyptus" class="greenery-card">
                <img src="${esc(euc.src)}" alt="" />
                <div><div style="font-size:11px;font-weight:700;color:var(--ink);">Eucalyptus Rim</div><div style="font-size:9.5px;color:var(--sub);">Bingkai daun teduh</div></div>
              </button>
              <button type="button" data-green="babysbreath" class="greenery-card">
                <img src="${esc(bby.src)}" alt="" />
                <div><div style="font-size:11px;font-weight:700;color:var(--ink);">Baby's Breath</div><div style="font-size:9.5px;color:var(--sub);">Awan bunga putih</div></div>
              </button>
              <button type="button" data-green="lavender" class="greenery-card">
                <img src="${esc(lav.src)}" alt="" />
                <div><div style="font-size:11px;font-weight:700;color:var(--ink);">Lavender &amp; Daisy</div><div style="font-size:9.5px;color:var(--sub);">Nuansa taman lembut</div></div>
              </button>
              <button type="button" data-green="mix" class="greenery-card">
                <img src="${esc(dsy.src)}" alt="" />
                <div><div style="font-size:11px;font-weight:700;color:var(--ink);">Mix Florist</div><div style="font-size:9.5px;color:var(--sub);">Eucalyptus + Baby's</div></div>
              </button>
              <button type="button" data-green="botanical" class="greenery-card">
                <img src="${esc(frn.src)}" alt="" />
                <div><div style="font-size:11px;font-weight:700;color:var(--ink);">Pakis &amp; Zaitun</div><div style="font-size:9.5px;color:var(--sub);">Hijau rimbun segar</div></div>
              </button>
              <button type="button" data-green="luxgold" class="greenery-card">
                <img src="${esc(pmp.src)}" alt="" />
                <div><div style="font-size:11px;font-weight:700;color:var(--ink);">Pampas &amp; Berry</div><div style="font-size:9.5px;color:var(--sub);">Hangat, mewah &amp; chic</div></div>
              </button>
            </div>
          </div>

          <div class="ed-card-box">
            <div class="ed-sec-head" style="margin-bottom:9px;">
              <span class="ed-sec-title">Atur Satuan</span>
              <span class="ed-sec-meta">${activeFillers} tangkai · ${fillerList.length} varian</span>
            </div>
            <div class="flower-chips" style="margin:0;">
              ${fillerList
                .map((f) => {
                  const cnt = countById(f.id);
                  const atMax = cnt >= MAX_PER_FLOWER || state.data.bouquet.length >= MAX_TOTAL_STEMS;
                  return `<div class="flower-chip-wrap ${cnt ? "has-stems" : ""}">
                    <button type="button" data-toggle-f="${f.id}" class="flower-chip-main" title="${cnt ? "Ketuk untuk lepas" : "Ketuk untuk tambah"}">
                      <img src="${esc(f.src)}" alt="" /><span>${esc(f.name)}</span>
                    </button>
                    ${cnt ? `<button type="button" data-dec-f="${f.id}" class="flower-step-btn" style="width:18px;height:18px;font-size:12px;">−</button>
                    <span class="flower-step-val">${cnt}</span>
                    <button type="button" data-inc-f="${f.id}" class="flower-step-btn" style="width:18px;height:18px;font-size:12px;" ${atMax ? "disabled" : ""}>+</button>` : `<button type="button" data-inc-f="${f.id}" class="flower-step-btn" style="width:18px;height:18px;font-size:12px;" ${atMax ? "disabled" : ""}>+</button>`}
                  </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>`;
    } else if (bp === "wrap") {
      const curWrapName = (WRAPPER_STYLES.find((w) => w.id === curWrapId) || WRAPPER_STYLES[0]).name;
      const curCardName = (CARD_STYLES.find((c) => c.id === curCardId) || CARD_STYLES[0]).name;
      rightPanelHtml = `
        <div class="bq-stack">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Bentuk Bungkus Buket</span>
              <span class="ed-sec-meta">${esc(curWrapName)}</span>
            </div>
            <div class="wrap-picker">
              ${WRAPPER_STYLES.map(
                (w) => `<button type="button" data-wrap="${w.id}" class="wrap-card ${curWrapId === w.id ? "active" : ""}">
                  <span class="wrap-check">✓</span>
                  <span class="wrap-card-thumb"><img src="${esc(w.back)}" alt="${esc(w.name)}" /></span>
                  <span>${esc(w.name)}</span>
                </button>`
              ).join("")}
            </div>
          </div>

          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Kartu Ucapan Buket</span>
              <span class="ed-sec-meta">${esc(curCardName)}</span>
            </div>
            <div class="card-style-pills">
              ${CARD_STYLES.map(
                (c) => `<button type="button" data-cstyle="${c.id}" class="card-style-pill ${c.cls} ${curCardId === c.id ? "active" : ""}">${c.name}</button>`
              ).join("")}
            </div>
            <label class="field-lbl" for="edBqNote" style="margin-top:2px;">Pesan di Kartu Mini</label>
            <textarea id="edBqNote" rows="2" maxlength="160" class="field-textarea" placeholder="Catatan singkat di kartu buket..." style="min-height:54px;padding:8px 10px;font-size:12px;">${esc(state.data.bouquetNote || "")}</textarea>
          </div>

          <div class="ed-card-box">
            <div class="ed-sec-head" style="margin-bottom:9px;">
              <span class="ed-sec-title">Preset Rangkaian Cepat</span>
              <span class="ed-sec-meta">1 Klik</span>
            </div>
            <div class="preset-card-grid">
              <button type="button" data-preset="klasik" class="preset-card-btn">
                <strong>Klasik</strong>
                <span>Kertas krem hangat</span>
              </button>
              <button type="button" data-preset="korean_lush" class="preset-card-btn">
                <strong>Korea Blush</strong>
                <span>Pastel lembut &amp; manis</span>
              </button>
              <button type="button" data-preset="burgundy_royal" class="preset-card-btn">
                <strong>Burgundy</strong>
                <span>Elegan &amp; mewah</span>
              </button>
              <button type="button" data-preset="noir_glam" class="preset-card-btn">
                <strong>Hitam Emas</strong>
                <span>Pampas, berry &amp; mawar</span>
              </button>
              <button type="button" data-preset="sage_garden" class="preset-card-btn">
                <strong>Sage Taman</strong>
                <span>Pakis, zaitun &amp; lili</span>
              </button>
              <button type="button" data-preset="lilac_dream" class="preset-card-btn">
                <strong>Lavender Mist</strong>
                <span>Anggrek &amp; lilac lembut</span>
              </button>
            </div>
          </div>
        </div>`;
    } else {
      const sortedStems = [...state.data.bouquet].sort((a, b) => b.z - a.z);
      rightPanelHtml = selStem && selFlowerInfo
        ? `<div class="bq-stack">
            <div class="ed-card-box">
              <div class="stem-hero-head">
                <div class="stem-hero-info">
                  <span class="stem-hero-thumb"><img src="${esc(selFlowerInfo.src)}" alt="${esc(selFlowerInfo.name)}" /></span>
                  <div style="min-width:0;">
                    <div style="font-size:13.5px;font-weight:700;color:var(--ink);line-height:1.2;">${esc(selFlowerInfo.name)}</div>
                    <div style="font-size:10.5px;color:var(--sub);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(selFlowerInfo.meaning || "Geser langsung di kanvas untuk mengatur posisi.")}</div>
                  </div>
                </div>
                <button type="button" id="undoBqBtn" class="pill-btn pill-ghost-light" style="padding:5px 10px;font-size:11px;flex-shrink:0;${state.undoStack.length ? "" : "opacity:0.45;"}" ${state.undoStack.length ? "" : "disabled"}>↶ Undo</button>
              </div>

              <div class="slider-row" style="margin-bottom:8px;">
                <span style="width:48px;font-size:11.5px;font-weight:600;color:var(--sub);">Putar</span>
                <input id="stemRotRange" type="range" min="-65" max="65" value="${selStem.rot}" />
                <span class="slider-val-pill">${selStem.rot}&deg;</span>
              </div>
              <div class="slider-row">
                <span style="width:48px;font-size:11.5px;font-weight:600;color:var(--sub);">Ukuran</span>
                <input id="stemScaleRange" type="range" min="0.65" max="1.30" step="0.02" value="${selStem.scale}" />
                <span class="slider-val-pill">${Math.round(selStem.scale * 100)}%</span>
              </div>

              <div class="stem-actions">
                <button id="stemMirrorBtn" type="button" class="stem-act-btn ${selStem.flipX ? "active" : ""}">⇄ Mirror</button>
                <button id="stemBackBtn" type="button" class="stem-act-btn">↓ Bawah</button>
                <button id="stemFrontBtn" type="button" class="stem-act-btn">↑ Atas</button>
                <button id="stemDupBtn" type="button" class="stem-act-btn">⧉ Salin</button>
                <button id="stemDelBtn" type="button" class="stem-act-btn danger">Hapus</button>
              </div>
            </div>

            <div class="ed-card-box">
              <div class="ed-sec-head" style="margin-bottom:9px;">
                <span class="ed-sec-title">Susunan Tangkai di Buket</span>
                <span class="ed-sec-meta">${state.data.bouquet.length} / 14</span>
              </div>
              <div class="stem-layer-grid">
                ${sortedStems.map((st, idx) => {
                  const fl = FLOWERS.find((f) => f.id === st.flowerId) || FLOWERS[0];
                  const active = st.uid === state.selectedStemUid;
                  return `<button type="button" data-seluid="${st.uid}" class="stem-layer-chip ${active ? "active" : ""}">
                    <img src="${esc(fl.src)}" alt="${esc(fl.name)}" />
                    <span class="stem-layer-name">${esc(fl.name)}</span>
                    <span class="stem-layer-z">#${sortedStems.length - idx}</span>
                  </button>`;
                }).join("")}
              </div>
            </div>
          </div>`
        : `<div class="ed-card-box" style="text-align:center;padding:28px 16px;color:var(--sub);font-size:12.5px;line-height:1.45;">Ketuk salah satu bunga di kanvas atau tambahkan dari tab <strong>Bunga</strong> untuk mengatur posisi.</div>`;
    }

    tabBody = `
      <div class="studio-grid">
        <div class="studio-col-left">
          <div id="editorBouquetBox" class="bouquet-box">
            <div id="snapGuideV" class="snap-guide-v"></div>
            ${wraps.back}
            ${state.data.bouquet
              .map((st) => {
                const fl = FLOWERS.find((f) => f.id === st.flowerId) || FLOWERS[0];
                const isSel = st.uid === state.selectedStemUid;
                return `<div data-drag-uid="${st.uid}" class="bouquet-stem editable ${isSel ? "selected-stem" : ""}"
                  style="z-index:${st.z}; transform:${stemTransformCss(st)};">
                  <img src="${esc(fl.src)}" alt="${esc(fl.name)}" decoding="async" />
                </div>`;
              })
              .join("")}
            ${state.data.bouquet.length === 0 ? `<div class="bouquet-empty-hint">Pilih bunga di panel kanan untuk mulai merangkai ♡</div>` : ""}
            ${wraps.front}
            ${renderMiniBouquetCardHtml(false)}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--sub);padding:0 4px;">
            <span>Ketuk &amp; geser bunga di kanvas</span>
            <span><strong>${state.data.bouquet.length}/14</strong> tangkai</span>
          </div>
        </div>

        <div class="studio-col-right">
          <div class="bq-stepper">
            <button type="button" data-bqpanel="flowers" class="bq-step-btn ${bp === "flowers" ? "active" : ""}">Bunga</button>
            <button type="button" data-bqpanel="greenery" class="bq-step-btn ${bp === "greenery" ? "active" : ""}">Daun</button>
            <button type="button" data-bqpanel="wrap" class="bq-step-btn ${bp === "wrap" ? "active" : ""}">Bungkus</button>
            <button type="button" data-bqpanel="stem" class="bq-step-btn ${bp === "stem" ? "active" : ""}">Atur</button>
          </div>
          <div class="bq-panel-scroll">${rightPanelHtml}</div>
        </div>
      </div>
    `;
  } else if (tab === "letter") {
    const wordCnt = (state.data.letterBody || "").trim() ? (state.data.letterBody || "").trim().split(/\s+/).length : 0;
    const lStyleLbl = state.data.letterStyle === "parchment" ? "Perkamen" : state.data.letterStyle === "airmail" ? "Air Mail" : state.data.letterStyle === "midnight" ? "Malam" : "Klasik";
    tabBody = `
      <div class="letter-ed-wrap">
        <div class="letter-ed-col">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Identitas Surat</span>
              <span class="ed-sec-meta">Penerima &amp; Pengirim</span>
            </div>
            <div class="grid-2" style="margin-top:2px;">
              <div><label class="field-lbl" for="edRec" style="margin-top:0;">Untuk</label><input id="edRec" class="field-input" value="${esc(state.data.recipient)}" /></div>
              <div><label class="field-lbl" for="edSen" style="margin-top:0;">Dari</label><input id="edSen" class="field-input" value="${esc(state.data.sender)}" /></div>
            </div>
          </div>

          <div class="ed-card-box">
            <div class="ed-sec-head" style="margin-bottom:9px;">
              <span class="ed-sec-title">Model Kertas Surat</span>
              <span class="ed-sec-meta">${lStyleLbl}</span>
            </div>
            <div class="seg-track" style="grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:0;">
              <button type="button" data-lstyle="lined" class="seg-btn ${(state.data.letterStyle || "lined") === "lined" ? "active" : ""}" style="padding:8px 6px;font-size:11.5px;">Klasik Bergaris</button>
              <button type="button" data-lstyle="parchment" class="seg-btn ${state.data.letterStyle === "parchment" ? "active" : ""}" style="padding:8px 6px;font-size:11.5px;">Perkamen Vintage</button>
              <button type="button" data-lstyle="airmail" class="seg-btn ${state.data.letterStyle === "airmail" ? "active" : ""}" style="padding:8px 6px;font-size:11.5px;">Air Mail</button>
              <button type="button" data-lstyle="midnight" class="seg-btn ${state.data.letterStyle === "midnight" ? "active" : ""}" style="padding:8px 6px;font-size:11.5px;">Malam Emas</button>
            </div>
            <div id="livePaperPreview" class="live-paper-preview st-${state.data.letterStyle || "lined"}">
              <div class="font-serif" style="font-size:13.5px;font-weight:700;line-height:1.25;">${esc(state.data.letterTitle || "Untukmu")}</div>
              <div style="font-size:10.5px;opacity:0.84;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.45;">${esc((state.data.letterBody || "").slice(0, 110))}...</div>
            </div>
          </div>

          <div class="ed-card-box" style="flex:1;display:flex;flex-direction:column;">
            <div class="ed-sec-head" style="margin-bottom:8px;">
              <span class="ed-sec-title">P.S. Rahasia</span>
              <span class="ed-sec-meta">Amplop Kecil</span>
            </div>
            <textarea id="edPs" rows="4" class="field-textarea ed-ps-textarea" style="flex:1;min-height:92px;">${esc(state.data.psNote)}</textarea>
          </div>
        </div>

        <div class="letter-ed-col">
          <div class="ed-card-box ed-letter-pane">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Naskah Surat Cinta</span>
              <span id="edWordCount" class="ed-sec-meta">${wordCnt} kata</span>
            </div>
            <label class="field-lbl" for="edTitle" style="margin-top:0;">Judul Surat</label>
            <input id="edTitle" class="field-input" value="${esc(state.data.letterTitle)}" style="margin-bottom:8px;" />

            <label class="field-lbl" for="edBody" style="margin-top:2px;">Isi Surat</label>
            <textarea id="edBody" rows="13" class="field-textarea ed-letter-textarea" style="min-height:260px;">${esc(state.data.letterBody)}</textarea>
          </div>
        </div>
      </div>
    `;
  } else if (tab === "theme") {
    const curOp = state.data.openerStyle || "envelope";
    const themeNameMap = { burgundy: "Burgundy", dusk: "Senja Emas", lavender: "Lavender", sage: "Sage Botani", rose: "Rose Petal", midnight: "Midnight Star" };
    const opPreview =
      curOp === "giftbox"
        ? `<div class="mini-giftbox giftbox-img-stage">
             <div class="mini-giftbox-glow"></div>
             <img class="mini-giftbox-base" src="${OPENER_ASSETS.boxBase}" alt="Preview Kotak Kado" draggable="false" />
             <img class="mini-giftbox-lid" src="${OPENER_ASSETS.boxLid}" alt="Preview Tutup Kado" draggable="false" />
           </div>`
        : curOp === "parcel"
          ? `<div class="mini-parcel">
               <img src="${OPENER_ASSETS.parcel}" alt="Preview Paket Pos" draggable="false" />
               <div class="mini-parcel-lbl font-serif">${esc(state.data.recipient)}</div>
             </div>`
          : curOp === "shippingbox"
            ? `<div class="mini-shipbox">
                 <div class="mini-giftbox-glow"></div>
                 <img class="mini-shipbox-base" src="${OPENER_ASSETS.shipBase}" alt="Preview Kardus Paket" draggable="false" />
                 <img class="mini-shipbox-lid" src="${OPENER_ASSETS.shipLid}" alt="Preview Tutup Kardus" draggable="false" />
                 <div class="mini-shipbox-tape">
                   <span class="tape-half tape-half-l">⚠ JANGAN</span>
                   <span class="tape-half tape-half-r">DIBANTING ⚠</span>
                 </div>
               </div>`
            : curOp === "suitcase"
              ? `<div class="img-opener-stage img-opener-mini">
                   <div class="img-opener-glow"></div>
                   <div class="op-mech-shell op-suitcase-mech">
                     <div class="op-suitcase-interior-glow"></div>
                     <div class="op-rising-letter">
                       <div class="orl-kicker">✈ LDR EXPRESS</div>
                       <div class="orl-title">Rindu untuk ${esc(state.data.recipient)}</div>
                     </div>
                     <img class="op-mech-layer op-suitcase-base" src="${OPENER_ASSETS.suitcase}" alt="Preview Koper LDR" draggable="false" />
                     <img class="op-mech-layer op-suitcase-lid" src="${OPENER_ASSETS.suitcase}" alt="" aria-hidden="true" draggable="false" />
                     <div class="op-suitcase-badge font-hand">✈ ${esc(state.data.recipient)}</div>
                   </div>
                 </div>`
              : curOp === "bottle"
                ? `<div class="img-opener-stage img-opener-mini">
                     <div class="img-opener-glow"></div>
                     <div class="op-mech-shell op-bottle-mech">
                       <div class="op-rising-letter">
                         <div class="orl-kicker">Pesan Dalam Botol</div>
                         <div class="orl-title">Dari ${esc(state.data.sender)}</div>
                       </div>
                       <img class="op-mech-layer op-bottle-body" src="${OPENER_ASSETS.bottle}" alt="Preview Botol Pesan" draggable="false" />
                       <img class="op-mech-layer op-bottle-cork" src="${OPENER_ASSETS.bottle}" alt="" aria-hidden="true" draggable="false" />
                       <div class="op-bottle-pulse"></div>
                     </div>
                   </div>`
                : curOp === "diary"
                  ? `<div class="img-opener-stage img-opener-mini">
                       <div class="img-opener-glow"></div>
                       <div class="op-mech-shell op-diary-mech">
                         <div class="op-diary-spread">
                           <div class="op-diary-spread-title">Untuk ${esc(state.data.recipient)}</div>
                           <div class="op-diary-spread-body">${esc(truncateWords(state.data.letterBody || "Sebuah cerita kecil yang aku simpan khusus untukmu.", 58))}</div>
                           <div class="op-diary-spread-sig">${esc(state.data.sender)}</div>
                         </div>
                         <div class="op-diary-cover">
                           <img class="img-opener-art" src="${OPENER_ASSETS.diary}" alt="Preview Buku Harian" draggable="false" />
                           <div class="op-diary-plaque">
                             <div class="font-serif" style="color:#f4d89f;font-size:11px;font-weight:600;line-height:1.15;">${esc(state.data.recipient)}</div>
                             <div class="font-hand" style="color:rgba(252,244,234,0.86);font-size:10px;">${esc(state.data.sender)}</div>
                           </div>
                           <div class="op-diary-lock-glow"></div>
                         </div>
                       </div>
                     </div>`
                  : curOp === "cassette"
                    ? `<div class="img-opener-stage img-opener-mini">
                         <div class="img-opener-glow"></div>
                         <div class="op-mech-shell op-cassette-mech">
                           <div class="op-cassette-notes" aria-hidden="true">♪ ♫ ♪</div>
                           <div class="op-rising-letter">
                             <div class="orl-kicker">Side A • Mixtape</div>
                             <div class="orl-title">Untuk ${esc(state.data.recipient)}</div>
                           </div>
                           <img class="img-opener-art" src="${OPENER_ASSETS.cassette}" alt="Preview Kaset Mixtape" draggable="false" />
                           <div class="op-cassette-label-pill">
                             <div class="oc-side">SIDE A • MIXTAPE</div>
                             <div class="oc-name">For ${esc(state.data.recipient)}</div>
                           </div>
                           <span class="op-cassette-reel-ring l"></span>
                           <span class="op-cassette-reel-ring r"></span>
                           <div class="op-cassette-door"></div>
                         </div>
                       </div>`
                    : `<div class="mini-env">
                         ${state.data.ldrMode !== false ? `<div class="mini-env-air">AIR MAIL</div>` : ""}
                         <div class="mini-env-seal">♡</div>
                         <div class="font-hand" style="position:absolute;bottom:6px;left:0;right:0;text-align:center;font-size:12px;color:#5a2634;">${esc(state.data.sender)}</div>
                       </div>`;

    // Compute live countdown/duration badge for Tipe Hubungan
    let relStatusText = "";
    if (state.data.ldrMode !== false) {
      const targetTs = new Date((state.data.meetDate || "2027-01-10") + "T00:00:00").getTime();
      const diffDays = Math.max(0, Math.ceil((targetTs - Date.now()) / 86400000));
      relStatusText = diffDays === 0 ? "Hari ini waktunya bertemu ♡" : `H-${diffDays} menuju ${esc(state.data.meetLabel || "hari bertemu")}`;
    } else {
      const startTs = new Date((state.data.startDate || "2025-01-01") + "T00:00:00").getTime();
      const daysTog = Math.max(1, Math.floor((Date.now() - startTs) / 86400000));
      relStatusText = `${daysTog} hari penuh cerita bersama ♡`;
    }

    tabBody = `
      <div class="letter-ed-wrap">
        <div class="letter-ed-col">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Tema Warna</span>
              <span class="ed-sec-meta">${themeNameMap[state.data.theme] || "Burgundy"}</span>
            </div>
            <div class="theme-swatch-grid" style="margin-bottom:0;">
              <button type="button" data-th="burgundy" class="theme-swatch-btn ${state.data.theme === "burgundy" ? "active" : ""}">
                <span class="theme-preview-banner" style="background:radial-gradient(circle at 50% 18%,#781c36 0%,#460e1d 55%,#1e050c 100%);">
                  <span class="theme-check-pill">✓</span>
                  <span class="theme-preview-card" style="background:#fcf4ea;"><i style="background:#b8385c;width:72%;"></i><i style="background:#e4bd7a;width:48%;"></i></span>
                </span>
                <span class="theme-meta-box">
                  <span class="theme-meta-name">Burgundy</span>
                  <span class="theme-meta-sub">Beludru &amp; Emas</span>
                  <span class="theme-palette-dots"><i style="background:#460e1d;"></i><i style="background:#b8385c;"></i><i style="background:#e4bd7a;"></i></span>
                </span>
              </button>
              <button type="button" data-th="dusk" class="theme-swatch-btn ${state.data.theme === "dusk" ? "active" : ""}">
                <span class="theme-preview-banner" style="background:radial-gradient(circle at 50% 18%,#bc5724 0%,#5e2a13 55%,#241107 100%);">
                  <span class="theme-check-pill">✓</span>
                  <span class="theme-preview-card" style="background:#fff8ed;"><i style="background:#c9562b;width:72%;"></i><i style="background:#f7cf86;width:48%;"></i></span>
                </span>
                <span class="theme-meta-box">
                  <span class="theme-meta-name">Senja Emas</span>
                  <span class="theme-meta-sub">Hangat &amp; Amber</span>
                  <span class="theme-palette-dots"><i style="background:#5e2a13;"></i><i style="background:#c9562b;"></i><i style="background:#f7cf86;"></i></span>
                </span>
              </button>
              <button type="button" data-th="lavender" class="theme-swatch-btn ${state.data.theme === "lavender" ? "active" : ""}">
                <span class="theme-preview-banner" style="background:radial-gradient(circle at 50% 18%,#603fb0 0%,#2d1e5e 55%,#100b26 100%);">
                  <span class="theme-check-pill">✓</span>
                  <span class="theme-preview-card" style="background:#f9f5ff;"><i style="background:#7e4fd1;width:72%;"></i><i style="background:#e7d4a6;width:48%;"></i></span>
                </span>
                <span class="theme-meta-box">
                  <span class="theme-meta-name">Lavender</span>
                  <span class="theme-meta-sub">Malam &amp; Lilac</span>
                  <span class="theme-palette-dots"><i style="background:#2d1e5e;"></i><i style="background:#7e4fd1;"></i><i style="background:#e7d4a6;"></i></span>
                </span>
              </button>
              <button type="button" data-th="sage" class="theme-swatch-btn ${state.data.theme === "sage" ? "active" : ""}">
                <span class="theme-preview-banner" style="background:radial-gradient(circle at 50% 18%,#3d7058 0%,#1f3f31 55%,#0f1f18 100%);">
                  <span class="theme-check-pill">✓</span>
                  <span class="theme-preview-card" style="background:#f8fbf6;"><i style="background:#3c6e55;width:72%;"></i><i style="background:#e4cf9c;width:48%;"></i></span>
                </span>
                <span class="theme-meta-box">
                  <span class="theme-meta-name">Sage Botani</span>
                  <span class="theme-meta-sub">Zaitun &amp; Krem</span>
                  <span class="theme-palette-dots"><i style="background:#1f3f31;"></i><i style="background:#3c6e55;"></i><i style="background:#e4cf9c;"></i></span>
                </span>
              </button>
              <button type="button" data-th="rose" class="theme-swatch-btn ${state.data.theme === "rose" ? "active" : ""}">
                <span class="theme-preview-banner" style="background:radial-gradient(circle at 50% 18%,#b54d72 0%,#69233d 55%,#2b0c18 100%);">
                  <span class="theme-check-pill">✓</span>
                  <span class="theme-preview-card" style="background:#fff7fa;"><i style="background:#c4456d;width:72%;"></i><i style="background:#f2d5a7;width:48%;"></i></span>
                </span>
                <span class="theme-meta-box">
                  <span class="theme-meta-name">Rose Petal</span>
                  <span class="theme-meta-sub">Blush &amp; Sampanye</span>
                  <span class="theme-palette-dots"><i style="background:#69233d;"></i><i style="background:#c4456d;"></i><i style="background:#f2d5a7;"></i></span>
                </span>
              </button>
              <button type="button" data-th="midnight" class="theme-swatch-btn ${state.data.theme === "midnight" ? "active" : ""}">
                <span class="theme-preview-banner" style="background:radial-gradient(circle at 50% 18%,#2c4f8f 0%,#16284f 55%,#091124 100%);">
                  <span class="theme-check-pill">✓</span>
                  <span class="theme-preview-card" style="background:#f5f8ff;"><i style="background:#335ca8;width:72%;"></i><i style="background:#ebd096;width:48%;"></i></span>
                </span>
                <span class="theme-meta-box">
                  <span class="theme-meta-name">Midnight Star</span>
                  <span class="theme-meta-sub">Biru Malam &amp; Emas</span>
                  <span class="theme-palette-dots"><i style="background:#16284f;"></i><i style="background:#335ca8;"></i><i style="background:#ebd096;"></i></span>
                </span>
              </button>
            </div>
          </div>

          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Tipe Hubungan</span>
              <span class="ed-sec-meta">${state.data.ldrMode !== false ? "✈ LDR Aktif" : "♡ Klasik"}</span>
            </div>
            <div class="seg-track">
              <button type="button" data-ldr="on" class="seg-btn ${state.data.ldrMode !== false ? "active" : ""}">✈ Mode LDR</button>
              <button type="button" data-ldr="off" class="seg-btn ${state.data.ldrMode === false ? "active" : ""}">♡ Non-LDR (Klasik)</button>
            </div>
            ${
              state.data.ldrMode !== false
                ? `<div class="grid-2" style="margin-top:6px;">
                    <div><label class="field-lbl" for="edDate" style="margin-top:0;">Tanggal Bertemu</label><input id="edDate" type="date" class="field-input" value="${esc(state.data.meetDate || "2027-01-10")}" /></div>
                    <div><label class="field-lbl" for="edMeetLbl" style="margin-top:0;">Label Pertemuan</label><input id="edMeetLbl" class="field-input" value="${esc(state.data.meetLabel || "10 & 11 Januari 2027")}" /></div>
                  </div>`
                : `<div style="margin-top:6px;"><label class="field-lbl" for="edStartDate" style="margin-top:0;">Tanggal Mulai Bersama</label><input id="edStartDate" type="date" class="field-input" value="${esc(state.data.startDate || "2025-01-01")}" /></div>`
            }
            <div class="ldr-live-pill">
              <span>${state.data.ldrMode !== false ? "✈" : "♡"} <strong>${relStatusText}</strong></span>
              <span style="font-size:10px;color:var(--sub);">Aktif</span>
            </div>
          </div>

          <div class="ed-card-box">
            <div class="ed-sec-head" style="margin-bottom:9px;">
              <span class="ed-sec-title">Musik Latar</span>
              <span class="ed-sec-meta">${state.audioPlaying ? "♪ Diputar" : "Vol 45%"}</span>
            </div>
            <div class="music-strip">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <button id="miniAudioPlayBtn" type="button" class="music-play-mini" title="${state.audioPlaying ? "Jeda Musik" : "Coba Putar Musik"}">${state.audioPlaying ? "❚❚" : "▶"}</button>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${state.data.customAudio ? esc(state.data.customAudioName || "Audio Kustom") : "wave to earth — love."}</div>
                  <div style="font-size:10.5px;color:var(--sub);">${state.audioPlaying ? "Sedang diputar • otomatis saat dibuka" : "Klik ▶ untuk coba dengar"}</div>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                <label class="pill-btn pill-ghost-light" style="padding:6px 10px;font-size:11px;cursor:pointer;margin:0;">
                  Ganti MP3
                  <input id="edAudioFile" type="file" accept="audio/*" class="hidden" />
                </label>
                ${state.data.customAudio ? `<button id="clearAudioBtn" type="button" class="pill-btn pill-ghost-light" style="padding:6px 9px;font-size:11px;color:#b8334e;">Reset</button>` : ""}
              </div>
            </div>
          </div>
        </div>

        <div class="letter-ed-col">
          <div class="ed-card-box" style="height:100%;display:flex;flex-direction:column;">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Tipe Pembuka &amp; Kunci PIN</span>
              <span class="ed-sec-meta">${state.data.pinEnabled ? "🔒 PIN Aktif" : "Tanpa PIN"}</span>
            </div>

            <div class="opener-card-grid">
              <button type="button" data-opener="envelope" class="opener-opt-card ${curOp === "envelope" ? "active" : ""}">
                <span class="opener-opt-ico">✉</span>
                <span><div class="opener-opt-name">Amplop Lilin</div><div class="opener-opt-sub">Klasik romantis</div></span>
              </button>
              <button type="button" data-opener="giftbox" class="opener-opt-card ${curOp === "giftbox" ? "active" : ""}">
                <span class="opener-opt-ico">🎁</span>
                <span><div class="opener-opt-name">Kotak Kado</div><div class="opener-opt-sub">Beludru pita emas</div></span>
              </button>
              <button type="button" data-opener="parcel" class="opener-opt-card ${curOp === "parcel" ? "active" : ""}">
                <span class="opener-opt-ico">📮</span>
                <span><div class="opener-opt-name">Paket Pos</div><div class="opener-opt-sub">Kraft tali rami</div></span>
              </button>
              <button type="button" data-opener="shippingbox" class="opener-opt-card ${curOp === "shippingbox" ? "active" : ""}">
                <span class="opener-opt-ico">📦</span>
                <span><div class="opener-opt-name">Kardus Paket</div><div class="opener-opt-sub">Full solasi fragile</div></span>
              </button>
              <button type="button" data-opener="suitcase" class="opener-opt-card ${curOp === "suitcase" ? "active" : ""}">
                <span class="opener-opt-ico"><img class="opener-opt-thumb" src="${OPENER_ASSETS.suitcase}" alt="" /></span>
                <span><div class="opener-opt-name">Koper LDR</div><div class="opener-opt-sub">Kulit &amp; stiker kota</div></span>
              </button>
              <button type="button" data-opener="bottle" class="opener-opt-card ${curOp === "bottle" ? "active" : ""}">
                <span class="opener-opt-ico"><img class="opener-opt-thumb" src="${OPENER_ASSETS.bottle}" alt="" /></span>
                <span><div class="opener-opt-name">Botol Pesan</div><div class="opener-opt-sub">Surat gulung kaca</div></span>
              </button>
              <button type="button" data-opener="diary" class="opener-opt-card ${curOp === "diary" ? "active" : ""}">
                <span class="opener-opt-ico"><img class="opener-opt-thumb" src="${OPENER_ASSETS.diary}" alt="" /></span>
                <span><div class="opener-opt-name">Buku Harian</div><div class="opener-opt-sub">Jurnal beludru emas</div></span>
              </button>
              <button type="button" data-opener="cassette" class="opener-opt-card ${curOp === "cassette" ? "active" : ""}">
                <span class="opener-opt-ico"><img class="opener-opt-thumb" src="${OPENER_ASSETS.cassette}" alt="" /></span>
                <span><div class="opener-opt-name">Kaset Mixtape</div><div class="opener-opt-sub">Retro nostalgia</div></span>
              </button>
            </div>

            <div id="liveOpenerPreview" class="live-opener-stage" title="Ketuk untuk uji animasi buka">
              <div class="live-opener-badge-row">
                <span class="live-pill-tag">✦ Pratinjau Langsung</span>
                ${state.data.pinEnabled ? `<span class="live-pin-chip">🔒 PIN ${esc(state.data.pinCode || "1001")}</span>` : `<span class="live-pill-tag">${state.data.ldrMode !== false ? "✈ LDR" : "♡ Klasik"}</span>`}
              </div>
              <div class="live-stage-heading">
                <div class="live-stage-for">Untuk ${esc(state.data.recipient)}</div>
              </div>
              <div class="live-stage-center">${opPreview}</div>
              ${
                state.data.pinEnabled
                  ? `<div class="live-pin-preview-bar"><span class="dots">• • • •</span><span>${esc(state.data.pinHint || "Masukkan 4 digit PIN")}</span></div>`
                  : `<div class="live-stage-cta"><span>✦ Ketuk untuk uji buka</span></div>`
              }
            </div>

            <div class="pin-bar-box">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                <label class="field-lbl" style="margin:0;">Kunci PIN Opsional</label>
                <span style="font-size:10px;color:var(--sub);">${state.data.pinEnabled ? "Diminta sebelum kado terbuka" : "Langsung buka tanpa sandi"}</span>
              </div>
              <div class="seg-track" style="margin-bottom:${state.data.pinEnabled ? "8px" : "0"};">
                <button type="button" data-pintog="off" class="seg-btn ${!state.data.pinEnabled ? "active" : ""}">Tanpa PIN</button>
                <button type="button" data-pintog="on" class="seg-btn ${state.data.pinEnabled ? "active" : ""}">🔒 Pakai PIN (4 Digit)</button>
              </div>
              ${state.data.pinEnabled ? `<div class="grid-2">
                <div><label class="field-lbl" for="edPinCode" style="margin-top:2px;">Kode PIN</label><input id="edPinCode" type="text" inputmode="numeric" maxlength="4" class="field-input" value="${esc(state.data.pinCode || "1001")}" placeholder="1001" style="padding:6px 8px;font-size:12px;" /></div>
                <div><label class="field-lbl" for="edPinHint" style="margin-top:2px;">Petunjuk PIN</label><input id="edPinHint" type="text" maxlength="48" class="field-input" value="${esc(state.data.pinHint || "")}" placeholder="Tanggal jadian" style="padding:6px 8px;font-size:12px;" /></div>
              </div>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (tab === "photos") {
    const FILTERS = [
      { id: "none", lbl: "Asli" },
      { id: "warm", lbl: "Warm" },
      { id: "vintage", lbl: "Vintage" },
      { id: "bw", lbl: "B&W" }
    ];
    const ALIGNS = [
      { id: "top", lbl: "Atas", x: 50, y: 15 },
      { id: "center", lbl: "Tengah", x: 50, y: 50 },
      { id: "bottom", lbl: "Bawah", x: 50, y: 85 },
      { id: "left", lbl: "Kiri", x: 18, y: 50 },
      { id: "right", lbl: "Kanan", x: 82, y: 50 }
    ];
    tabBody = `
      <div class="photos-ed-wrap">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <div style="font-size:12.5px;font-weight:600;color:var(--ink);">Scrapbook Polaroid &amp; Posisi Foto</div>
            <div style="font-size:11px;color:var(--sub);">Geser langsung gambar di dalam bingkai untuk <em>align</em> fokus, atau pindah urutan kartu (Foto #1 jadi Puzzle 3×3).</div>
          </div>
          <label class="pill-btn pill-rose" style="padding:8px 15px;font-size:12px;">
            + Unggah Foto
            <input id="edPhotoFile" type="file" accept="image/*" class="hidden" />
          </label>
        </div>
        <div class="photos-ed-grid">
          ${state.data.photos
            .map((p, i) => {
              const px = typeof p.posX === "number" ? p.posX : 50;
              const py = typeof p.posY === "number" ? p.posY : 50;
              const flt = p.filter || "none";
              const total = state.data.photos.length;
              return `
              <div class="polaroid-ed-card">
                <div class="washi-tape"></div>
                <div class="photo-ed-head">
                  <span class="photo-badge">${i === 0 ? "#1 • Puzzle & Polaroid" : `Foto #${i + 1}`}</span>
                  <div class="photo-move-btns">
                    <button data-pmove="${i}:-1" type="button" class="mini-icon-btn" title="Pindah ke kiri / atas" ${i === 0 ? "disabled" : ""}>←</button>
                    <button data-pmove="${i}:1" type="button" class="mini-icon-btn" title="Pindah ke kanan / bawah" ${i === total - 1 ? "disabled" : ""}>→</button>
                    <button data-pdel="${i}" type="button" class="mini-icon-btn danger" title="Hapus foto">&times;</button>
                  </div>
                </div>

                <div class="photo-ed-frame" data-pframe="${i}">
                  <img src="${esc(p.src)}" alt="" class="flt-${esc(flt)}" style="object-position:${px}% ${py}%;" />
                  <span class="photo-drag-hint">Geser fokus (${Math.round(px)}%, ${Math.round(py)}%)</span>
                </div>

                <div class="align-bar">
                  ${ALIGNS.map((a) => {
                    const isAct = Math.abs(px - a.x) <= 8 && Math.abs(py - a.y) <= 8;
                    return `<button type="button" data-palign="${i}:${a.x}:${a.y}" class="align-pill ${isAct ? "active" : ""}">${a.lbl}</button>`;
                  }).join("")}
                </div>

                <div class="align-bar">
                  ${FILTERS.map((f) => `<button type="button" data-pflt="${i}:${f.id}" class="align-pill ${flt === f.id ? "active" : ""}">${f.lbl}</button>`).join("")}
                </div>

                <input data-pdate="${i}" type="text" class="field-input" value="${esc(p.date || "")}" placeholder="Tanggal / Nama Momen" style="padding:6px 9px;font-size:11.5px;" />
                <input data-pcap="${i}" type="text" class="field-input" value="${esc(p.caption || "")}" placeholder="Tulis cerita singkat..." style="padding:7px 9px;font-size:12px;" />
              </div>`;
            })
            .join("")}
        </div>
      </div>
    `;
  } else if (tab === "reasons") {
    const reasons = getReasonsList();
    const openWhen = getOpenWhenList();
    const subMode = state.edReasonSub === "openwhen" ? "openwhen" : "reasons";
    const selR = Math.min(state.reasonIdx || 0, Math.max(0, reasons.length - 1));
    const selOw = Math.min(state.edSelOw || 0, Math.max(0, openWhen.length - 1));
    const curOw = openWhen[selOw] || { title: "", body: "" };
    tabBody = `
      <div class="seg-track" style="margin-bottom:12px;">
        <button type="button" data-rsub="reasons" class="seg-btn ${subMode === "reasons" ? "active" : ""}">♡ Kartu Alasan (${reasons.length})</button>
        <button type="button" data-rsub="openwhen" class="seg-btn ${subMode === "openwhen" ? "active" : ""}">✉ Amplop Buka Saat (${openWhen.length})</button>
      </div>
      ${subMode === "reasons" ? `
      <div class="studio-2col">
        <div class="studio-col-left">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Pratinjau Kartu</span>
              <span class="ed-sec-badge">#${selR + 1} / ${reasons.length}</span>
            </div>
            <div id="edReasonPreviewCard" class="reason-card-stage" role="button" tabindex="0" style="min-height:158px;">
              <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:var(--gold);margin-bottom:8px;">ALASAN ${selR + 1} / ${reasons.length}</div>
              <div id="edReasonPreviewText" class="font-serif" style="font-size:18.5px;line-height:1.38;font-style:italic;">"${esc(reasons[selR] || "Tulis alasan pertamamu...")}"</div>
              <div style="font-size:10px;opacity:0.72;margin-top:12px;">Ketuk kartu untuk lihat berikutnya →</div>
            </div>
          </div>
        </div>
        <div class="studio-col-right">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Pilih Kartu untuk Diedit</span>
              <button id="addReasonBtn" type="button" class="pill-btn pill-gold" style="padding:4px 10px;font-size:10.5px;">+ Kartu</button>
            </div>
            <div class="studio-chip-row">
              ${reasons.map((_, i) => `<button type="button" data-pick-reason="${i}" class="studio-num-chip ${i === selR ? "active" : ""}">#${i + 1}</button>`).join("")}
            </div>
            <div class="studio-list-item" style="margin-bottom:10px;">
              <div class="studio-list-head">
                <span class="studio-list-idx">Isi Kartu #${selR + 1}</span>
                <button type="button" data-del-reason="${selR}" class="studio-del-mini">Hapus</button>
              </div>
              <textarea id="edActiveReasonTa" rows="3" data-edit-reason="${selR}" class="field-textarea" style="font-size:12.5px;padding:8px 10px;">${esc(reasons[selR] || "")}</textarea>
            </div>
            <div style="font-size:10.5px;font-weight:700;color:var(--sub);margin-bottom:6px;">Ide Cepat (Ketuk untuk isi):</div>
            <div class="studio-chip-row" style="margin-bottom:4px;">
              <button type="button" data-rpreset="Caramu membuat hari-hari biasa terasa selalu layak dirayakan." class="studio-preset-chip">✦ Romantis</button>
              <button type="button" data-rpreset="Meski jarak memisahkan, kabarmu selalu jadi rumah paling tenang." class="studio-preset-chip">✈ LDR Hangat</button>
              <button type="button" data-rpreset="Senyummu yang selalu berhasil menghapus lelahku dalam sekejap." class="studio-preset-chip">♡ Manis</button>
            </div>
            <details class="ed-collapse">
              <summary><span>Pengaturan Judul &amp; Subjudul Modal</span><span>▾</span></summary>
              <label class="field-lbl" for="edReasonsTitle" style="margin-top:0;">Judul Modal</label>
              <input id="edReasonsTitle" type="text" class="field-input" value="${esc(state.data.reasonsTitle || "Alasan Aku Memilihmu")}" />
              <label class="field-lbl" for="edReasonsSub">Subjudul</label>
              <input id="edReasonsSub" type="text" class="field-input" value="${esc(state.data.reasonsSub || "Ketuk kartu atau tombol navigasi untuk membaca tiap alasan.")}" />
            </details>
          </div>
        </div>
      </div>` : `
      <div class="studio-2col">
        <div class="studio-col-left">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Koleksi Amplop Buka Saat</span>
              <button id="addOpenWhenBtn" type="button" class="pill-btn pill-gold" style="padding:4px 10px;font-size:10.5px;">+ Amplop</button>
            </div>
            <div class="ow-mini-grid">
              ${openWhen.map((o, i) => `
                <button type="button" data-pick-ow="${i}" class="ow-mini-card ${i === selOw ? "active" : ""}">
                  <div style="font-size:10px;font-weight:700;color:var(--rose-deep);margin-bottom:3px;">✉ Amplop #${i + 1}</div>
                  <div style="font-size:12px;font-weight:700;color:var(--ink);line-height:1.3;">${esc(o.title || "Buka saat...")}</div>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="studio-col-right">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Edit Amplop #${selOw + 1}</span>
              <button type="button" data-del-ow="${selOw}" class="studio-del-mini">Hapus</button>
            </div>
            <label class="field-lbl" style="margin-top:0;">Judul Amplop</label>
            <input type="text" data-ow-title="${selOw}" class="field-input" value="${esc(curOw.title)}" placeholder="Buka saat kamu rindu..." style="margin-bottom:8px;" />
            <label class="field-lbl" style="margin-top:0;">Isi Pesan Rahasia</label>
            <textarea rows="4" data-ow-body="${selOw}" class="field-textarea" placeholder="Tulis pesan hangat di dalam amplop...">${esc(curOw.body)}</textarea>
          </div>
        </div>
      </div>`}
    `;
  } else if (tab === "coupons") {
    const coupons = getCouponsList();
    const selC = Math.min(state.edSelCoupon || 0, Math.max(0, coupons.length - 1));
    const curC = coupons[selC] || { title: "", desc: "" };
    tabBody = `
      <div class="studio-2col">
        <div class="studio-col-left">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Galeri Tiket Kupon</span>
              <span class="ed-sec-badge">Ketuk tiket untuk edit</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${coupons.map((c, i) => `
                <div data-pick-coupon="${i}" class="coupon-ticket ${i === selC ? "is-sel" : ""}" role="button" tabindex="0">
                  <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${esc(c.title || "Judul Kupon")}</div>
                  <div class="coupon-ticket-desc">${esc(c.desc || "Deskripsi kupon...")}</div>
                  <span class="coupon-stamp" style="font-size:9px;">${i === selC ? "DIEDIT ✎" : "BERLAKU ♡"}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="studio-col-right">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Edit Kupon #${selC + 1}</span>
              <div style="display:flex;gap:6px;align-items:center;">
                <button id="addCouponBtn" type="button" class="pill-btn pill-gold" style="padding:4px 10px;font-size:10.5px;">+ Baru</button>
                <button type="button" data-del-coupon="${selC}" class="studio-del-mini">Hapus</button>
              </div>
            </div>
            <label class="field-lbl" style="margin-top:0;">Nama Kupon</label>
            <input type="text" data-cp-title="${selC}" class="field-input" value="${esc(curC.title)}" placeholder="mis. Pelukan Tanpa Batas" style="margin-bottom:8px;" />
            <label class="field-lbl" style="margin-top:0;">Deskripsi Singkat</label>
            <textarea rows="2" data-cp-desc="${selC}" class="field-textarea" placeholder="Syarat atau cara klaim kupon...">${esc(curC.desc)}</textarea>

            <div style="font-size:10.5px;font-weight:700;color:var(--sub);margin:10px 0 6px;">Tambah Cepat Template Kupon:</div>
            <div class="studio-chip-row">
              <button type="button" data-cpreset="Traktir Kopi Favorit|Aku yang bayar kopi &amp; camilan pilihanmu kapan pun kita ketemu." class="studio-preset-chip">+ Traktir Kopi</button>
              <button type="button" data-cpreset="Pijat Bahu 15 Menit|Berlaku setiap kali kamu lelah—tanpa protes dan penuh sayang." class="studio-preset-chip">+ Pijat Bahu</button>
              <button type="button" data-cpreset="Video Call Tanpa Batas|Bebas telpon kapan saja saat kangen, bahkan tengah malam." class="studio-preset-chip">+ Video Call</button>
              <button type="button" data-cpreset="Jalan Sore Berdua|Pilih tempat favoritmu, kita jalan santai tanpa buru-buru." class="studio-preset-chip">+ Jalan Sore</button>
            </div>

            <details class="ed-collapse">
              <summary><span>Judul Modal &amp; Reset Klaim</span><span>▾</span></summary>
              <label class="field-lbl" for="edCouponsTitle" style="margin-top:0;">Judul Modal Kupon</label>
              <input id="edCouponsTitle" type="text" class="field-input" value="${esc(state.data.couponsTitle || "Kupon Cinta Untukmu")}" />
              <label class="field-lbl" for="edCouponsSub">Subjudul</label>
              <input id="edCouponsSub" type="text" class="field-input" value="${esc(state.data.couponsSub || "Ketuk kupon mana saja untuk mengklaimnya—berlaku selamanya.")}" />
              <button id="resetCouponsClaimBtn" type="button" class="pill-btn pill-ghost-light" style="width:100%;margin-top:8px;padding:7px;font-size:11px;">Reset Status Klaim di Perangkat Ini</button>
            </details>
          </div>
        </div>
      </div>
    `;
  } else if (tab === "capsule") {
    const savedWishes = getSavedWishes();
    tabBody = `
      <div class="studio-2col">
        <div class="studio-col-left">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Pratinjau Kapsul Bintang</span>
              <span class="ed-sec-badge">✦ Live</span>
            </div>
            <div class="capsule-star-preview">
              <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);margin-bottom:4px;">✦ KAPSUL HARAPAN ✦</div>
              <div id="capPrevTitle" class="font-serif" style="font-size:21px;font-weight:600;color:var(--paper);">${esc(state.data.capsuleTitle || "Kapsul Harapan 2027")}</div>
              <div id="capPrevSub" style="font-size:11.5px;color:rgba(252,244,234,0.78);margin:5px 0 12px;line-height:1.45;">${esc(state.data.capsuleSub || "Tulis satu harapan atau tempat yang ingin kita kunjungi bersama di 2027.")}</div>
              ${state.data.capsuleSenderWish ? `
                <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(228,189,122,0.45);border-radius:11px;padding:9px 11px;margin-bottom:10px;font-size:12px;font-style:italic;color:var(--paper);">
                  <div style="font-size:9.5px;font-style:normal;letter-spacing:0.08em;text-transform:uppercase;color:var(--gold);margin-bottom:3px;">Harapan dari ${esc(state.data.sender || "Aku")}</div>
                  "${esc(state.data.capsuleSenderWish)}"
                </div>
              ` : ""}
              <div style="background:rgba(255,255,255,0.92);border-radius:10px;padding:9px 11px;font-size:11.5px;color:var(--sub);text-align:left;">
                ${esc(state.data.capsulePlaceholder || "Semoga di 2027 kita bisa...")}
              </div>
            </div>
          </div>
        </div>

        <div class="studio-col-right">
          <div class="ed-card-box">
            <div class="ed-sec-head">
              <span class="ed-sec-title">Tema Kapsul Cepat</span>
            </div>
            <div class="studio-chip-row">
              <button type="button" data-captheme="Kapsul Harapan 2027|Tulis satu harapan atau tempat yang ingin kita kunjungi bersama di 2027.|Semoga di 2027 kita bisa..." class="studio-preset-chip">✦ Kapsul 2027</button>
              <button type="button" data-captheme="Bucket List LDR Kita|Tulis 1 tempat atau momen yang paling ingin kamu lakukan saat kita bertemu.|Saat ketemu nanti aku mau..." class="studio-preset-chip">✈ Bucket List LDR</button>
              <button type="button" data-captheme="Janji Kecil Kita|Simpan satu janji manis untuk kita rayakan bareng tahun depan.|Janji kita tahun depan..." class="studio-preset-chip">♡ Janji Kita</button>
            </div>

            <label class="field-lbl" for="edCapSenderWish" style="margin-top:6px;">Harapan Pembuka Darimu</label>
            <textarea id="edCapSenderWish" rows="3" class="field-textarea" placeholder="Tulis satu harapan darimu agar pasangan membacanya di dalam kapsul...">${esc(state.data.capsuleSenderWish || "")}</textarea>
            <div class="studio-chip-row" style="margin-top:8px;">
              <button type="button" data-capwish="Semoga jarak kita segera berakhir dan kita bisa rayakan hari-hari biasa berdua." class="studio-preset-chip">✦ Cepat bertemu</button>
              <button type="button" data-capwish="Semoga tahun ini kita bisa liburan bareng ke tempat impianmu." class="studio-preset-chip">✦ Liburan bareng</button>
              <button type="button" data-capwish="Semoga kita selalu saling memilih di setiap musim yang datang." class="studio-preset-chip">✦ Menua bersama</button>
            </div>

            <details class="ed-collapse">
              <summary><span>Ubah Teks Judul, Prompt &amp; Data Lokal (${savedWishes.length})</span><span>▾</span></summary>
              <label class="field-lbl" for="edCapTitle" style="margin-top:0;">Judul Kapsul</label>
              <input id="edCapTitle" type="text" class="field-input" value="${esc(state.data.capsuleTitle || "Kapsul Harapan 2027")}" />
              <label class="field-lbl" for="edCapSub">Kalimat Ajakan</label>
              <input id="edCapSub" type="text" class="field-input" value="${esc(state.data.capsuleSub || "Tulis satu harapan atau tempat yang ingin kita kunjungi bersama di 2027.")}" />
              <label class="field-lbl" for="edCapPh">Placeholder Kotak Tulis</label>
              <input id="edCapPh" type="text" class="field-input" value="${esc(state.data.capsulePlaceholder || "Semoga di 2027 kita bisa...")}" />
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:8px;border-top:1px solid rgba(168,124,96,0.16);">
                <span style="font-size:11px;color:var(--sub);">Tersimpan lokal: <strong>${savedWishes.length}</strong></span>
                <button id="clearSavedWishesBtn" type="button" class="pill-btn pill-ghost-light" style="padding:5px 10px;font-size:10.5px;">Bersihkan</button>
              </div>
            </details>
          </div>
        </div>
      </div>
    `;
  }

  stage.innerHTML = `
    <div class="stationery-card studio-fixed-shell">
      <div class="atelier-header">
        <h1 class="card-title">Rangkai Surat &amp; Buketmu</h1>
        <p class="atelier-subtitle">Susun bunga, tulis surat, dan atur tema kado sebelum dibagikan.</p>
      </div>

      <div class="ed-tabs" role="tablist" aria-label="Menu Studio">
        <button type="button" role="tab" aria-selected="${tab === "bouquet"}" data-edtab="bouquet" class="ed-tab ${tab === "bouquet" ? "active" : ""}"><span class="tab-num">1</span><span>Buket</span></button>
        <button type="button" role="tab" aria-selected="${tab === "letter"}" data-edtab="letter" class="ed-tab ${tab === "letter" ? "active" : ""}"><span class="tab-num">2</span><span>Surat</span></button>
        <button type="button" role="tab" aria-selected="${tab === "theme"}" data-edtab="theme" class="ed-tab ${tab === "theme" ? "active" : ""}"><span class="tab-num">3</span><span>Tema</span></button>
        <button type="button" role="tab" aria-selected="${tab === "photos"}" data-edtab="photos" class="ed-tab ${tab === "photos" ? "active" : ""}"><span class="tab-num">4</span><span>Foto</span></button>
        <button type="button" role="tab" aria-selected="${tab === "reasons"}" data-edtab="reasons" class="ed-tab ${tab === "reasons" ? "active" : ""}"><span class="tab-num">5</span><span>Alasan</span></button>
        <button type="button" role="tab" aria-selected="${tab === "coupons"}" data-edtab="coupons" class="ed-tab ${tab === "coupons" ? "active" : ""}"><span class="tab-num">6</span><span>Kupon</span></button>
        <button type="button" role="tab" aria-selected="${tab === "capsule"}" data-edtab="capsule" class="ed-tab ${tab === "capsule" ? "active" : ""}"><span class="tab-num">7</span><span>Kapsul</span></button>
      </div>

      <div class="studio-body-slot">${tabBody}</div>

      <div class="nav-row studio-footer-bar">
        <button id="edPreviewBtn" type="button" class="pill-btn pill-ghost-light">Lihat Preview</button>
        <button id="edQrBtn" type="button" class="pill-btn pill-gold">Simpan &amp; QR Kado</button>
      </div>
    </div>
  `;

  // Keep active studio tab visible in horizontal mobile rail
  const activeEdTab = stage.querySelector(".ed-tab.active");
  if (activeEdTab && typeof activeEdTab.scrollIntoView === "function") {
    activeEdTab.scrollIntoView({ behavior: "auto", block: "nearest", inline: "center" });
  }

  // Wire Editor Tabs
  stage.querySelectorAll("[data-edtab]").forEach((b) => {
    b.addEventListener("click", () => { state.editorTab = b.dataset.edtab; render(); });
  });
  document.getElementById("edPreviewBtn").addEventListener("click", () => setMode("recipient"));
  document.getElementById("edQrBtn").addEventListener("click", openQrModal);

  if (tab === "bouquet") {
    wireBouquetDragging();
    stage.querySelectorAll("[data-bqpanel]").forEach((b) => {
      b.addEventListener("click", () => { state.bqPanel = b.dataset.bqpanel; render(); });
    });
    const autoBtn = document.getElementById("autoArrangeBtn");
    if (autoBtn) autoBtn.addEventListener("click", autoArrangeBouquet);
    stage.querySelectorAll("[data-green]").forEach((b) => {
      b.addEventListener("click", () => applyGreeneryStyle(b.dataset.green));
    });
    stage.querySelectorAll("[data-cstyle]").forEach((b) => {
      b.addEventListener("click", () => {
        state.data.bouquetCardStyle = b.dataset.cstyle;
        saveData();
        chime(587.33);
        render();
      });
    });
    const bqNoteInp = document.getElementById("edBqNote");
    if (bqNoteInp) {
      bqNoteInp.addEventListener("input", () => {
        state.data.bouquetNote = bqNoteInp.value;
        saveData();
        const mini = document.querySelector("#editorBouquetBox .bq-mini-card .font-hand");
        if (mini) mini.textContent = truncateWords(bqNoteInp.value || "Untukmu ♡", 44);
      });
    }
    stage.querySelectorAll("[data-wrap]").forEach((b) => {
      b.addEventListener("click", () => {
        pushUndo();
        state.data.wrapperStyle = b.dataset.wrap;
        saveData();
        chime(587.33);
        render();
      });
    });
    stage.querySelectorAll("[data-preset]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = BOUQUET_PRESETS[b.dataset.preset];
        if (!p) return;
        pushUndo();
        state.data.wrapperStyle = p.wrapperStyle;
        state.data.bouquet = JSON.parse(JSON.stringify(p.stems));
        state.selectedStemUid = state.data.bouquet[0].uid;
        saveData();
        chime(659.25);
        showToast("Preset buket diterapkan!");
        render();
      });
    });
    stage.querySelectorAll("[data-seluid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedStemUid = Number(btn.dataset.seluid);
        render();
      });
    });
    const undoBtn = document.getElementById("undoBqBtn");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (!state.undoStack.length) return;
        const prev = JSON.parse(state.undoStack.pop());
        state.data.wrapperStyle = prev.wrapperStyle || "classic";
        state.data.bouquet = prev.bouquet;
        state.selectedStemUid = prev.bouquet[0] ? prev.bouquet[0].uid : null;
        saveData();
        render();
      });
    }
    stage.querySelectorAll("[data-fcat]").forEach((b) => {
      b.addEventListener("click", () => { state.flowerCat = b.dataset.fcat; render(); });
    });
    stage.querySelectorAll("[data-toggle-f]").forEach((el) => {
      const handleToggle = () => toggleFlowerCard(el.dataset.toggleF);
      el.addEventListener("click", handleToggle);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          handleToggle();
        }
      });
    });
    stage.querySelectorAll("[data-inc-f]").forEach((b) => {
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        addFlowerStem(b.dataset.incF);
      });
    });
    stage.querySelectorAll("[data-dec-f]").forEach((b) => {
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        removeOneFlowerStem(b.dataset.decF);
      });
    });

    const rotSlider = document.getElementById("stemRotRange");
    const scaleSlider = document.getElementById("stemScaleRange");
    const mirrorBtn = document.getElementById("stemMirrorBtn");
    const backBtn = document.getElementById("stemBackBtn");
    const frontBtn = document.getElementById("stemFrontBtn");
    const dupBtn = document.getElementById("stemDupBtn");
    const delBtn = document.getElementById("stemDelBtn");
    const cur = state.data.bouquet.find((s) => s.uid === state.selectedStemUid);

    if (rotSlider && cur) {
      rotSlider.addEventListener("input", () => {
        cur.rot = Number(rotSlider.value);
        saveData();
        updateStemTransformDom(cur);
        rotSlider.nextElementSibling.textContent = `${cur.rot}°`;
      });
    }
    if (scaleSlider && cur) {
      scaleSlider.addEventListener("input", () => {
        cur.scale = Number(scaleSlider.value);
        saveData();
        updateStemTransformDom(cur);
        scaleSlider.nextElementSibling.textContent = `${Math.round(cur.scale * 100)}%`;
      });
    }
    if (mirrorBtn && cur) {
      mirrorBtn.addEventListener("click", () => {
        pushUndo();
        cur.flipX = !cur.flipX;
        saveData();
        chime(523.25);
        render();
      });
    }
    if (backBtn && cur) {
      backBtn.addEventListener("click", () => {
        pushUndo();
        const minZ = state.data.bouquet.reduce((m, s) => Math.min(m, s.z || 5), 5);
        cur.z = Math.max(2, minZ - 1);
        saveData();
        render();
      });
    }
    if (frontBtn && cur) {
      frontBtn.addEventListener("click", () => {
        pushUndo();
        const maxZ = state.data.bouquet.reduce((m, s) => Math.max(m, s.z || 5), 5);
        cur.z = Math.min(35, maxZ + 1);
        saveData();
        render();
      });
    }
    if (dupBtn && cur) {
      dupBtn.addEventListener("click", () => {
        if (state.data.bouquet.length >= 14) return showToast("Maksimal 14 tangkai ya.");
        pushUndo();
        const uid = Date.now() + Math.floor(Math.random() * 1000);
        const maxZ = state.data.bouquet.reduce((m, s) => Math.max(m, s.z || 5), 5);
        state.data.bouquet.push({
          uid,
          flowerId: cur.flowerId,
          x: Math.min(110, Math.max(-110, -cur.x || 24)),
          y: cur.y,
          rot: -cur.rot,
          scale: cur.scale,
          z: Math.min(35, maxZ + 1),
          flipX: !cur.flipX
        });
        state.selectedStemUid = uid;
        saveData();
        chime(659.25);
        showToast("Tangkai diduplikat & di-mirror!");
        render();
      });
    }
    if (delBtn && cur) {
      delBtn.addEventListener("click", () => {
        if (state.data.bouquet.length <= 1) return showToast("Sisakan minimal 1 bunga ya.");
        pushUndo();
        state.data.bouquet = state.data.bouquet.filter((s) => s.uid !== cur.uid);
        state.selectedStemUid = state.data.bouquet[0].uid;
        saveData();
        render();
      });
    }
  } else if (tab === "letter") {
    const bind = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => { state.data[key] = el.value; saveData(); });
    };
    bind("edRec", "recipient");
    bind("edSen", "sender");
    bind("edTitle", "letterTitle");
    bind("edBody", "letterBody");
    bind("edPs", "psNote");
    stage.querySelectorAll("[data-lstyle]").forEach((b) => {
      b.addEventListener("click", () => {
        state.data.letterStyle = b.dataset.lstyle;
        saveData(); chime(587.33); render();
      });
    });
    const bodyEl = document.getElementById("edBody");
    const wcEl = document.getElementById("edWordCount");
    const titleEl = document.getElementById("edTitle");
    const lpPrev = document.getElementById("livePaperPreview");
    const syncPaperPrev = () => {
      if (!lpPrev) return;
      const t = (state.data.letterTitle || "Untukmu");
      const b = (state.data.letterBody || "").slice(0, 110);
      lpPrev.innerHTML = `<div class="font-serif" style="font-size:13.5px;font-weight:700;line-height:1.25;">${esc(t)}</div><div style="font-size:10.5px;opacity:0.84;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.45;">${esc(b)}...</div>`;
    };
    if (titleEl) titleEl.addEventListener("input", syncPaperPrev);
    if (bodyEl && wcEl) {
      bodyEl.addEventListener("input", () => {
        const w = bodyEl.value.trim() ? bodyEl.value.trim().split(/\s+/).length : 0;
        wcEl.textContent = `${w} kata`;
        syncPaperPrev();
      });
    }
  } else if (tab === "theme") {
    stage.querySelectorAll("[data-th]").forEach((b) => {
      b.addEventListener("click", () => { state.data.theme = b.dataset.th; saveData(); render(); });
    });
    const bind = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => { state.data[key] = el.value; saveData(); });
    };
    stage.querySelectorAll("[data-ldr]").forEach((b) => {
      b.addEventListener("click", () => {
        state.data.ldrMode = b.dataset.ldr === "on";
        saveData();
        chime(587.33);
        render();
      });
    });
    const miniPlay = document.getElementById("miniAudioPlayBtn");
    if (miniPlay) {
      miniPlay.addEventListener("click", () => {
        toggleSound(!state.audioPlaying);
        render();
      });
    }
    const liveOp = document.getElementById("liveOpenerPreview");
    if (liveOp) {
      liveOp.addEventListener("click", () => {
        const isOpen = liveOp.classList.toggle("test-open");
        const ctaSpan = liveOp.querySelector(".live-stage-cta span");
        if (ctaSpan) ctaSpan.textContent = isOpen ? "Ketuk untuk tutup kembali" : "Ketuk untuk uji buka";
        if (isOpen) spawnSparkleBurst(liveOp, 50, 46);
        chime(isOpen ? 659.25 : 523.25);
      });
    }
    stage.querySelectorAll("[data-opener]").forEach((b) => {
      b.addEventListener("click", () => {
        state.data.openerStyle = b.dataset.opener;
        saveData(); chime(587.33); render();
      });
    });
    stage.querySelectorAll("[data-pintog]").forEach((b) => {
      b.addEventListener("click", () => {
        state.data.pinEnabled = b.dataset.pintog === "on";
        state.pinUnlocked = false;
        saveData(); chime(587.33); render();
      });
    });
    const pinCodeEl = document.getElementById("edPinCode");
    if (pinCodeEl) pinCodeEl.addEventListener("input", () => {
      pinCodeEl.value = pinCodeEl.value.replace(/[^0-9]/g, "").slice(0, 4);
      state.data.pinCode = pinCodeEl.value || "1001";
      saveData();
    });
    const pinHintEl = document.getElementById("edPinHint");
    if (pinHintEl) pinHintEl.addEventListener("input", () => {
      state.data.pinHint = pinHintEl.value;
      saveData();
    });
    bind("edDate", "meetDate");
    bind("edMeetLbl", "meetLabel");
    bind("edStartDate", "startDate");
    const audUp = document.getElementById("edAudioFile");
    if (audUp) {
      audUp.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        if (f.size > 6 * 1024 * 1024) {
          showToast("Ukuran MP3 maksimal 6MB agar ringan di HP ya.");
          return;
        }
        const r = new FileReader();
        r.onload = () => {
          state.data.customAudio = r.result;
          state.data.customAudioName = f.name;
          saveData();
          if (state.audioPlaying) { stopAllMusic(); state.audioPlaying = false; toggleSound(true); }
          render();
          showToast("Audio lokal (45%) terpasang!");
        };
        r.readAsDataURL(f);
        e.target.value = "";
      });
    }
    const clrAud = document.getElementById("clearAudioBtn");
    if (clrAud) {
      clrAud.addEventListener("click", () => {
        state.data.customAudio = "";
        state.data.customAudioName = "";
        saveData();
        if (state.audioPlaying) { stopAllMusic(); state.audioPlaying = false; toggleSound(true); }
        render();
        showToast("Kembali ke wave to earth - love. (45%)");
      });
    }
  } else if (tab === "photos") {
    const up = document.getElementById("edPhotoFile");
    if (up) {
      up.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          state.data.photos.push({ src: r.result, date: "Momen Baru", caption: "Kenangan spesial kita.", posX: 50, posY: 50, filter: "warm", tilt: (state.data.photos.length % 2 === 0 ? -1.5 : 1.5) });
          saveData();
          chime(659.25);
          render();
          showToast("Foto Polaroid ditambahkan!");
        };
        r.readAsDataURL(f);
        e.target.value = "";
      });
    }
    stage.querySelectorAll("[data-pmove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [idxStr, dirStr] = btn.dataset.pmove.split(":");
        const idx = Number(idxStr);
        const target = idx + Number(dirStr);
        if (target < 0 || target >= state.data.photos.length) return;
        [state.data.photos[idx], state.data.photos[target]] = [state.data.photos[target], state.data.photos[idx]];
        saveData();
        chime(587.33);
        render();
        if (target === 0 || idx === 0) showToast("Urutan foto & Puzzle #1 diperbarui!");
      });
    });
    stage.querySelectorAll("[data-palign]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [i, x, y] = btn.dataset.palign.split(":").map(Number);
        state.data.photos[i].posX = x;
        state.data.photos[i].posY = y;
        saveData();
        render();
      });
    });
    stage.querySelectorAll("[data-pflt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [iStr, flt] = btn.dataset.pflt.split(":");
        state.data.photos[Number(iStr)].filter = flt;
        saveData();
        render();
      });
    });
    // Direct drag inside Polaroid frame to pan & align image focal point smoothly
    stage.querySelectorAll("[data-pframe]").forEach((frame) => {
      frame.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const i = Number(frame.dataset.pframe);
        const p = state.data.photos[i];
        if (!p) return;
        frame.setPointerCapture(e.pointerId);
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = typeof p.posX === "number" ? p.posX : 50;
        const origY = typeof p.posY === "number" ? p.posY : 50;
        const img = frame.querySelector("img");
        const hint = frame.querySelector(".photo-drag-hint");

        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          p.posX = Math.max(0, Math.min(100, Math.round(origX - dx * 0.45)));
          p.posY = Math.max(0, Math.min(100, Math.round(origY - dy * 0.45)));
          if (img) img.style.objectPosition = `${p.posX}% ${p.posY}%`;
          if (hint) hint.textContent = `Geser fokus (${p.posX}%, ${p.posY}%)`;
        };
        const onUp = () => {
          frame.removeEventListener("pointermove", onMove);
          frame.removeEventListener("pointerup", onUp);
          frame.removeEventListener("pointercancel", onUp);
          saveData();
          render();
        };
        frame.addEventListener("pointermove", onMove);
        frame.addEventListener("pointerup", onUp);
        frame.addEventListener("pointercancel", onUp);
      });
    });
    stage.querySelectorAll("[data-pdate]").forEach((inp) => {
      inp.addEventListener("input", () => { state.data.photos[Number(inp.dataset.pdate)].date = inp.value; saveData(); });
    });
    stage.querySelectorAll("[data-pcap]").forEach((inp) => {
      inp.addEventListener("input", () => { state.data.photos[Number(inp.dataset.pcap)].caption = inp.value; saveData(); });
    });
    stage.querySelectorAll("[data-pdel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.data.photos.length <= 1) return showToast("Minimal sisakan 1 foto ya.");
        state.data.photos.splice(Number(btn.dataset.pdel), 1);
        saveData();
        render();
      });
    });
  } else if (tab === "reasons") {
    stage.querySelectorAll("[data-rsub]").forEach((b) => {
      b.addEventListener("click", () => {
        state.edReasonSub = b.dataset.rsub;
        chime(587.33);
        render();
      });
    });
    stage.querySelectorAll("[data-pick-reason]").forEach((b) => {
      b.addEventListener("click", () => {
        state.reasonIdx = Number(b.dataset.pickReason);
        chime(659.25);
        render();
      });
    });
    stage.querySelectorAll("[data-rpreset]").forEach((b) => {
      b.addEventListener("click", () => {
        const list = getReasonsList().slice();
        const idx = Math.min(state.reasonIdx || 0, Math.max(0, list.length - 1));
        list[idx] = b.dataset.rpreset;
        state.data.reasons = list;
        saveData();
        chime(659.25);
        render();
      });
    });
    stage.querySelectorAll("[data-pick-ow]").forEach((b) => {
      b.addEventListener("click", () => {
        state.edSelOw = Number(b.dataset.pickOw);
        chime(659.25);
        render();
      });
    });
    const rt = document.getElementById("edReasonsTitle");
    const rs = document.getElementById("edReasonsSub");
    if (rt) rt.addEventListener("input", () => { state.data.reasonsTitle = rt.value; saveData(); });
    if (rs) rs.addEventListener("input", () => { state.data.reasonsSub = rs.value; saveData(); });
    const prevCard = document.getElementById("edReasonPreviewCard");
    if (prevCard) {
      prevCard.addEventListener("click", () => {
        const list = getReasonsList();
        state.reasonIdx = (state.reasonIdx + 1) % Math.max(1, list.length);
        chime(659.25);
        render();
      });
    }
    const addR = document.getElementById("addReasonBtn");
    if (addR) {
      addR.addEventListener("click", () => {
        const list = getReasonsList().slice();
        if (list.length >= 12) return showToast("Maksimal 12 alasan ya.");
        list.push("Alasan baru kenapa aku selalu bersyukur memilikimu.");
        state.data.reasons = list;
        state.reasonIdx = list.length - 1;
        saveData();
        chime(659.25);
        render();
      });
    }
    stage.querySelectorAll("[data-edit-reason]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const list = getReasonsList().slice();
        list[Number(ta.dataset.editReason)] = ta.value;
        state.data.reasons = list;
        const prevTxt = document.getElementById("edReasonPreviewText");
        if (prevTxt) prevTxt.textContent = `"${ta.value || "Tulis alasan pertamamu..."}"`;
        saveData();
      });
    });
    stage.querySelectorAll("[data-del-reason]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = getReasonsList().slice();
        if (list.length <= 1) return showToast("Minimal sisakan 1 alasan ya.");
        list.splice(Number(btn.dataset.delReason), 1);
        state.data.reasons = list;
        state.reasonIdx = Math.min(state.reasonIdx, list.length - 1);
        saveData();
        render();
      });
    });
    const addOw = document.getElementById("addOpenWhenBtn");
    if (addOw) {
      addOw.addEventListener("click", () => {
        const list = getOpenWhenList().slice();
        if (list.length >= 8) return showToast("Maksimal 8 amplop Buka Saat ya.");
        list.push({ id: "ow_" + Date.now(), title: "Buka saat kamu butuh semangat", body: "Aku selalu bangga sama kamu. Jangan lupa istirahat ya!" });
        state.data.openWhen = list;
        state.edSelOw = list.length - 1;
        saveData();
        chime(659.25);
        render();
      });
    }
    stage.querySelectorAll("[data-ow-title]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const list = getOpenWhenList().slice();
        list[Number(inp.dataset.owTitle)].title = inp.value;
        state.data.openWhen = list;
        saveData();
      });
    });
    stage.querySelectorAll("[data-ow-body]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const list = getOpenWhenList().slice();
        list[Number(ta.dataset.owBody)].body = ta.value;
        state.data.openWhen = list;
        saveData();
      });
    });
    stage.querySelectorAll("[data-del-ow]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = getOpenWhenList().slice();
        if (list.length <= 1) return showToast("Minimal sisakan 1 amplop ya.");
        list.splice(Number(btn.dataset.delOw), 1);
        state.data.openWhen = list;
        state.edSelOw = Math.min(state.edSelOw || 0, list.length - 1);
        saveData();
        render();
      });
    });
  } else if (tab === "coupons") {
    stage.querySelectorAll("[data-pick-coupon]").forEach((el) => {
      el.addEventListener("click", () => {
        state.edSelCoupon = Number(el.dataset.pickCoupon);
        chime(659.25);
        render();
      });
    });
    stage.querySelectorAll("[data-cpreset]").forEach((b) => {
      b.addEventListener("click", () => {
        const list = getCouponsList().slice();
        if (list.length >= 8) return showToast("Maksimal 8 kupon cinta ya.");
        const [t, d] = b.dataset.cpreset.split("|");
        list.push({ id: "cp_" + Date.now(), title: t, desc: d });
        state.data.coupons = list;
        state.edSelCoupon = list.length - 1;
        saveData();
        chime(659.25);
        render();
      });
    });
    const ct = document.getElementById("edCouponsTitle");
    const cs = document.getElementById("edCouponsSub");
    if (ct) ct.addEventListener("input", () => { state.data.couponsTitle = ct.value; saveData(); });
    if (cs) cs.addEventListener("input", () => { state.data.couponsSub = cs.value; saveData(); });
    const addC = document.getElementById("addCouponBtn");
    if (addC) {
      addC.addEventListener("click", () => {
        const list = getCouponsList().slice();
        if (list.length >= 8) return showToast("Maksimal 8 kupon cinta ya.");
        list.push({ id: "cp_" + Date.now(), title: "Kupon Spesial Baru", desc: "Berlaku kapan saja kamu mau—tanpa syarat." });
        state.data.coupons = list;
        state.edSelCoupon = list.length - 1;
        saveData();
        chime(659.25);
        render();
      });
    }
    stage.querySelectorAll("[data-cp-title]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const list = getCouponsList().slice();
        list[Number(inp.dataset.cpTitle)].title = inp.value;
        state.data.coupons = list;
        saveData();
      });
    });
    stage.querySelectorAll("[data-cp-desc]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const list = getCouponsList().slice();
        list[Number(ta.dataset.cpDesc)].desc = ta.value;
        state.data.coupons = list;
        saveData();
      });
    });
    stage.querySelectorAll("[data-del-coupon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = getCouponsList().slice();
        if (list.length <= 1) return showToast("Minimal sisakan 1 kupon ya.");
        list.splice(Number(btn.dataset.delCoupon), 1);
        state.data.coupons = list;
        state.edSelCoupon = Math.min(state.edSelCoupon || 0, list.length - 1);
        saveData();
        render();
      });
    });
    const rstC = document.getElementById("resetCouponsClaimBtn");
    if (rstC) {
      rstC.addEventListener("click", () => {
        try { localStorage.removeItem("love_coupons_claimed_v1"); } catch (e) {}
        showToast("Status klaim kupon direset!");
      });
    }
  } else if (tab === "capsule") {
    stage.querySelectorAll("[data-captheme]").forEach((b) => {
      b.addEventListener("click", () => {
        const [t, s, p] = b.dataset.captheme.split("|");
        state.data.capsuleTitle = t;
        state.data.capsuleSub = s;
        state.data.capsulePlaceholder = p;
        saveData();
        chime(659.25);
        render();
      });
    });
    stage.querySelectorAll("[data-capwish]").forEach((b) => {
      b.addEventListener("click", () => {
        state.data.capsuleSenderWish = b.dataset.capwish;
        saveData();
        chime(659.25);
        render();
      });
    });
    const bindCap = (id, key, prevId) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => {
        state.data[key] = el.value;
        if (prevId) {
          const p = document.getElementById(prevId);
          if (p) p.textContent = el.value;
        }
        saveData();
      });
    };
    bindCap("edCapTitle", "capsuleTitle", "capPrevTitle");
    bindCap("edCapSub", "capsuleSub", "capPrevSub");
    bindCap("edCapPh", "capsulePlaceholder");
    bindCap("edCapSenderWish", "capsuleSenderWish");
    const clrW = document.getElementById("clearSavedWishesBtn");
    if (clrW) {
      clrW.addEventListener("click", () => {
        try {
          localStorage.removeItem("wish_2027_saved");
          localStorage.removeItem("wish_2027_list_v2");
        } catch (e) {}
        showToast("Daftar harapan lokal dibersihkan.");
        render();
      });
    }
  }
}

function updateStemTransformDom(st) {
  const el = document.querySelector(`[data-drag-uid="${st.uid}"]`);
  if (el) {
    el.style.transform = stemTransformCss(st);
  }
}

function wireBouquetDragging() {
  const box = document.getElementById("editorBouquetBox");
  if (!box) return;
  box.querySelectorAll("[data-drag-uid]").forEach((el) => {
    el.addEventListener("pointerdown", (e) => {
      const isTouch = e.pointerType === "touch";
      if (!isTouch) e.preventDefault();
      const uid = Number(el.dataset.dragUid);
      const st = state.data.bouquet.find((s) => s.uid === uid);
      if (!st) return;

      const wasSelected = state.selectedStemUid === uid;
      state.selectedStemUid = uid;

      const startX = e.clientX;
      const startY = e.clientY;
      const origPos = clampStemToBouquet(st.x, st.y);
      const origX = origPos.x;
      const origY = origPos.y;
      const deadzone = isTouch ? 14 : 5;
      const damp = isTouch ? 0.78 : 1.0;
      let moved = false;
      let abortedForScroll = false;
      let captured = false;

      const onMove = (ev) => {
        if (abortedForScroll) return;
        const rawDx = ev.clientX - startX;
        const rawDy = ev.clientY - startY;
        if (!moved) {
          const dist = Math.hypot(rawDx, rawDy);
          if (dist < deadzone) return;
          // On mobile touch: if stem wasn't already selected OR swipe is primarily vertical, yield to page scroll!
          if (isTouch && (!wasSelected || Math.abs(rawDy) > Math.abs(rawDx) * 1.15)) {
            abortedForScroll = true;
            return;
          }
          moved = true;
          el.classList.add("is-dragging");
          try { el.setPointerCapture(ev.pointerId); captured = true; } catch (err) {}
        }
        if (isTouch && ev.cancelable) ev.preventDefault();
        const clamped = clampStemToBouquet(origX + rawDx * damp, origY + rawDy * damp);
        let nx = clamped.x;
        const ny = clamped.y;
        const guide = document.getElementById("snapGuideV");
        if (Math.abs(nx) <= 5) { nx = 0; if (guide) guide.classList.add("show"); }
        else if (guide) guide.classList.remove("show");
        st.x = nx;
        st.y = ny;
        updateStemTransformDom(st);
      };

      const onUp = (ev) => {
        el.classList.remove("is-dragging");
        if (captured) {
          try { el.releasePointerCapture(ev.pointerId); } catch (err) {}
        }
        const guide = document.getElementById("snapGuideV");
        if (guide) guide.classList.remove("show");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        saveData();
        if (!wasSelected) state.bqPanel = "stem";
        if (!wasSelected || moved) render();
      };

      window.addEventListener("pointermove", onMove, { passive: false });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });
  });
}

/* ================= RECIPIENT EXPERIENCE (NO PIN, NO SCROLL, READ-ONLY BOUQUET) ================= */
function renderRecipientPage() {
  if (state.page === "envelope") {
    if (state.data.pinEnabled && !state.pinUnlocked) {
      const code = String(state.data.pinCode || "1001").padStart(4, "0").slice(0, 4);
      stage.innerHTML = `
        <div class="stationery-card" style="max-width:360px;margin:0 auto;">
          <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:var(--sub);">Kado Rahasia Untuk ${esc(state.data.recipient)}</div>
          <h2 class="card-title" style="font-size:26px;margin-top:4px;">Masukkan Kode PIN ♡</h2>
          <p class="card-sub" style="margin-bottom:6px;">${esc(state.data.pinHint || "Masukkan 4 digit rahasia kita")}</p>
          <div id="pinDotsWrap" class="pin-dots">
            ${[0,1,2,3].map((idx) => `<span class="pin-dot ${idx < state.pinBuf.length ? "filled" : ""}"></span>`).join("")}
          </div>
          <div class="pin-grid">
            ${["1","2","3","4","5","6","7","8","9","C","0","⌫"].map((k) => `<button type="button" data-pkey="${k}" class="pin-key">${k}</button>`).join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-pkey]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.pkey;
          if (k === "C") state.pinBuf = "";
          else if (k === "⌫") state.pinBuf = state.pinBuf.slice(0, -1);
          else if (state.pinBuf.length < 4) state.pinBuf += k;
          chime(523.25);
          if (state.pinBuf.length === 4) {
            if (state.pinBuf === code) {
              state.pinUnlocked = true;
              state.pinBuf = "";
              chime(783.99);
              showToast("Kode benar! Selamat membuka kado ♡");
              render();
              return;
            } else {
              const dots = document.getElementById("pinDotsWrap");
              if (dots) { dots.classList.add("pin-shake"); }
              showToast("PIN belum tepat, coba lagi ya ♡");
              state.pinBuf = "";
              setTimeout(() => render(), 380);
              return;
            }
          }
          render();
        });
      });
      return;
    }

    const op = state.data.openerStyle || "envelope";
    let openerHtml = "";
    let subLabel = "Ketuk segel lilin untuk membuka suratmu";
    let btnLabel = "Buka Segel Surat";

    if (op === "giftbox") {
      subLabel = "Ketuk pita emas untuk mengangkat tutup kotak kadomu";
      btnLabel = "Buka Kotak Kado";
      openerHtml = `
        <div id="envTrigger" class="giftbox-wrap" role="button" tabindex="0" aria-label="Buka kotak kado">
          <div class="giftbox-img-stage">
            <div class="giftbox-glow"></div>
            <div class="giftbox-peek-letter">
              <span style="font-size:14px;color:var(--rose-deep);">♡</span>
              <span class="font-hand" style="font-size:14px;color:var(--ink);">Untuk ${esc(state.data.recipient)}</span>
            </div>
            <img class="giftbox-base-img" src="${OPENER_ASSETS.boxBase}" alt="Kotak Kado" draggable="false" />
            <img class="giftbox-lid-img" src="${OPENER_ASSETS.boxLid}" alt="Tutup Kotak Kado" draggable="false" />
          </div>
          <div class="giftbox-tag font-hand">${esc(state.data.sender)}</div>
        </div>`;
    } else if (op === "parcel") {
      subLabel = "Paket spesial tiba! Ketuk segel lilin untuk membukanya";
      btnLabel = "Buka Paket Spesial";
      openerHtml = `
        <div id="envTrigger" class="parcel-wrap" role="button" tabindex="0" aria-label="Buka paket">
          <img class="parcel-img" src="${OPENER_ASSETS.parcel}" alt="Paket Pos Vintage" draggable="false" />
          <div class="parcel-card-overlay">
            <div class="font-serif" style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(state.data.recipient)}</div>
            <div class="font-hand" style="font-size:11.5px;color:#7a4332;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">dari ${esc(state.data.sender)}</div>
          </div>
          <div class="parcel-seal-pulse"></div>
        </div>`;
    } else if (op === "shippingbox") {
      subLabel = "Paket khusus tiba! Hati-hati, ketuk lakban untuk membuka kardus";
      btnLabel = "Buka Kardus Paket";
      openerHtml = `
        <div id="envTrigger" class="shipbox-wrap" role="button" tabindex="0" aria-label="Buka kardus paket">
          <div class="giftbox-glow"></div>
          <div class="giftbox-peek-letter">
            <span style="font-size:14px;color:var(--rose-deep);">♡</span>
            <span class="font-hand" style="font-size:14px;color:var(--ink);">Isi: Rindu &amp; Surat</span>
          </div>
          <img class="shipbox-base-img" src="${OPENER_ASSETS.shipBase}" alt="Kardus Paket" draggable="false" />
          <img class="shipbox-lid-img" src="${OPENER_ASSETS.shipLid}" alt="Tutup Kardus Paket" draggable="false" />
          <div class="shipbox-tape-band">
            <span class="tape-half tape-half-l">⚠ JANGAN DIBANTING</span>
            <span class="tape-half tape-half-r">FRAGILE • HATI-HATI</span>
          </div>
          <div class="shipbox-waybill-name">${esc(state.data.recipient)}</div>
        </div>`;
    } else if (op === "suitcase") {
      subLabel = "Koper penuh rindu baru saja mendarat! Ketuk untuk membukanya";
      btnLabel = "Buka Koper LDR";
      openerHtml = `
        <div id="envTrigger" class="img-opener-stage img-opener-full" role="button" tabindex="0" aria-label="Buka koper LDR">
          <div class="img-opener-glow"></div>
          <div class="op-mech-shell op-suitcase-mech">
            <div class="op-suitcase-interior-glow"></div>
            <div class="op-rising-letter">
              <div class="orl-kicker">✈ LDR EXPRESS</div>
              <div class="orl-title">Rindu untuk ${esc(state.data.recipient)}</div>
            </div>
            <img class="op-mech-layer op-suitcase-base" src="${OPENER_ASSETS.suitcase}" alt="Koper LDR" draggable="false" />
            <img class="op-mech-layer op-suitcase-lid" src="${OPENER_ASSETS.suitcase}" alt="" aria-hidden="true" draggable="false" />
            <div class="op-suitcase-badge font-hand" style="font-size:13.5px;">✈ ${esc(state.data.recipient)}</div>
          </div>
        </div>`;
    } else if (op === "bottle") {
      subLabel = "Sebuah pesan dalam botol terdampar untukmu. Ketuk untuk membuka gabusnya";
      btnLabel = "Buka Botol Pesan";
      openerHtml = `
        <div id="envTrigger" class="img-opener-stage img-opener-full" role="button" tabindex="0" aria-label="Buka botol pesan">
          <div class="img-opener-glow"></div>
          <div class="op-mech-shell op-bottle-mech">
            <div class="op-rising-letter">
              <div class="orl-kicker">Pesan Dalam Botol</div>
              <div class="orl-title">Surat dari ${esc(state.data.sender)}</div>
            </div>
            <img class="op-mech-layer op-bottle-body" src="${OPENER_ASSETS.bottle}" alt="Botol Pesan" draggable="false" />
            <img class="op-mech-layer op-bottle-cork" src="${OPENER_ASSETS.bottle}" alt="" aria-hidden="true" draggable="false" />
            <div class="op-bottle-pulse"></div>
          </div>
        </div>`;
    } else if (op === "diary") {
      subLabel = "Jurnal cerita kita siap dibuka. Ketuk gembok hatinya";
      btnLabel = "Buka Buku Harian";
      openerHtml = `
        <div id="envTrigger" class="img-opener-stage img-opener-full" role="button" tabindex="0" aria-label="Buka buku harian">
          <div class="img-opener-glow"></div>
          <div class="op-mech-shell op-diary-mech">
            <div class="op-diary-spread">
              <div class="op-diary-spread-title">Untuk ${esc(state.data.recipient)}</div>
              <div class="op-diary-spread-body">${esc(truncateWords(state.data.letterBody || "Sebuah cerita kecil yang aku simpan khusus untukmu.", 72))}</div>
              <div class="op-diary-spread-sig">${esc(state.data.sender)}</div>
            </div>
            <div class="op-diary-cover">
              <img class="img-opener-art" src="${OPENER_ASSETS.diary}" alt="Buku Harian" draggable="false" />
              <div class="op-diary-plaque">
                <div class="font-serif" style="color:#f4d89f;font-size:15px;font-weight:600;line-height:1.15;">${esc(state.data.recipient)}</div>
                <div class="font-hand" style="color:rgba(252,244,234,0.88);font-size:13px;margin-top:2px;">dari ${esc(state.data.sender)}</div>
              </div>
              <div class="op-diary-lock-glow"></div>
            </div>
          </div>
        </div>`;
    } else if (op === "cassette") {
      subLabel = "Kaset kenangan khusus untukmu. Ketuk untuk memutar Side A";
      btnLabel = "Putar Kaset Mixtape";
      openerHtml = `
        <div id="envTrigger" class="img-opener-stage img-opener-full" role="button" tabindex="0" aria-label="Putar kaset mixtape">
          <div class="img-opener-glow"></div>
          <div class="op-mech-shell op-cassette-mech">
            <div class="op-cassette-notes" aria-hidden="true">♪ ♫ ♪</div>
            <div class="op-rising-letter">
              <div class="orl-kicker">Side A • Love Mixtape</div>
              <div class="orl-title">Untuk ${esc(state.data.recipient)}</div>
            </div>
            <img class="img-opener-art" src="${OPENER_ASSETS.cassette}" alt="Kaset Mixtape" draggable="false" />
            <div class="op-cassette-label-pill">
              <div class="oc-side">SIDE A • LOVE MIXTAPE</div>
              <div class="oc-name">For ${esc(state.data.recipient)}</div>
            </div>
            <span class="op-cassette-reel-ring l"></span>
            <span class="op-cassette-reel-ring r"></span>
            <div class="op-cassette-door"></div>
          </div>
        </div>`;
    } else {
      openerHtml = `
        <div id="envTrigger" class="envelope-wrap" role="button" tabindex="0" aria-label="Buka amplop">
          ${state.data.ldrMode !== false ? `<div class="postmark-badge">✈ LDR EXPRESS</div><div class="airmail-stamp">VIA AIR MAIL<br/>${esc(truncateWords(state.data.meetLabel || "10–11 JAN", 22))}</div>` : ""}
          <div class="env-flap"></div>
          <div class="env-bottom"></div>
          <div class="wax-seal"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.2-4.6-9.1-8.7C1.5 8.7 3.4 5 6.9 5c2 0 3.7 1.1 5.1 2.8C13.4 6.1 15.1 5 17.1 5c3.5 0 5.4 3.7 4 6.8-1.9 4.1-9.1 8.7-9.1 8.7z"/></svg></div>
          <div style="position:absolute;bottom:14px;left:0;right:0;z-index:4;pointer-events:none;">
            <span class="font-hand" style="font-size:21px;color:rgba(63,18,30,0.78);">${esc(state.data.sender)}</span>
          </div>
        </div>`;
    }

    stage.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:var(--gold);margin-bottom:6px;">${({ shippingbox: "Paket Ekspedisi • Fragile", parcel: "Paket Cinta Tiba", giftbox: "Kado Spesial Untukmu", suitcase: "Kiriman Jarak Jauh • LDR", bottle: "Pesan Dari Seberang", diary: "Jurnal Kenangan Kita", cassette: "Mixtape Spesial • Side A" }[op] || "Sebuah Surat Untukmu")}</div>
        <h1 class="font-serif" style="font-size:38px;font-weight:600;margin:0 0 6px;color:var(--paper);line-height:1.1;">Untuk ${esc(state.data.recipient)}</h1>
        <p style="font-size:13px;color:rgba(251,242,230,0.78);margin:0 0 22px;">${subLabel}</p>
        ${openerHtml}
        <button id="openEnvBtn" type="button" class="pill-btn pill-gold" style="padding:11px 26px;font-size:13px;">${btnLabel}</button>
      </div>
    `;
    const openIt = () => {
      const box = document.getElementById("envTrigger");
      if (!box || box.classList.contains("opened")) return;
      box.classList.add("opened");
      spawnSparkleBurst(box, 50, 45);
      toggleSound(true, true);
      chime(659.25);
      setTimeout(() => goPage("puzzle"), 1050);
    };
    const envEl = document.getElementById("envTrigger");
    envEl.addEventListener("click", openIt);
    envEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openIt();
      }
    });
    document.getElementById("openEnvBtn").addEventListener("click", openIt);
  } else if (state.page === "puzzle") {
    const imgSrc = (state.data.photos[0] && state.data.photos[0].src) || DEFAULT_DATA.photos[0].src;
    const okCount = state.puzzleOrder.filter((v, i) => v === i).length;
    stage.innerHTML = `
      <div class="stationery-card">
        <h2 class="card-title">Susun Kenangan Kita ♡</h2>
        <p class="card-sub">Ketuk dua kepingan untuk bertukar posisi agar suratnya terbuka.</p>

        <div id="puzzleGrid" class="puzzle-grid ${state.puzzleSolved ? "solved" : ""}">
          ${state.puzzleOrder
            .map((piece, idx) => {
              const x = (piece % 3) * 50;
              const y = Math.floor(piece / 3) * 50;
              const wasSwapped = state.lastSwapped.includes(idx);
              const justMatched = wasSwapped && piece === idx;
              const cls = [
                "puzzle-tile",
                state.selectedTile === idx ? "selected" : "",
                wasSwapped ? "swapped" : "",
                justMatched ? "just-matched" : "",
                state.isShuffling ? "shuffling" : ""
              ].filter(Boolean).join(" ");
              return `<button type="button" data-slot="${idx}" class="${cls}"
                style="background-image:url('${esc(imgSrc)}');background-position:${x}% ${y}%;" aria-label="Kepingan ${idx + 1}"></button>`;
            })
            .join("")}
        </div>

        <div class="nav-row" style="margin-top:12px;">
          <button id="reshuffleBtn" type="button" class="pill-btn pill-ghost-light">Acak</button>
          <span style="font-size:12px;color:var(--sub);font-weight:600;">${state.puzzleSolved ? "Tersusun Sempurna ♡" : `${okCount}/9 cocok`}</span>
          <button id="quickSolveBtn" type="button" class="pill-btn pill-ghost-light">Susun Cepat</button>
        </div>

        ${
          state.puzzleSolved
            ? `<div class="nav-row center" style="animation:pageIn 0.45s ease;"><button id="toLetterBtn" type="button" class="pill-btn pill-rose" style="padding:10px 22px;">Baca Suratnya →</button></div>`
            : ""
        }
      </div>
    `;
    state.lastSwapped = [];
    state.isShuffling = false;

    stage.querySelectorAll("[data-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.puzzleSolved) return;
        const slot = Number(btn.dataset.slot);
        if (state.selectedTile === null) {
          state.selectedTile = slot;
          chime(523.25);
        } else if (state.selectedTile === slot) {
          state.selectedTile = null;
        } else {
          const a = state.selectedTile;
          [state.puzzleOrder[a], state.puzzleOrder[slot]] = [state.puzzleOrder[slot], state.puzzleOrder[a]];
          state.selectedTile = null;
          state.lastSwapped = [a, slot];
          chime(659.25);
          if (state.puzzleOrder.every((v, i) => v === i)) {
            state.puzzleSolved = true;
            showToast("Sempurna! Suratnya sudah terbuka ♡");
            setTimeout(() => spawnHugBurst(document.getElementById("puzzleGrid")), 120);
          }
        }
        render();
      });
    });
    document.getElementById("reshuffleBtn").addEventListener("click", () => {
      shufflePuzzle();
      state.isShuffling = true;
      chime(440);
      render();
    });
    document.getElementById("quickSolveBtn").addEventListener("click", () => {
      state.puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      state.selectedTile = null;
      state.lastSwapped = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      state.puzzleSolved = true;
      chime(659.25);
      render();
      setTimeout(() => spawnHugBurst(document.getElementById("puzzleGrid")), 120);
    });
    const next = document.getElementById("toLetterBtn");
    if (next) next.addEventListener("click", () => { toggleSound(true, true); goPage("letter"); });
  } else if (state.page === "letter") {
    const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const fz = state.letterFontSize || 19;
    stage.innerHTML = `
      <div class="stationery-card letter-card-${esc(state.data.letterStyle || "lined")}" style="text-align:left;">
        <div class="letter-progress-track"><div id="letterProgFill" class="letter-progress-fill"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--sub);margin-bottom:6px;">
          <span>${today}</span>
          <span>untuk ${esc(state.data.recipient)}</span>
        </div>
        <h2 class="card-title" style="font-size:26px;margin-bottom:6px;">${esc(state.data.letterTitle)}</h2>
        <div class="ldr-chip-row" style="justify-content:flex-start;margin:0 0 8px;">
          ${state.data.ldrMode !== false
            ? `<span class="ldr-mini-pill">Lintas Jarak</span><span class="ldr-mini-pill">Late Night Call</span>`
            : `<span class="ldr-mini-pill">Untukmu ♡</span>`}
          <span class="ldr-mini-pill">Baca Pelan-pelan ♡</span>
        </div>
        <div id="letterScrollBox" class="letter-body-box" style="font-size:${fz}px;line-height:${Math.round(fz * 1.52)}px;">
          <span id="typedOut"></span><span id="inkCursor" class="ink-cursor"></span>
        </div>
        <div class="letter-controls-row">
          <div class="letter-controls-group">
            <button id="fontMinusBtn" type="button" class="pill-btn pill-ghost-light" aria-label="Perkecil huruf">A-</button>
            <button id="fontPlusBtn" type="button" class="pill-btn pill-ghost-light" aria-label="Perbesar huruf">A+</button>
            <button id="skipBtn" type="button" class="pill-btn pill-ghost-light">Tampilkan semua</button>
          </div>
          <span class="font-hand letter-sender-sig">${esc(state.data.sender)}</span>
        </div>
        <div style="text-align:center;margin-top:12px;">
          <button id="openPsBtn" type="button" class="pill-btn pill-gold" style="font-size:12px;min-height:36px;padding:0 16px;">Buka Catatan P.S.</button>
        </div>
        <div class="nav-row">
          <button id="backPuzBtn" type="button" class="pill-btn pill-ghost-light">← Kembali</button>
          <button id="toScratchBtn" type="button" class="pill-btn pill-rose">Foto Kenangan →</button>
        </div>
      </div>
    `;
    const full = state.data.letterBody;
    const out = document.getElementById("typedOut");
    const cursor = document.getElementById("inkCursor");
    const scrollBox = document.getElementById("letterScrollBox");
    const progFill = document.getElementById("letterProgFill");
    let i = 0;
    let pauseTicks = 0;

    const updateReadProgress = () => {
      if (!scrollBox || !progFill) return;
      const maxScroll = scrollBox.scrollHeight - scrollBox.clientHeight;
      if (maxScroll <= 4) {
        progFill.style.width = `${Math.min(100, Math.round((i / Math.max(1, full.length)) * 100))}%`;
      } else {
        progFill.style.width = `${Math.min(100, Math.round((scrollBox.scrollTop / maxScroll) * 100))}%`;
      }
    };
    scrollBox.addEventListener("scroll", updateReadProgress, { passive: true });

    const finish = () => {
      if (state.typeTimer) { clearInterval(state.typeTimer); state.typeTimer = null; }
      i = full.length;
      out.textContent = full;
      if (cursor) cursor.classList.add("hidden");
      updateReadProgress();
    };

    // Unhurried, contemplative writing cadence with natural pauses at punctuation/paragraphs
    state.typeTimer = setInterval(() => {
      if (pauseTicks > 0) { pauseTicks--; return; }
      i += 1;
      if (i >= full.length) {
        finish();
        return;
      }
      const ch = full[i - 1];
      out.textContent = full.slice(0, i);
      if (ch === "\n") pauseTicks = 9;
      else if (ch === "." || ch === "!" || ch === "?") pauseTicks = 6;
      else if (ch === ",") pauseTicks = 3;
      updateReadProgress();
    }, 36);

    document.getElementById("skipBtn").addEventListener("click", finish);
    document.getElementById("fontMinusBtn").addEventListener("click", () => {
      state.letterFontSize = Math.max(16, (state.letterFontSize || 19) - 2);
      scrollBox.style.fontSize = `${state.letterFontSize}px`;
      scrollBox.style.lineHeight = `${Math.round(state.letterFontSize * 1.52)}px`;
    });
    document.getElementById("fontPlusBtn").addEventListener("click", () => {
      state.letterFontSize = Math.min(25, (state.letterFontSize || 19) + 2);
      scrollBox.style.fontSize = `${state.letterFontSize}px`;
      scrollBox.style.lineHeight = `${Math.round(state.letterFontSize * 1.52)}px`;
    });
    document.getElementById("openPsBtn").addEventListener("click", () => {
      document.getElementById("psModalText").textContent = state.data.psNote;
      document.getElementById("psModal").classList.add("open");
    });
    document.getElementById("backPuzBtn").addEventListener("click", () => goPage("puzzle"));
    document.getElementById("toScratchBtn").addEventListener("click", () => goPage("scratch"));
  } else if (state.page === "scratch") {
    const photos = state.data.photos;
    if (state.photoIdx >= photos.length) state.photoIdx = 0;
    const item = photos[state.photoIdx];
    const revealed = state.scratched.has(state.photoIdx);
    const px = typeof item.posX === "number" ? item.posX : 50;
    const py = typeof item.posY === "number" ? item.posY : 50;
    const flt = item.filter || "none";
    const tilt = typeof item.tilt === "number" ? item.tilt : (state.photoIdx % 2 === 0 ? -1.4 : 1.4);

    stage.innerHTML = `
      <div class="stationery-card">
        <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:var(--sub);margin-bottom:2px;">Scrapbook Kenangan</div>
        <h2 class="card-title">Gosok Kenangan Kita ♡</h2>
        <p class="card-sub">Usap lapisan emas untuk membuka momen ${state.photoIdx + 1} dari ${photos.length}</p>

        <div class="polaroid-stack">
          <div class="polaroid-frame" style="transform:rotate(${tilt}deg);">
            <div class="washi-tape"></div>
            <div class="scratch-box">
              <img src="${esc(item.src)}" alt="Kenangan" class="flt-${esc(flt)}" style="object-position:${px}% ${py}%;" decoding="async" />
              <canvas id="scratchCanvas" class="scratch-canvas ${revealed ? "hidden" : ""}"></canvas>
            </div>
            <div style="text-align:left;margin-top:9px;padding:0 3px;">
              <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:var(--sub);">${esc(item.date || "Kenangan")}</div>
              <p id="capText" class="font-hand" style="font-size:21px;line-height:1.25;margin:2px 0 0;opacity:${revealed ? 1 : 0.35};">${esc(item.caption)}</p>
            </div>
          </div>
        </div>

        <div class="filmstrip-dots">
          ${photos
            .map((p, idx) => {
              const tpx = typeof p.posX === "number" ? p.posX : 50;
              const tpy = typeof p.posY === "number" ? p.posY : 50;
              return `<button type="button" data-pickp="${idx}" class="film-thumb ${idx === state.photoIdx ? "active" : ""}" aria-label="Foto ${idx + 1}">
                <img src="${esc(p.src)}" alt="" style="object-position:${tpx}% ${tpy}%;" />
              </button>`;
            })
            .join("")}
        </div>

        <div class="nav-row center" style="margin-top:10px;">
          <button id="prevP" type="button" class="pill-btn pill-ghost-light">‹ Foto</button>
          <button id="openNow" type="button" class="pill-btn pill-gold" style="padding:6px 12px;font-size:11px;">Buka Langsung</button>
          <button id="nextP" type="button" class="pill-btn pill-ghost-light">Foto ›</button>
        </div>

        <div class="nav-row">
          <button id="backLetBtn" type="button" class="pill-btn pill-ghost-light">← Surat</button>
          <button id="toCntBtn" type="button" class="pill-btn pill-rose">Hitung Mundur →</button>
        </div>
      </div>
    `;
    if (!revealed) initScratch(state.photoIdx);
    stage.querySelectorAll("[data-pickp]").forEach((b) => {
      b.addEventListener("click", () => { state.photoIdx = Number(b.dataset.pickp); chime(523.25); render(); });
    });
    document.getElementById("prevP").addEventListener("click", () => { state.photoIdx = (state.photoIdx - 1 + photos.length) % photos.length; render(); });
    document.getElementById("nextP").addEventListener("click", () => { state.photoIdx = (state.photoIdx + 1) % photos.length; render(); });
    document.getElementById("openNow").addEventListener("click", () => { state.scratched.add(state.photoIdx); chime(587.33); render(); });
    document.getElementById("backLetBtn").addEventListener("click", () => goPage("letter"));
    document.getElementById("toCntBtn").addEventListener("click", () => goPage("counter"));
  } else if (state.page === "counter") {
    const isLdr = state.data.ldrMode !== false;
    const meetLbl = state.data.meetLabel || "10 & 11 Januari 2027";
    if (isLdr) {
      stage.innerHTML = `
        <div class="stationery-card">
          <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:var(--sub);margin-bottom:2px;">LDR Reunion Countdown</div>
          <h2 class="card-title">Menghitung Hari Bertemu ♡</h2>
          <p class="card-sub">Sampai jumpa di <strong>${esc(meetLbl)}</strong></p>

          <div class="ldr-flight-bar">
            <span style="font-weight:600;">Aku</span>
            <div class="ldr-track">
              <span class="ldr-cloud" style="left:28%;top:-2px;animation-delay:0s;">☁</span>
              <span class="ldr-cloud" style="left:64%;bottom:-4px;animation-delay:-3s;">☁</span>
              <div id="ldrTrackFill" class="ldr-track-progress" style="width:12%;"></div>
              <div id="ldrPlaneWrap" class="ldr-plane-wrap" style="left:12%;">
                <span class="ldr-plane-puff">♡</span>
                <svg class="ldr-plane-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)"/>
                </svg>
              </div>
            </div>
            <span style="font-weight:600;">Kamu</span>
          </div>
          <div id="flightProgTxt" style="font-size:10px;color:var(--sub);margin:-8px 0 8px;">Sedang terbang menuju kamu...</div>

          <div class="counter-grid" style="margin:8px 0 10px;">
            <div class="counter-box" style="padding:10px 6px;"><div id="cDays" class="counter-val" style="font-size:30px;">0</div><div class="counter-lbl">Hari</div></div>
            <div class="counter-box" style="padding:10px 6px;"><div id="cHours" class="counter-val" style="font-size:30px;">00</div><div class="counter-lbl">Jam</div></div>
            <div class="counter-box" style="padding:10px 6px;"><div id="cMins" class="counter-val" style="font-size:30px;">00</div><div class="counter-lbl">Menit</div></div>
            <div class="counter-box" style="padding:10px 6px;"><div id="cSecs" class="counter-val" style="font-size:30px;">00</div><div class="counter-lbl">Detik</div></div>
          </div>

          <div class="ldr-ticket">
            <div>
              <div style="font-weight:700;letter-spacing:0.08em;color:var(--rose-deep);">BOARDING PASS • LDR-2027</div>
              <div style="color:var(--sub);margin-top:2px;">Rute: Rindu → Pelukan Langsung</div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700;">${esc(truncateWords(meetLbl, 22))}</div>
              <div style="color:var(--sub);">SEAT: SEBELAHMU</div>
            </div>
          </div>

          <div style="margin-bottom:8px;">
            <button id="sendHugBtn" type="button" class="pill-btn pill-gold" style="padding:6px 14px;font-size:11px;">
              ♡ Kirim Pelukan Virtual <span id="hugCountLbl">(${state.hugCount || 0})</span>
            </button>
          </div>

          <div id="meetBanner" class="hidden" style="background:rgba(184,66,98,0.12);border:1px solid var(--gold-soft);border-radius:12px;padding:8px 12px;font-size:12px;font-weight:600;color:var(--rose-deep);margin-bottom:10px;">
            Akhirnya hari yang ditunggu tiba! Selamat bertemu di ${esc(meetLbl)} ♡
          </div>

          <p class="font-serif" style="font-style:italic;font-size:18px;line-height:1.4;margin:0 0 6px;">${esc(state.data.counterQuote)}</p>

          <div class="nav-row">
            <button id="backScrBtn" type="button" class="pill-btn pill-ghost-light">← Foto</button>
            <button id="toBqBtn" type="button" class="pill-btn pill-rose">Buka Buketmu →</button>
          </div>
        </div>
      `;
      const tick = () => {
        const target = new Date(`${state.data.meetDate || "2027-01-10"}T00:00:00`);
        const totalSpanMs = 10 * 86400 * 1000;
        const startMs = target.getTime() - totalSpanMs;
        const nowMs = Date.now();
        const diffMs = target.getTime() - nowMs;

        const el = document.getElementById("cDays");
        if (!el) return;
        const banner = document.getElementById("meetBanner");
        const planeWrap = document.getElementById("ldrPlaneWrap");
        const trackFill = document.getElementById("ldrTrackFill");
        const progTxt = document.getElementById("flightProgTxt");

        const rawRatio = Math.max(0, Math.min(1, (nowMs - startMs) / totalSpanMs));
        const displayPct = Math.round(rawRatio * 100);
        const trackLeft = (10 + rawRatio * 80).toFixed(2);
        if (planeWrap) planeWrap.style.left = `${trackLeft}%`;
        if (trackFill) trackFill.style.width = `${Math.max(4, Number(trackLeft) - 4)}%`;

        if (diffMs <= 0) {
          el.textContent = "0";
          document.getElementById("cHours").textContent = "00";
          document.getElementById("cMins").textContent = "00";
          document.getElementById("cSecs").textContent = "00";
          if (banner) banner.classList.remove("hidden");
          if (progTxt) progTxt.textContent = "Pesawat sudah mendarat di tempatmu ♡";
          return;
        }
        if (banner) banner.classList.add("hidden");
        if (progTxt) progTxt.textContent = `Terbang menuju kamu • ${displayPct}% perjalanan`;
        const diff = Math.floor(diffMs / 1000);
        el.textContent = String(Math.floor(diff / 86400));
        document.getElementById("cHours").textContent = String(Math.floor((diff % 86400) / 3600)).padStart(2, "0");
        document.getElementById("cMins").textContent = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
        document.getElementById("cSecs").textContent = String(diff % 60).padStart(2, "0");
      };
      tick();
      state.counterTimer = setInterval(tick, 1000);
      const hugBtn = document.getElementById("sendHugBtn");
      if (hugBtn) {
        hugBtn.addEventListener("click", () => {
          state.hugCount = (state.hugCount || 0) + 1;
          const hl = document.getElementById("hugCountLbl");
          if (hl) hl.textContent = `(${state.hugCount})`;
          spawnHugBurst(hugBtn);
          chime(659.25);
          showToast("Pelukan virtual terkirim melintasi jarak ♡");
        });
      }
    } else {
      stage.innerHTML = `
        <div class="stationery-card">
          <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:var(--sub);margin-bottom:2px;">Our Time Together</div>
          <h2 class="card-title">Every Second With You ♡</h2>
          <p class="card-sub">Setiap detik berharga yang sudah kita jalani bersama</p>

          <div class="counter-grid">
            <div class="counter-box"><div id="cDays" class="counter-val">0</div><div class="counter-lbl">Hari</div></div>
            <div class="counter-box"><div id="cHours" class="counter-val">00</div><div class="counter-lbl">Jam</div></div>
            <div class="counter-box"><div id="cMins" class="counter-val">00</div><div class="counter-lbl">Menit</div></div>
            <div class="counter-box"><div id="cSecs" class="counter-val">00</div><div class="counter-lbl">Detik</div></div>
          </div>

          <p class="font-serif" style="font-style:italic;font-size:18px;line-height:1.4;margin:0 0 6px;">“This is how long I’ve loved you, and I’ve never regretted a single second of it.”</p>

          <div class="nav-row">
            <button id="backScrBtn" type="button" class="pill-btn pill-ghost-light">← Foto</button>
            <button id="toBqBtn" type="button" class="pill-btn pill-rose">Buka Buketmu →</button>
          </div>
        </div>
      `;
      const tickUp = () => {
        const start = new Date(`${state.data.startDate || "2025-01-01"}T00:00:00`);
        const diff = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
        const el = document.getElementById("cDays");
        if (!el) return;
        el.textContent = String(Math.floor(diff / 86400));
        document.getElementById("cHours").textContent = String(Math.floor((diff % 86400) / 3600)).padStart(2, "0");
        document.getElementById("cMins").textContent = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
        document.getElementById("cSecs").textContent = String(diff % 60).padStart(2, "0");
      };
      tickUp();
      state.counterTimer = setInterval(tickUp, 1000);
    }
    document.getElementById("backScrBtn").addEventListener("click", () => goPage("scratch"));
    document.getElementById("toBqBtn").addEventListener("click", () => goPage("bouquet"));
  } else if (state.page === "bouquet") {
    const wraps = renderBouquetWrapSvgs();
    const activeInfo = FLOWERS.find((f) => f.id === state.activeFlowerId) || FLOWERS[0];
    const couponsCnt = getCouponsList().length;
    const reasonsCnt = getReasonsList().length;
    const openWhenCnt = getOpenWhenList().length;

    stage.innerHTML = `
      <div class="stationery-card">
        <div class="bq-editorial-head">
          <div class="bq-editorial-kicker">Rangkaian Personal</div>
          <h2 class="card-title" style="margin-bottom:4px;">Buket Khusus Untukmu</h2>
          <p class="card-sub" style="margin-bottom:0;">Ketuk setiap bunga di dalam buket untuk membaca maknanya.</p>
        </div>

        <div id="recipientBouquetBox" class="bouquet-box is-finale">
          ${wraps.back}
          ${state.data.bouquet
            .map((st, idx) => {
              const fl = FLOWERS.find((f) => f.id === st.flowerId) || FLOWERS[0];
              const delay = (idx * 0.07).toFixed(2);
              const safeZ = Math.min(36, Math.max(2, Number(st.z) || 10));
              return `<button type="button" data-read-f="${fl.id}" class="bouquet-stem readonly ${fl.id === activeInfo.id ? "selected-stem" : ""}"
                style="z-index:${safeZ}; transform:${stemTransformCss(st)}; --bloom-delay:${delay}s;"
                title="${esc(fl.name)}" aria-label="${esc(fl.name)}">
                <img src="${esc(fl.src)}" alt="${esc(fl.name)}" decoding="async" />
              </button>`;
            })
            .join("")}
          ${wraps.front}
          ${renderMiniBouquetCardHtml(true)}
        </div>

        <div id="flowerMeaningBox" class="bq-meaning-plaque">
          <div class="bq-meaning-thumb">
            <img id="flowerMeaningImg" src="${esc(activeInfo.src)}" alt="${esc(activeInfo.name)}" />
          </div>
          <div style="min-width:0;flex:1;">
            <div class="bq-meaning-kicker">Makna Tangkai Terpilih</div>
            <div id="flowerMeaningTxt" class="bq-meaning-text"><strong>${esc(activeInfo.name)}:</strong> ${esc(activeInfo.meaning)}</div>
          </div>
        </div>

        <div class="extras-dock">
          <button id="openCouponsBtn" type="button" class="extra-chip-btn">
            <span class="extra-chip-ico"><svg viewBox="0 0 24 24"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg></span>
            <span class="extra-chip-meta"><span class="extra-chip-title">Kupon Cinta</span><span class="extra-chip-sub">${couponsCnt} voucher</span></span>
          </button>
          <button id="openWishBtn" type="button" class="extra-chip-btn">
            <span class="extra-chip-ico"><svg viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg></span>
            <span class="extra-chip-meta"><span class="extra-chip-title">Kapsul Harapan</span><span class="extra-chip-sub">Tulis doa 2027</span></span>
          </button>
          <button id="openReasonsBtn" type="button" class="extra-chip-btn">
            <span class="extra-chip-ico"><svg viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></span>
            <span class="extra-chip-meta"><span class="extra-chip-title">${reasonsCnt} Alasan</span><span class="extra-chip-sub">Kenapa kamu</span></span>
          </button>
          <button id="openWhenBtn" type="button" class="extra-chip-btn">
            <span class="extra-chip-ico"><svg viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
            <span class="extra-chip-meta"><span class="extra-chip-title">Buka Saat...</span><span class="extra-chip-sub">${openWhenCnt} amplop LDR</span></span>
          </button>
          <button id="openHeartbeatBtn" type="button" class="extra-chip-btn">
            <span class="extra-chip-ico"><svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></span>
            <span class="extra-chip-meta"><span class="extra-chip-title">Detak Rindu</span><span class="extra-chip-sub">Kirim pelukan</span></span>
          </button>
          <button id="saveKeepsakeBtn" type="button" class="extra-chip-btn">
            <span class="extra-chip-ico"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg></span>
            <span class="extra-chip-meta"><span class="extra-chip-title">Kartu Kenangan</span><span class="extra-chip-sub">Simpan PNG</span></span>
          </button>
        </div>

        <div class="nav-row">
          <button id="backCntBtn" type="button" class="pill-btn pill-ghost-light">← Kembali</button>
          <button id="openReplyBtn" type="button" class="pill-btn pill-rose">Balas Kadonya ♡</button>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-read-f]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeFlowerId = b.dataset.readF;
        chime(659.25);
        stage.querySelectorAll("[data-read-f]").forEach((el) => {
          el.classList.toggle("selected-stem", el.dataset.readF === state.activeFlowerId);
          el.classList.remove("tap-pop");
        });
        void b.offsetWidth;
        b.classList.add("tap-pop");
        const box = document.getElementById("recipientBouquetBox");
        if (box) {
          const br = box.getBoundingClientRect();
          const sr = b.getBoundingClientRect();
          const cx = Math.min(82, Math.max(18, Math.round(((sr.left + sr.width / 2 - br.left) / Math.max(1, br.width)) * 100)));
          const cy = Math.min(62, Math.max(16, Math.round(((sr.top + sr.height * 0.28 - br.top) / Math.max(1, br.height)) * 100)));
          spawnSparkleBurst(box, cx, cy);
        }
        const fl = FLOWERS.find((f) => f.id === state.activeFlowerId) || FLOWERS[0];
        const mb = document.getElementById("flowerMeaningBox");
        const mi = document.getElementById("flowerMeaningImg");
        const mt = document.getElementById("flowerMeaningTxt");
        if (mi) { mi.src = fl.src; mi.alt = fl.name; }
        if (mt) mt.innerHTML = `<strong>${esc(fl.name)}:</strong> ${esc(fl.meaning)}`;
        if (mb) {
          mb.classList.remove("flash");
          void mb.offsetWidth;
          mb.classList.add("flash");
        }
      });
    });
    document.getElementById("openCouponsBtn").addEventListener("click", openCouponsModal);
    document.getElementById("openWishBtn").addEventListener("click", openWishModal);
    document.getElementById("openReasonsBtn").addEventListener("click", openReasonsModal);
    document.getElementById("openWhenBtn").addEventListener("click", openOpenWhenModal);
    document.getElementById("openHeartbeatBtn").addEventListener("click", openHeartbeatModal);
    document.getElementById("saveKeepsakeBtn").addEventListener("click", downloadKeepsakePng);
    document.getElementById("backCntBtn").addEventListener("click", () => goPage("counter"));
    const openBqCard = document.getElementById("openBqCardBtn");
    if (openBqCard) {
      openBqCard.addEventListener("click", () => {
        const st = CARD_STYLES.find((c) => c.id === (state.data.bouquetCardStyle || "cream")) || CARD_STYLES[0];
        const box = document.getElementById("bqCardModalBox");
        box.className = `modal-box ${st.cls}`;
        document.getElementById("bqCardTo").textContent = `Untuk ${state.data.recipient},`;
        document.getElementById("bqCardBody").textContent = state.data.bouquetNote || "Setiap tangkai ini dirangkai khusus untukmu ♡";
        document.getElementById("bqCardFrom").textContent = state.data.sender;
        document.getElementById("bqCardModal").classList.add("open");
        chime(659.25);
      });
    }
    document.getElementById("openReplyBtn").addEventListener("click", () => document.getElementById("replyModal").classList.add("open"));
  }
}

function initScratch(idx) {
  const canvas = document.getElementById("scratchCanvas");
  if (!canvas) return;
  requestAnimationFrame(() => {
    const r = canvas.getBoundingClientRect();
    const w = (canvas.width = Math.max(240, Math.floor(r.width)));
    const h = (canvas.height = Math.max(180, Math.floor(r.height)));
    const ctx = canvas.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#d7ad6d");
    grad.addColorStop(0.5, "#f3d8a3");
    grad.addColorStop(1, "#b98a4a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(63, 18, 30, 0.72)";
    ctx.font = "600 13px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✦ Usap untuk membuka foto ✦", w / 2, h / 2 + 4);

    let down = false;
    let count = 0;
    const rub = (e) => {
      const b = canvas.getBoundingClientRect();
      const x = ((e.clientX - b.left) / b.width) * w;
      const y = ((e.clientY - b.top) / b.height) * h;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      count++;
      if (count === 20 && !state.scratched.has(idx)) {
        state.scratched.add(idx);
        canvas.style.opacity = "0";
        canvas.style.pointerEvents = "none";
        const cap = document.getElementById("capText");
        if (cap) cap.style.opacity = "1";
        chime(659.25);
      }
    };
    canvas.onpointerdown = (e) => { down = true; canvas.setPointerCapture(e.pointerId); rub(e); };
    canvas.onpointermove = (e) => { if (down) rub(e); };
    canvas.onpointerup = () => { down = false; };
    canvas.onpointercancel = () => { down = false; };
  });
}

/* ================= QR GENERATOR, PERMANENT SAVE & EXPORT ================= */
let qrLinkMode = "instant"; // "instant" (#gift=...) | "static" (#kado)

let latestQrUrl = "";

function getCompactGiftObject() {
  return {
    _c: 1,
    t: state.data.theme,
    os: state.data.openerStyle || "envelope",
    ls: state.data.letterStyle || "lined",
    pe: state.data.pinEnabled ? 1 : 0,
    pc: state.data.pinCode || "1001",
    ph: state.data.pinHint || "",
    w: state.data.wrapperStyle,
    cs: state.data.bouquetCardStyle,
    bn: state.data.bouquetNote,
    lm: state.data.ldrMode !== false ? 1 : 0,
    sd: state.data.startDate,
    r: state.data.recipient,
    s: state.data.sender,
    md: state.data.meetDate,
    ml: state.data.meetLabel,
    lt: state.data.letterTitle,
    lb: state.data.letterBody,
    ps: state.data.psNote,
    b: (state.data.bouquet || []).map((st) => [
      st.flowerId,
      Math.round(st.x || 0),
      Math.round(st.y || 0),
      Math.round(st.rot || 0),
      Number((st.scale || 1).toFixed(2)),
      st.z || 10,
      st.flipX ? 1 : 0
    ]),
    rt: state.data.reasonsTitle,
    rs: state.data.reasonsSub,
    rl: state.data.reasons,
    ct: state.data.couponsTitle,
    cb: state.data.couponsSub,
    cl: (state.data.coupons || []).map((c) => [c.title, c.desc]),
    kt: state.data.capsuleTitle,
    ks: state.data.capsuleSub,
    kp: state.data.capsulePlaceholder,
    kw: state.data.capsuleSenderWish,
    ow: (state.data.openWhen || []).map((o) => [o.title, o.body])
  };
}

function bytesToUrlB64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function urlB64ToBytes(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
  const bin = atob(b64 + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function buildCompressedGiftHash() {
  const jsonStr = JSON.stringify(getCompactGiftObject());
  if (typeof CompressionStream !== "undefined") {
    try {
      const cs = new CompressionStream("deflate-raw");
      const writer = cs.writable.getWriter();
      writer.write(new TextEncoder().encode(jsonStr));
      writer.close();
      const buf = await new Response(cs.readable).arrayBuffer();
      return `#giftz=${bytesToUrlB64(new Uint8Array(buf))}`;
    } catch (e) {}
  }
  const b64 = btoa(unescape(encodeURIComponent(jsonStr)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return `#gift=${b64}`;
}

async function hydrateCompressedGiftHashIfAny() {
  if (RECIPIENT_LOCKED || !location.hash.startsWith("#giftz=")) return;
  if (typeof DecompressionStream === "undefined") return;
  try {
    const bytes = urlB64ToBytes(location.hash.slice(7));
    const ds = new DecompressionStream("deflate-raw");
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const txt = await new Response(ds.readable).text();
    const obj = JSON.parse(txt);
    const unpacked = obj && obj._c === 1 ? {
      theme: obj.t,
      openerStyle: obj.os || "envelope",
      letterStyle: obj.ls || "lined",
      pinEnabled: !!obj.pe,
      pinCode: obj.pc || "1001",
      pinHint: obj.ph || "Tanggal spesial kita (4 angka)",
      wrapperStyle: obj.w,
      bouquetCardStyle: obj.cs,
      bouquetNote: obj.bn,
      ldrMode: obj.lm !== 0,
      startDate: obj.sd,
      recipient: obj.r,
      sender: obj.s,
      meetDate: obj.md,
      meetLabel: obj.ml,
      letterTitle: obj.lt,
      letterBody: obj.lb,
      psNote: obj.ps,
      bouquet: (obj.b || []).map((a, i) => ({
        uid: 100 + i, flowerId: a[0], x: a[1], y: a[2], rot: a[3], scale: a[4], z: a[5], flipX: !!a[6]
      })),
      ...(obj.rt ? { reasonsTitle: obj.rt } : {}),
      ...(obj.rs ? { reasonsSub: obj.rs } : {}),
      ...(Array.isArray(obj.rl) ? { reasons: obj.rl } : {}),
      ...(obj.ct ? { couponsTitle: obj.ct } : {}),
      ...(obj.cb ? { couponsSub: obj.cb } : {}),
      ...(Array.isArray(obj.cl) ? { coupons: obj.cl.map((c, i) => ({ id: "cp_" + i, title: c[0], desc: c[1] })) } : {}),
      ...(obj.kt ? { capsuleTitle: obj.kt } : {}),
      ...(obj.ks ? { capsuleSub: obj.ks } : {}),
      ...(obj.kp ? { capsulePlaceholder: obj.kp } : {}),
      ...(typeof obj.kw === "string" ? { capsuleSenderWish: obj.kw } : {}),
      ...(Array.isArray(obj.ow) ? { openWhen: obj.ow.map((o, i) => ({ id: "ow_" + i, title: o[0], body: o[1] })) } : {})
    } : obj;
    state.data = { ...JSON.parse(JSON.stringify(DEFAULT_DATA)), ...unpacked };
    render();
  } catch (e) {}
}

function getBaseHostingUrl() {
  const custom = document.getElementById("qrCustomUrl").value.trim();
  if (custom && /^https?:\/\//i.test(custom)) return custom.split("#")[0];
  return location.href.split("#")[0];
}

async function getQrTargetUrlAsync() {
  const base = getBaseHostingUrl();
  if (qrLinkMode === "static") return `${base}#kado`;
  const hash = await buildCompressedGiftHash();
  return `${base}${hash}`;
}

function updateQrModeUi() {
  const instBtn = document.getElementById("qrModeInstantBtn");
  const statBtn = document.getElementById("qrModeStaticBtn");
  const desc = document.getElementById("qrModeDesc");
  if (instBtn && statBtn) {
    instBtn.className = `seg-btn ${qrLinkMode === "instant" ? "active" : ""}`;
    statBtn.className = `seg-btn ${qrLinkMode === "static" ? "active" : ""}`;
  }
  if (desc) {
    desc.innerHTML = qrLinkMode === "instant"
      ? "<strong>Link Instan:</strong> Membawa buket, bungkus, kartu mini, tema, LDR &amp; surat langsung di dalam URL/QR—langsung sama di HP lain tanpa upload ulang! (Jika mengganti foto sendiri, tetap unduh &amp; upload <strong>index.html</strong> di bawah)."
      : "<strong>Link Pendek (#kado):</strong> QR super cepat di-scan. Gunakan setelah kamu mengunduh &amp; mengunggah <strong>index.html</strong> permanen di bawah ke GitHub agar semua foto &amp; settingan 100% sama di setiap perangkat.";
  }
}

function getThemePaletteForQr() {
  const th = state.data.theme || "burgundy";
  if (th === "dusk") return { top: "#9c471e", bot: "#241107", qrDark: "#47210d", gold: "#f7cf86" };
  if (th === "lavender") return { top: "#4f3296", bot: "#100b26", qrDark: "#271747", gold: "#e7d4a6" };
  if (th === "sage") return { top: "#34634c", bot: "#0f1f18", qrDark: "#173025", gold: "#e4cf9c" };
  if (th === "rose") return { top: "#9e3b5e", bot: "#2b0c18", qrDark: "#471426", gold: "#f2d5a7" };
  if (th === "midnight") return { top: "#24437a", bot: "#091124", qrDark: "#122140", gold: "#ebd096" };
  return { top: "#691930", bot: "#1e050c", qrDark: "#3f121e", gold: "#e4bd7a" };
}

async function renderQrCode() {
  const box = document.getElementById("qrContainer");
  const hint = document.getElementById("qrModeHint");
  const capInp = document.getElementById("qrCaptionInp");
  const customCap = capInp && capInp.value.trim() ? capInp.value.trim() : "Scan QR untuk membuka amplop & buketmu ♡";
  const pal = getThemePaletteForQr();
  box.innerHTML = "";
  const target = await getQrTargetUrlAsync();
  latestQrUrl = target;
  if (typeof QRCode === "undefined") {
    box.textContent = "QR tidak tersedia offline.";
    return;
  }
  const qrText = target.length > 2650 && qrLinkMode === "instant" ? `${getBaseHostingUrl()}#kado` : target;
  try {
    new QRCode(box, {
      text: qrText,
      width: 156,
      height: 156,
      colorDark: pal.qrDark,
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.L
    });
    if (hint) {
      hint.textContent = qrText !== target
        ? "Surat ekstra panjang — gunakan 'Salin Link' atau Download index.html ♡"
        : customCap;
    }
  } catch (e) {
    new QRCode(box, {
      text: `${getBaseHostingUrl()}#kado`,
      width: 156,
      height: 156,
      colorDark: pal.qrDark,
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.L
    });
    if (hint) hint.textContent = customCap;
  }
}

function openQrModal() {
  document.getElementById("qrRecipientLabel").textContent = `UNTUK ${state.data.recipient.toUpperCase()}`;
  document.getElementById("qrModal").classList.add("open");
  updateQrModeUi();
  renderQrCode();
}

function syncGhUrl() {
  const u = document.getElementById("ghUser").value.trim().replace(/^@/, "");
  const r = document.getElementById("ghRepo").value.trim().replace(/^\/+|\/+$/g, "");
  if (u && r) {
    document.getElementById("qrCustomUrl").value = `https://${u}.github.io/${r}/`;
    renderQrCode();
  }
}
document.getElementById("ghUser").addEventListener("input", syncGhUrl);
document.getElementById("ghRepo").addEventListener("input", syncGhUrl);
document.getElementById("qrCustomUrl").addEventListener("input", renderQrCode);
document.getElementById("qrModeInstantBtn").addEventListener("click", () => { qrLinkMode = "instant"; updateQrModeUi(); renderQrCode(); });
document.getElementById("qrModeStaticBtn").addEventListener("click", () => { qrLinkMode = "static"; updateQrModeUi(); renderQrCode(); });

document.getElementById("qrCaptionInp").addEventListener("input", () => {
  const hint = document.getElementById("qrModeHint");
  const val = document.getElementById("qrCaptionInp").value.trim();
  if (hint) hint.textContent = val || "Scan QR untuk membuka amplop & buketmu ♡";
});

document.getElementById("copyGiftLinkBtn").addEventListener("click", async () => {
  const url = latestQrUrl || (await getQrTargetUrlAsync());
  try {
    await navigator.clipboard.writeText(url);
    showToast("Link kado dengan settinganmu berhasil disalin! ♡");
  } catch (e) {
    fallbackCopy(url, () => showToast("Link kado berhasil disalin! ♡"));
  }
});

document.getElementById("downloadQrBtn").addEventListener("click", () => {
  const qrImg = document.querySelector("#qrContainer img") || document.querySelector("#qrContainer canvas");
  if (!qrImg) return showToast("QR belum siap.");

  const c = document.createElement("canvas");
  c.width = 540;
  c.height = 680;
  const ctx = c.getContext("2d");

  // Dynamic background matching user's active theme (Burgundy / Senja / Lavender)
  const pal = getThemePaletteForQr();
  const g = ctx.createLinearGradient(0, 0, 0, 680);
  g.addColorStop(0, pal.top);
  g.addColorStop(1, pal.bot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 540, 680);

  // Gold hairline border
  ctx.strokeStyle = "rgba(217, 178, 115, 0.65)";
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 492, 632);

  // Header text
  ctx.fillStyle = "#e7c587";
  ctx.font = "italic 34px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("For You, My Love", 270, 96);

  ctx.fillStyle = "#fbf2e6";
  ctx.font = "600 15px Inter, sans-serif";
  ctx.fillText(`UNTUK ${state.data.recipient.toUpperCase()}`, 270, 128);

  // White QR frame
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(110, 162, 320, 320);
  ctx.drawImage(qrImg, 130, 182, 280, 280);

  // Footer
  ctx.fillStyle = "#fbf2e6";
  ctx.font = "16px Georgia, serif";
  const capTxt = (document.getElementById("qrCaptionInp")?.value || "").trim() || "Scan QR untuk membuka amplop & buketmu ♡";
  ctx.fillText(capTxt, 270, 542);
  ctx.fillStyle = "#e7c587";
  ctx.font = "italic 20px Georgia, serif";
  ctx.fillText(state.data.sender, 270, 586);

  const a = document.createElement("a");
  a.download = `QR-Kado-${state.data.recipient.replace(/[^a-z0-9]/gi, "_")}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
  showToast("Kartu QR PNG berhasil diunduh!");
});

function exportBakedHtml(lockRecipient) {
  const clone = document.documentElement.cloneNode(true);
  const clStage = clone.querySelector("#stage");
  if (clStage) clStage.innerHTML = "";
  const clAmb = clone.querySelector("#ambientLayer");
  if (clAmb) clAmb.innerHTML = "";
  clone.querySelectorAll(".overlay.open, .audio-dock.open, .toast.show").forEach((el) => {
    el.classList.remove("open", "show");
  });
  let outHtml = "<!DOCTYPE html>\n" + clone.outerHTML;
  outHtml = outHtml.replace(
    /const RECIPIENT_LOCKED = (?:false|true);/,
    `const RECIPIENT_LOCKED = ${lockRecipient ? "true" : "false"};`
  );
  const safeJson = JSON.stringify(state.data).replace(/<\/script/gi, "<\\/script");
  const bakedBlock = `/* BAKED_DATA_START */\n    const DEFAULT_DATA = ${safeJson};\n    /* BAKED_DATA_END */`;
  outHtml = outHtml.replace(/\/\* BAKED_DATA_START \*\/[\s\S]*?\/\* BAKED_DATA_END \*\//, bakedBlock);
  const blob = new Blob([outHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "index.html";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
  showToast(lockRecipient
    ? "index.html Final (terkunci) diunduh — upload ke GitHub agar sama di semua HP! ♡"
    : "index.html Studio + Settingan Ku diunduh permanen! ♡");
}

document.getElementById("downloadHtmlBtn").addEventListener("click", () => exportBakedHtml(true));
document.getElementById("downloadStudioHtmlBtn").addEventListener("click", () => exportBakedHtml(false));

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `settingan-kado-${(state.data.recipient || "2027").replace(/[^a-z0-9]/gi, "_")}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Backup settingan (.json) berhasil disimpan! ♡");
});

document.getElementById("importJsonInp").addEventListener("change", (ev) => {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      state.data = { ...JSON.parse(JSON.stringify(DEFAULT_DATA)), ...parsed };
      saveData();
      render();
      updateQrModeUi();
      renderQrCode();
      showToast("Settingan kado berhasil dimuat! ♡");
    } catch (err) {
      showToast("File backup JSON tidak valid.");
    }
  };
  reader.readAsText(file);
  ev.target.value = "";
});

/* Global Listeners */
document.getElementById("btnModeEditor").addEventListener("click", () => setMode("editor"));
document.getElementById("btnModePreview").addEventListener("click", () => setMode("recipient"));
document.getElementById("openQrBtn").addEventListener("click", openQrModal);
document.getElementById("closeQrBtn").addEventListener("click", () => document.getElementById("qrModal").classList.remove("open"));
document.getElementById("soundBtn").addEventListener("click", () => {
  const dock = document.getElementById("audioDock");
  const opening = !dock.classList.contains("open");
  dock.classList.toggle("open");
  if (opening && !state.audioPlaying) toggleSound(true);
});
document.getElementById("closeAudioDockBtn").addEventListener("click", () => {
  document.getElementById("audioDock").classList.remove("open");
});
document.getElementById("dockPlayBtn").addEventListener("click", () => toggleSound());
document.getElementById("volSlider").addEventListener("input", (e) => applyVolume(e.target.value));

document.getElementById("closePsBtn").addEventListener("click", () => document.getElementById("psModal").classList.remove("open"));
document.getElementById("closeBqCardBtn").addEventListener("click", () => document.getElementById("bqCardModal").classList.remove("open"));
document.getElementById("closeReplyBtn").addEventListener("click", () => document.getElementById("replyModal").classList.remove("open"));

document.getElementById("copyReplyBtn").addEventListener("click", () => {
  const txt = document.getElementById("replyInput").value.trim() || "Makasih banyak ya untuk surat dan buketnya ♡";
  const done = () => { showToast("Balasan tersalin!"); document.getElementById("replyModal").classList.remove("open"); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done).catch(() => fallbackCopy(txt, done));
  } else {
    fallbackCopy(txt, done);
  }
});

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  if (cb) cb();
}


/* ================= DYNAMIC ROMANTIC EXTRAS + 2 NEW FEATURES ================= */
function getCouponsList() {
  return Array.isArray(state.data.coupons) && state.data.coupons.length
    ? state.data.coupons
    : DEFAULT_DATA.coupons;
}
function getReasonsList() {
  return Array.isArray(state.data.reasons) && state.data.reasons.length
    ? state.data.reasons
    : DEFAULT_DATA.reasons;
}
function getOpenWhenList() {
  return Array.isArray(state.data.openWhen) && state.data.openWhen.length
    ? state.data.openWhen
    : DEFAULT_DATA.openWhen;
}
function getSavedWishes() {
  try {
    const arr = JSON.parse(localStorage.getItem("wish_2027_list_v2") || "[]");
    if (Array.isArray(arr) && arr.length) return arr;
    const legacy = localStorage.getItem("wish_2027_saved");
    return legacy ? [legacy] : [];
  } catch (e) { return []; }
}
function saveWishesList(arr) {
  try {
    localStorage.setItem("wish_2027_list_v2", JSON.stringify(arr));
    if (arr.length) localStorage.setItem("wish_2027_saved", arr[0]);
  } catch (e) {}
}

function openCouponsModal() {
  const coupons = getCouponsList();
  const titleEl = document.getElementById("couponsModalTitle");
  const subEl = document.getElementById("couponsModalSub");
  const progEl = document.getElementById("couponsProgress");
  const list = document.getElementById("couponsList");
  if (titleEl) titleEl.textContent = state.data.couponsTitle || "Kupon Cinta Untukmu";
  if (subEl) subEl.textContent = state.data.couponsSub || "Ketuk kupon mana saja untuk mengklaimnya—berlaku selamanya.";
  let claimed = {};
  try { claimed = JSON.parse(localStorage.getItem("love_coupons_claimed_v1") || "{}"); } catch (e) {}
  const claimedCount = coupons.filter((c) => !!claimed[c.id]).length;
  if (progEl) progEl.textContent = `${claimedCount} dari ${coupons.length} kupon diklaim`;
  list.innerHTML = coupons.map((c) => {
    const isC = !!claimed[c.id];
    return `<button type="button" data-cid="${esc(c.id)}" class="coupon-ticket ${isC ? "claimed" : ""}">
      <div style="font-size:13px;font-weight:700;color:var(--ink);padding-right:86px;">${esc(c.title)}</div>
      <div class="coupon-ticket-desc">${esc(c.desc)}</div>
      ${isC ? `<span class="coupon-stamp">DIKLAIM ♡</span>` : `<span style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:11px;font-weight:700;color:var(--rose-deep);">Klaim →</span>`}
    </button>`;
  }).join("");
  list.querySelectorAll("[data-cid]").forEach((b) => {
    b.addEventListener("click", () => {
      claimed[b.dataset.cid] = !claimed[b.dataset.cid];
      try { localStorage.setItem("love_coupons_claimed_v1", JSON.stringify(claimed)); } catch (e) {}
      chime(claimed[b.dataset.cid] ? 783.99 : 440);
      showToast(claimed[b.dataset.cid] ? "Kupon berhasil diklaim! Screenshot untuk ditagih ♡" : "Klaim kupon dibatalkan");
      openCouponsModal();
    });
  });
  document.getElementById("couponsModal").classList.add("open");
}

function openReasonsModal() {
  const reasons = getReasonsList();
  if (state.reasonIdx >= reasons.length || state.reasonIdx < 0) state.reasonIdx = 0;
  const titleEl = document.getElementById("reasonsModalTitle");
  const subEl = document.getElementById("reasonsModalSub");
  const txt = document.getElementById("reasonText");
  const lbl = document.getElementById("reasonIdxLbl");
  const dots = document.getElementById("reasonDotsRow");
  if (titleEl) titleEl.textContent = state.data.reasonsTitle || "Alasan Aku Memilihmu";
  if (subEl) subEl.textContent = state.data.reasonsSub || "Ketuk kartu atau tombol navigasi untuk membaca tiap alasan.";
  if (lbl) lbl.textContent = `ALASAN ${state.reasonIdx + 1} / ${reasons.length}`;
  if (txt) txt.textContent = `"${reasons[state.reasonIdx]}"`;
  if (dots) {
    dots.innerHTML = reasons.map((_, i) => `<button type="button" data-rdot="${i}" class="reason-dot ${i === state.reasonIdx ? "active" : ""}" aria-label="Alasan ${i + 1}"></button>`).join("");
    dots.querySelectorAll("[data-rdot]").forEach((d) => {
      d.addEventListener("click", () => {
        state.reasonIdx = Number(d.dataset.rdot);
        chime(659.25);
        openReasonsModal();
      });
    });
  }
  document.getElementById("reasonsModal").classList.add("open");
}

function stepReason(delta) {
  const reasons = getReasonsList();
  state.reasonIdx = (state.reasonIdx + delta + reasons.length) % reasons.length;
  chime(659.25);
  openReasonsModal();
}

document.getElementById("reasonCardBtn").addEventListener("click", () => stepReason(1));
document.getElementById("reasonPrevBtn").addEventListener("click", () => stepReason(-1));
document.getElementById("reasonNextBtn").addEventListener("click", () => stepReason(1));

function renderWishHistory() {
  const box = document.getElementById("wishSavedBox");
  const wishes = getSavedWishes();
  if (!box) return;
  if (!wishes.length) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  box.classList.remove("hidden");
  box.innerHTML = wishes.map((w, i) => `
    <div class="wish-history-item">
      <div><strong style="color:var(--rose-deep);">✦</strong> "${esc(w)}"</div>
      <button type="button" data-del-wish="${i}" style="border:none;background:transparent;color:var(--sub);cursor:pointer;font-size:13px;line-height:1;padding:2px 4px;" aria-label="Hapus harapan">&times;</button>
    </div>
  `).join("");
  box.querySelectorAll("[data-del-wish]").forEach((b) => {
    b.addEventListener("click", () => {
      const arr = getSavedWishes();
      arr.splice(Number(b.dataset.delWish), 1);
      saveWishesList(arr);
      renderWishHistory();
    });
  });
}

function openWishModal() {
  const t = document.getElementById("wishModalTitle");
  const s = document.getElementById("wishModalSub");
  const inp = document.getElementById("wishInput");
  const sb = document.getElementById("wishSenderBox");
  if (t) t.textContent = state.data.capsuleTitle || "Kapsul Harapan 2027";
  if (s) s.textContent = state.data.capsuleSub || "Tulis satu harapan atau tempat yang ingin kita kunjungi bersama di 2027.";
  if (inp) inp.placeholder = state.data.capsulePlaceholder || "Semoga di 2027 kita bisa...";
  if (sb) {
    const sw = (state.data.capsuleSenderWish || "").trim();
    if (sw) {
      sb.classList.remove("hidden");
      sb.innerHTML = `<div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--rose-deep);margin-bottom:2px;">Harapan dari ${esc(state.data.sender || "Aku")}</div>"${esc(sw)}"`;
    } else {
      sb.classList.add("hidden");
    }
  }
  renderWishHistory();
  document.getElementById("wishModal").classList.add("open");
  chime(587.33);
}

document.getElementById("saveWishBtn").addEventListener("click", () => {
  const inp = document.getElementById("wishInput");
  const val = (inp.value || "").trim();
  if (!val) return showToast("Tulis harapanmu dulu ya ♡");
  const arr = getSavedWishes();
  arr.unshift(val);
  saveWishesList(arr.slice(0, 10));
  inp.value = "";
  renderWishHistory();
  chime(783.99);
  showToast("Harapan tersimpan ke bintang ♡");
});

document.getElementById("copyWishBtn").addEventListener("click", async () => {
  const typed = (document.getElementById("wishInput").value || "").trim();
  const wishes = getSavedWishes();
  const target = typed || wishes[0];
  if (!target) return showToast("Tulis harapanmu dulu ya ♡");
  const title = state.data.capsuleTitle || "Kapsul Harapan 2027";
  const msg = `${title} untuk kita: "${target}" ♡`;
  try { await navigator.clipboard.writeText(msg); showToast("Harapan disalin — siap kirim ke WA! ♡"); }
  catch (e) { fallbackCopy(msg, () => showToast("Harapan disalin!")); }
});

// Feature 1: Open When Envelopes Modal Logic
let openedEnvelopesSet = new Set();
function openOpenWhenModal() {
  const list = getOpenWhenList();
  const box = document.getElementById("openWhenList");
  box.innerHTML = list.map((item) => {
    const isOpen = openedEnvelopesSet.has(item.id);
    return `<button type="button" data-ow-id="${esc(item.id)}" class="openwhen-card ${isOpen ? "opened" : ""}">
      <div class="openwhen-head">
        <span class="openwhen-title">${esc(item.title)}</span>
        <span class="openwhen-badge">${isOpen ? "Terbuka" : "Buka"}</span>
      </div>
      ${isOpen ? `<div class="openwhen-body">${esc(item.body)}</div>` : ""}
    </button>`;
  }).join("");
  box.querySelectorAll("[data-ow-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.owId;
      if (openedEnvelopesSet.has(id)) openedEnvelopesSet.delete(id);
      else openedEnvelopesSet.add(id);
      chime(openedEnvelopesSet.has(id) ? 659.25 : 440);
      openOpenWhenModal();
    });
  });
  document.getElementById("openWhenModal").classList.add("open");
  chime(587.33);
}

// Feature 2: LDR Heartbeat Sync / Kirim Pelukan Modal Logic
function getHugCount() {
  try { return Math.max(0, Number(localStorage.getItem("ldr_hug_count_v1") || "0") || 0); }
  catch (e) { return 0; }
}
function setHugCount(n) {
  try { localStorage.setItem("ldr_hug_count_v1", String(n)); } catch (e) {}
}
function updateHeartbeatUi() {
  const cnt = getHugCount();
  const pill = document.getElementById("hbCountPill");
  const msg = document.getElementById("hbStatusMsg");
  if (pill) pill.textContent = `Pelukan terkirim: ${cnt}`;
  if (msg) {
    msg.textContent = cnt === 0
      ? "Ketuk berkali-kali untuk mengirim lebih banyak pelukan."
      : cnt < 5
        ? "Hangat sekali — detak rindumu sedang meluncur ke sana."
        : `${cnt} pelukan hangat siap dikirim ke ${state.data.sender || "pasanganmu"}!`;
  }
}
function openHeartbeatModal() {
  updateHeartbeatUi();
  document.getElementById("heartbeatModal").classList.add("open");
  chime(523.25);
}
document.getElementById("hbHeartBtn").addEventListener("click", () => {
  const next = getHugCount() + 1;
  setHugCount(next);
  updateHeartbeatUi();
  chime(523.25 + Math.min(260, (next % 6) * 44));
  try { if (navigator.vibrate) navigator.vibrate([25, 45, 25]); } catch (e) {}
  const stg = document.getElementById("hbStage");
  if (stg) {
    const ring = document.createElement("span");
    ring.className = "hb-ring pulse";
    stg.appendChild(ring);
    setTimeout(() => ring.remove(), 920);
  }
});
document.getElementById("hbResetBtn").addEventListener("click", () => {
  setHugCount(0);
  updateHeartbeatUi();
  showToast("Hitungan pelukan direset.");
});
document.getElementById("hbCopyWaBtn").addEventListener("click", async () => {
  const cnt = Math.max(1, getHugCount());
  const msg = `Aku baru saja mengirim ${cnt} pelukan & detak rindu dari kado buketmu ♡ Kangen banget sama kamu!`;
  try { await navigator.clipboard.writeText(msg); showToast("Pesan Detak Rindu disalin — siap kirim ke WA! ♡"); }
  catch (e) { fallbackCopy(msg, () => showToast("Pesan disalin!")); }
});

function downloadKeepsakePng() {
  const pal = getThemePaletteForQr();
  const c = document.createElement("canvas");
  c.width = 600; c.height = 760;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 760);
  g.addColorStop(0, pal.top); g.addColorStop(1, pal.bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 600, 760);
  ctx.strokeStyle = pal.gold; ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 548, 708);
  ctx.strokeStyle = "rgba(231,197,135,0.35)"; ctx.lineWidth = 1;
  ctx.strokeRect(36, 36, 528, 688);

  ctx.fillStyle = pal.gold; ctx.textAlign = "center";
  ctx.font = "600 13px Inter, sans-serif";
  ctx.fillText("KEEPSAKE MEMORY CARD · 2027", 300, 96);
  ctx.font = "italic 46px Georgia, serif";
  ctx.fillText(`Untuk ${state.data.recipient}`, 300, 162);

  // Inner warm ivory card
  ctx.fillStyle = "#fbf2e6";
  ctx.fillRect(64, 206, 472, 360);
  ctx.strokeStyle = "rgba(217,178,115,0.6)";
  ctx.strokeRect(76, 218, 448, 336);

  ctx.fillStyle = pal.qrDark;
  ctx.font = "600 22px Georgia, serif";
  ctx.fillText((state.data.letterTitle || "Surat Untukmu").slice(0, 34), 300, 274);

  ctx.font = "italic 18px Georgia, serif";
  ctx.fillStyle = "#5c2c38";
  const note = state.data.bouquetNote || state.data.psNote || "Setiap langkah di 2027 terasa lebih indah bersamamu.";
  const words = note.split(/\s+/);
  let line = "", y = 340;
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > 390 && line) {
      ctx.fillText(line, 300, y); line = w; y += 30;
      if (y > 490) break;
    } else { line = test; }
  }
  if (line && y <= 490) ctx.fillText(line, 300, y);

  ctx.fillStyle = pal.gold;
  ctx.font = "600 14px Inter, sans-serif";
  ctx.fillText(state.data.ldrMode !== false ? `TARGET BERTEMU: ${(state.data.meetLabel || "10 & 11 JANUARI 2027").toUpperCase()}` : "FOREVER & ALWAYS · 2027", 300, 628);
  ctx.fillStyle = "#fbf2e6";
  ctx.font = "italic 24px Georgia, serif";
  ctx.fillText(`— ${state.data.sender}`, 300, 676);

  const a = document.createElement("a");
  a.download = `Keepsake-${(state.data.recipient || "2027").replace(/[^a-z0-9]/gi, "_")}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
  chime(659.25);
  showToast("Kartu Kenangan PNG berhasil diunduh! ♡");
}

document.querySelectorAll("[data-close-modal]").forEach((b) => {
  b.addEventListener("click", () => {
    const m = document.getElementById(b.dataset.closeModal);
    if (m) m.classList.remove("open");
  });
});

document.getElementById("ambienceBtn").addEventListener("click", () => {
  const order = ["flowers", "fireflies", "calm"];
  const labels = {
    flowers: { icon: "✿", text: "Kelopak" },
    fireflies: { icon: "✦", text: "Cahaya" },
    calm: { icon: "○", text: "Tenang" }
  };
  const next = order[(order.indexOf(state.ambienceMode) + 1) % order.length];
  state.ambienceMode = next;
  const item = labels[next];
  document.getElementById("ambienceBtn").innerHTML = `<span aria-hidden="true">${item.icon}</span><span class="topbar-btn-text-hide-xs">${item.text}</span>`;
  initAmbient();
  chime(587.33);
});

const moreMenuBtn = document.getElementById("moreMenuBtn");
const moreMenuDropdown = document.getElementById("moreMenuDropdown");
const resetCacheBtn = document.getElementById("resetCacheBtn");

function closeMoreMenu() {
  if (moreMenuDropdown) moreMenuDropdown.classList.remove("open");
  if (moreMenuBtn) moreMenuBtn.setAttribute("aria-expanded", "false");
}

if (moreMenuBtn && moreMenuDropdown) {
  moreMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = moreMenuDropdown.classList.toggle("open");
    moreMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (e) => {
    if (!moreMenuDropdown.contains(e.target) && e.target !== moreMenuBtn) closeMoreMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMoreMenu();
  });
}

if (resetCacheBtn) {
  resetCacheBtn.addEventListener("click", async () => {
    closeMoreMenu();
    const ok = window.confirm("Reset semua cache dan data tersimpan di browser ini? Pengaturan akan kembali ke bawaan.");
    if (!ok) return;
    try { localStorage.clear(); } catch {}
    try { sessionStorage.clear(); } catch {}
    try {
      if ("caches" in window && caches.keys) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {}
    try {
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch {}
    showToast("Cache & data tersimpan berhasil direset!");
    setTimeout(() => window.location.reload(), 450);
  });
}

window.onload = () => {
  initAmbient();
  initAudioEvents();
  render();
  hydrateCompressedGiftHashIfAny();
};
