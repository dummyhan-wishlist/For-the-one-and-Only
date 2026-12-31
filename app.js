// Flag set to true automatically inside exported recipient-only HTML
    const RECIPIENT_LOCKED = false;

    const FALLING_ASSETS = [
      "assets/head_redrose.png",
      "assets/head_casablanca.png",
      "assets/head_peony.png",
      "assets/head_sunflower.png",
      "assets/head_carnation.png",
      "assets/head_gerbera.png",
      "assets/head_hydrangea.png",
      "assets/head_pinkrose.png"
    ];

    const DEFAULT_BG_AUDIO = "assets/bg_love.m4a";

    const WRAPPER_STYLES = [
      {
        id: "classic",
        name: "Klasik",
        back: "assets/wrap_back.png",
        front: "assets/wrap_front.png",
        height: 248
      },
      {
        id: "korean",
        name: "Korea Blush",
        back: "assets/wrap_korean_back.png",
        front: "assets/wrap_korean_front.png",
        height: 258
      },
      {
        id: "burgundy",
        name: "Burgundy Renda",
        back: "assets/wrap_burgundy_back.png",
        front: "assets/wrap_burgundy_front.png",
        height: 256
      }
    ];

    const FLOWERS = [
      {
        id: "casablanca_pink",
        name: "Lily Casablanca Pink",
        cat: "main",
        src: "assets/flower_casablanca_pink.png",
        meaning: "Cinta yang hangat, lembut, dan kekaguman mendalam untukmu."
      },
      {
        id: "whitelily",
        name: "Lily Putih",
        cat: "main",
        src: "assets/flower_whitelily.png",
        meaning: "Ketulusan hati dan awal baru yang indah di 2027."
      },
      {
        id: "pinkrose",
        name: "Mawar Pink",
        cat: "main",
        src: "assets/flower_rose.png",
        meaning: "Rasa sayang yang manis dan syukur karena memilikimu."
      },
      {
        id: "peony",
        name: "Peony Peach",
        cat: "main",
        src: "assets/flower_peony.png",
        meaning: "Kehangatan di setiap hal kecil yang kita jalani bersama."
      },
      {
        id: "tulip_pink",
        name: "Tulip Pink",
        cat: "main",
        src: "assets/flower_tulip_pink.png",
        meaning: "Kasih sayang tulus yang selalu tumbuh di antara kita."
      },
      {
        id: "hydrangea",
        name: "Hydrangea",
        cat: "main",
        src: "assets/flower_hydrangea.png",
        meaning: "Rasa syukur penuh karena selalu merasa dimengerti olehmu."
      },
      {
        id: "redrose",
        name: "Mawar Merah",
        cat: "main",
        src: "assets/flower_redrose.png",
        meaning: "Cinta yang dalam, komitmen, dan keromantisan klasik yang tak lekang waktu."
      },
      {
        id: "sunflower",
        name: "Bunga Matahari",
        cat: "main",
        src: "assets/flower_sunflower.png",
        meaning: "Kesetiaan, keceriaan, dan energi hangat yang selalu membuat hariku cerah."
      },
      {
        id: "orchid",
        name: "Anggrek Putih",
        cat: "main",
        src: "assets/flower_orchid.png",
        meaning: "Keanggunan, ketahanan cinta, dan kekaguman tulus untuk sosok yang langka."
      },
      {
        id: "carnation",
        name: "Anyelir Pink",
        cat: "main",
        src: "assets/flower_carnation.png",
        meaning: "Kasih sayang yang abadi dan janji bahwa aku tidak akan pernah melupakanmu."
      },
      {
        id: "callalily",
        name: "Calla Lily",
        cat: "main",
        src: "assets/flower_callalily.png",
        meaning: "Kemurnian, keindahan yang tenang, dan kesetiaan di babak baru bersama."
      },
      {
        id: "gerbera",
        name: "Gerbera Coral",
        cat: "main",
        src: "assets/flower_gerbera.png",
        meaning: "Senyum yang tulus, kebahagiaan ringan, dan rasa nyaman di dekatmu."
      },
      {
        id: "lavender",
        name: "Lavender",
        cat: "filler",
        src: "assets/flower_lavender.png",
        meaning: "Rasa tenang setiap kali mendengar ceritamu."
      },
      {
        id: "daisy",
        name: "Chamomile Daisy",
        cat: "filler",
        src: "assets/flower_daisy.png",
        meaning: "Doa agar harimu selalu cerah dan ringan."
      },
      {
        id: "babysbreath",
        name: "Baby's Breath",
        cat: "filler",
        src: "assets/flower_babysbreath.png",
        meaning: "Cinta murni yang abadi dan selalu menemani di setiap langkah."
      },
      {
        id: "eucalyptus",
        name: "Eucalyptus",
        cat: "filler",
        src: "assets/flower_eucalyptus.png",
        meaning: "Kesegaran, keteduhan, dan ruang pulang yang menenangkan."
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
      }
    };

    const RECIPIENT_PAGES = ["envelope", "puzzle", "letter", "scratch", "counter", "bouquet"];

    /* BAKED_DATA_START */
    const DEFAULT_DATA = {
      theme: "burgundy",
      wrapperStyle: "korean",
      bouquetCardStyle: "cream",
      bouquetNote: "Setiap tangkai ini dirangkai khusus untukmu. Simpan hangatnya sampai kita bertemu ya ♡",
      ldrMode: true,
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
        { src: "assets/photo1.jpg", date: "Malam Tahun Baru", caption: "Cahaya kecil untuk menyambut 2027 bersama.", posX: 50, posY: 50, filter: "warm", tilt: -1.5 },
        { src: "assets/photo2.jpg", date: "Sore di Meja Kafe", caption: "Obrolan santai yang selalu bikin hari terasa ringan.", posX: 50, posY: 50, filter: "vintage", tilt: 1.5 },
        { src: "assets/photo3.jpg", date: "Perjalanan Malam", caption: "Lampu jalan, lagu pelan, dan rasa pulang paling nyaman.", posX: 50, posY: 50, filter: "warm", tilt: -1 }
      ],
      bouquet: [
        { uid: 1, flowerId: "lavender", x: -46, y: -56, rot: -24, scale: 0.88, z: 6 },
        { uid: 2, flowerId: "whitelily", x: -28, y: -44, rot: -16, scale: 0.90, z: 9 },
        { uid: 3, flowerId: "casablanca_pink", x: 2, y: -50, rot: 2, scale: 0.98, z: 14 },
        { uid: 4, flowerId: "pinkrose", x: 34, y: -46, rot: 18, scale: 0.86, z: 11 },
        { uid: 5, flowerId: "peony", x: 46, y: -28, rot: 28, scale: 0.80, z: 7 }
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
          }))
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
      if (lbl) lbl.textContent = isLive ? `${currentVolume}%` : "Mati";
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

    function stemTransformCss(st) {
      const fx = st.flipX ? -1 : 1;
      return `translate(calc(-50% + ${st.x}px), calc(-50% + ${st.y}px)) rotate(${st.rot}deg) scale(${fx * st.scale}, ${st.scale})`;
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
            { x: -60, y: -58, rot: -26, scale: 0.96, z: 4, flipX: false },
            { x: 60, y: -58, rot: 26, scale: 0.96, z: 4, flipX: true },
            { x: -42, y: -70, rot: -16, scale: 0.94, z: 5, flipX: false },
            { x: 42, y: -70, rot: 16, scale: 0.94, z: 5, flipX: true },
            { x: 0, y: -74, rot: 0, scale: 0.9, z: 5, flipX: false },
            { x: -72, y: -44, rot: -32, scale: 0.92, z: 3, flipX: false },
            { x: 72, y: -44, rot: 32, scale: 0.92, z: 3, flipX: true }
          ]
        : [
            { x: 0, y: -56, rot: 0, scale: 0.98, z: 16, flipX: false },
            { x: -34, y: -48, rot: -15, scale: 0.92, z: 14, flipX: false },
            { x: 34, y: -48, rot: 15, scale: 0.92, z: 14, flipX: true },
            { x: -18, y: -66, rot: -8, scale: 0.9, z: 12, flipX: false },
            { x: 18, y: -66, rot: 8, scale: 0.9, z: 12, flipX: true },
            { x: -50, y: -38, rot: -24, scale: 0.88, z: 11, flipX: false },
            { x: 50, y: -38, rot: 24, scale: 0.88, z: 11, flipX: true },
            { x: 0, y: -36, rot: 2, scale: 0.9, z: 18, flipX: false },
            { x: -24, y: -34, rot: -12, scale: 0.86, z: 17, flipX: false },
            { x: 24, y: -34, rot: 12, scale: 0.86, z: 17, flipX: true },
            { x: -44, y: -62, rot: -20, scale: 0.88, z: 10, flipX: false },
            { x: 44, y: -62, rot: 20, scale: 0.88, z: 10, flipX: true },
            { x: -10, y: -46, rot: -5, scale: 0.9, z: 15, flipX: false },
            { x: 10, y: -46, rot: 5, scale: 0.9, z: 15, flipX: true }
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

      // Place fillers as symmetrical back halo
      fillers.forEach((st, idx) => {
        const n = fillers.length;
        const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1; // -1..1
        st.x = Math.round(t * 58);
        st.y = Math.round(-62 + Math.abs(t) * 14);
        st.rot = Math.round(t * 26);
        st.scale = 0.94;
        st.z = 3 + idx;
        st.flipX = t > 0;
      });
      // Place main blooms in lush balanced florist fan
      mains.forEach((st, idx) => {
        const n = mains.length;
        const t = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1;
        st.x = Math.round(t * 48);
        st.y = Math.round(-52 + Math.abs(t) * 18 + (idx % 2 === 0 ? -4 : 6));
        st.rot = Math.round(t * 24);
        st.scale = idx === Math.floor(n / 2) ? 1.0 : 0.9;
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
      }
      state.data.bouquet = [...added, ...mains].slice(0, 14);
      saveData();
      chime(587.33);
      render();
    }

    function renderMiniBouquetCardHtml(clickable = false) {
      const st = CARD_STYLES.find((c) => c.id === (state.data.bouquetCardStyle || "cream")) || CARD_STYLES[0];
      const notePreview = (state.data.bouquetNote || "Untukmu ♡").slice(0, 46);
      return `<button type="button" ${clickable ? 'id="openBqCardBtn"' : 'data-bqpanel="wrap"'} class="bq-mini-card ${st.cls}" title="Buka kartu buket">
        <div style="font-size:8px;letter-spacing:0.1em;text-transform:uppercase;opacity:0.75;">Untuk ${esc(state.data.recipient)}</div>
        <div class="font-hand" style="font-size:12px;line-height:1.15;margin-top:2px;">${esc(notePreview)}${(state.data.bouquetNote || "").length > 46 ? "…" : ""}</div>
        <div style="font-size:7.5px;opacity:0.65;margin-top:3px;">${clickable ? "Ketuk kartu ↗" : "Edit kartu"}</div>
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
                  <button type="button" id="autoArrangeBtn" class="preset-btn">✦ Susun Otomatis</button>
                </div>
              </div>
              <div style="font-size:10.5px;color:var(--sub);margin:-2px 0 8px;">Ketuk kartu untuk pilih / batal pilih, atau atur jumlah dengan <strong>− / +</strong> (maks. ${MAX_PER_FLOWER}/jenis).</div>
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
          rightPanelHtml = `
            <div class="studio-desktop-card" style="margin-bottom:0;">
              <div class="studio-section-lbl" style="margin-top:0;">
                <span>Pilih Gaya Daun &amp; Pengisi</span>
                <button type="button" data-green="clear" class="preset-btn">Bersihkan</button>
              </div>
              <div class="greenery-grid">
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
              </div>
              <div class="studio-section-lbl" style="margin-top:10px;"><span>Atau Atur Satuan</span></div>
              <div class="flower-chips" style="margin:0;">
                ${FLOWERS.filter((f) => f.cat === "filler")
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
            </div>`;
        } else if (bp === "wrap") {
          rightPanelHtml = `
            <div class="studio-desktop-card" style="margin-bottom:0;">
              <div class="studio-section-lbl" style="margin-top:0;"><span>Bentuk Bungkus Buket</span></div>
              <div class="wrap-picker">
                ${WRAPPER_STYLES.map(
                  (w) => `<button type="button" data-wrap="${w.id}" class="wrap-card ${curWrapId === w.id ? "active" : ""}">
                    <img src="${esc(w.back)}" alt="${esc(w.name)}" />
                    <span>${esc(w.name)}</span>
                  </button>`
                ).join("")}
              </div>

              <div class="studio-section-lbl"><span>Gaya Kartu Buket</span></div>
              <div class="card-style-pills">
                ${CARD_STYLES.map(
                  (c) => `<button type="button" data-cstyle="${c.id}" class="card-style-pill ${c.cls} ${curCardId === c.id ? "active" : ""}">${c.name}</button>`
                ).join("")}
              </div>
              <input id="edBqNote" type="text" maxlength="160" class="field-input" value="${esc(state.data.bouquetNote || "")}" placeholder="Catatan singkat di kartu buket..." style="padding:7px 10px;font-size:12px;" />

              <div class="preset-row" style="margin:10px 0 0;">
                <button type="button" data-preset="klasik" class="preset-btn">Preset Klasik</button>
                <button type="button" data-preset="korean_lush" class="preset-btn">Preset Korea</button>
                <button type="button" data-preset="burgundy_royal" class="preset-btn">Preset Burgundy</button>
              </div>
            </div>`;
        } else {
          rightPanelHtml = selStem && selFlowerInfo
            ? `<div class="stem-toolbar" style="margin-bottom:0;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <strong style="color:var(--rose-deep);">${esc(selFlowerInfo.name)}</strong>
                  <button type="button" id="undoBqBtn" class="preset-btn" style="padding:2px 8px;" ${state.undoStack.length ? "" : "disabled style='opacity:0.45;'"}>↶ Undo</button>
                </div>
                <p style="font-size:10.5px;color:var(--sub);margin:4px 0 8px;">Geser langsung di kanvas, atau atur rotasi, ukuran, dan mirror di bawah ini.</p>
                <div class="slider-row">
                  <span style="width:44px;color:var(--sub);">Putar</span>
                  <input id="stemRotRange" type="range" min="-65" max="65" value="${selStem.rot}" />
                  <span style="width:34px;text-align:right;">${selStem.rot}&deg;</span>
                </div>
                <div class="slider-row">
                  <span style="width:44px;color:var(--sub);">Ukuran</span>
                  <input id="stemScaleRange" type="range" min="0.65" max="1.30" step="0.02" value="${selStem.scale}" />
                  <span style="width:34px;text-align:right;">${Math.round(selStem.scale * 100)}%</span>
                </div>
                <div class="stem-actions" style="margin-top:10px;">
                  <button id="stemMirrorBtn" type="button" class="stem-act-btn ${selStem.flipX ? "active" : ""}">⇄ Mirror</button>
                  <button id="stemBackBtn" type="button" class="stem-act-btn">↓ Belakang</button>
                  <button id="stemFrontBtn" type="button" class="stem-act-btn">↑ Depan</button>
                  <button id="stemDupBtn" type="button" class="stem-act-btn">⧉ Duplikat</button>
                  <button id="stemDelBtn" type="button" class="stem-act-btn danger">Hapus</button>
                </div>
              </div>`
            : `<div class="studio-desktop-card">Ketuk salah satu bunga di kanvas untuk mengatur posisinya.</div>`;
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
                <button type="button" data-bqpanel="flowers" class="bq-step-btn ${bp === "flowers" ? "active" : ""}">1. Bunga</button>
                <button type="button" data-bqpanel="greenery" class="bq-step-btn ${bp === "greenery" ? "active" : ""}">2. Daun</button>
                <button type="button" data-bqpanel="wrap" class="bq-step-btn ${bp === "wrap" ? "active" : ""}">3. Bungkus</button>
                <button type="button" data-bqpanel="stem" class="bq-step-btn ${bp === "stem" ? "active" : ""}">4. Atur</button>
              </div>
              ${rightPanelHtml}
            </div>
          </div>
        `;
      } else if (tab === "letter") {
        const wordCnt = (state.data.letterBody || "").trim() ? (state.data.letterBody || "").trim().split(/\s+/).length : 0;
        tabBody = `
          <div class="letter-ed-wrap">
            <div class="letter-ed-col">
              <div class="ed-card-box">
                <div class="ed-sec-head">
                  <span class="ed-sec-title">Tema &amp; Identitas</span>
                  <span class="ed-sec-meta">${state.data.theme === "dusk" ? "Senja" : state.data.theme === "lavender" ? "Lavender" : "Burgundy"}</span>
                </div>
                <div class="theme-swatch-grid">
                  <button type="button" data-th="burgundy" class="theme-swatch-btn ${state.data.theme === "burgundy" ? "active" : ""}">
                    <span class="theme-dot" style="background:linear-gradient(135deg,#691d30,#2a0812);"></span>
                    <span>Burgundy</span>
                  </button>
                  <button type="button" data-th="dusk" class="theme-swatch-btn ${state.data.theme === "dusk" ? "active" : ""}">
                    <span class="theme-dot" style="background:linear-gradient(135deg,#8a4840,#3c1a18);"></span>
                    <span>Senja</span>
                  </button>
                  <button type="button" data-th="lavender" class="theme-swatch-btn ${state.data.theme === "lavender" ? "active" : ""}">
                    <span class="theme-dot" style="background:linear-gradient(135deg,#5a3e87,#221538);"></span>
                    <span>Lavender</span>
                  </button>
                </div>
                <div class="grid-2" style="margin-top:4px;">
                  <div><label class="field-lbl" for="edRec">Untuk</label><input id="edRec" class="field-input" value="${esc(state.data.recipient)}" /></div>
                  <div><label class="field-lbl" for="edSen">Dari</label><input id="edSen" class="field-input" value="${esc(state.data.sender)}" /></div>
                </div>
              </div>

              <div class="ed-card-box">
                <div class="ed-sec-head">
                  <span class="ed-sec-title">Mode Hubungan</span>
                  <span class="ed-sec-meta">${state.data.ldrMode !== false ? "LDR Aktif" : "Klasik"}</span>
                </div>
                <div class="seg-track">
                  <button type="button" data-ldr="on" class="seg-btn ${state.data.ldrMode !== false ? "active" : ""}">Mode LDR</button>
                  <button type="button" data-ldr="off" class="seg-btn ${state.data.ldrMode === false ? "active" : ""}">Non-LDR (Klasik)</button>
                </div>
                <div style="font-size:11px;color:var(--sub);margin-bottom:8px;line-height:1.4;">${state.data.ldrMode !== false ? "Menampilkan stempel Air Mail, animasi pesawat &amp; countdown hari bertemu." : "Menampilkan hitungan durasi bersama tanpa ornamen LDR."}</div>
                ${
                  state.data.ldrMode !== false
                    ? `<div class="grid-2">
                        <div><label class="field-lbl" for="edDate" style="margin-top:2px;">Tanggal Bertemu</label><input id="edDate" type="date" class="field-input" value="${esc(state.data.meetDate || "2027-01-10")}" /></div>
                        <div><label class="field-lbl" for="edMeetLbl" style="margin-top:2px;">Label Pertemuan</label><input id="edMeetLbl" class="field-input" value="${esc(state.data.meetLabel || "10 & 11 Januari 2027")}" /></div>
                      </div>`
                    : `<div><label class="field-lbl" for="edStartDate" style="margin-top:2px;">Tanggal Mulai Bersama</label><input id="edStartDate" type="date" class="field-input" value="${esc(state.data.startDate || "2025-01-01")}" /></div>`
                }
              </div>

              <div class="ed-card-box">
                <div class="ed-sec-head" style="margin-bottom:9px;">
                  <span class="ed-sec-title">Musik Latar</span>
                  <span class="ed-sec-meta">Vol 45%</span>
                </div>
                <div class="music-strip">
                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                    <span class="music-icon-badge" aria-hidden="true">&#9835;</span>
                    <div style="min-width:0;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${state.data.customAudio ? esc(state.data.customAudioName || "Audio Kustom") : "wave to earth — love."}</div>
                      <div style="font-size:10.5px;color:var(--sub);">${state.data.customAudio ? "Audio kustom aktif" : "Otomatis diputar saat surat dibuka"}</div>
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
              <div class="ed-card-box ed-letter-pane">
                <div class="ed-sec-head">
                  <span class="ed-sec-title">Naskah Surat Cinta</span>
                  <span id="edWordCount" class="ed-sec-meta">${wordCnt} kata</span>
                </div>
                <label class="field-lbl" for="edTitle" style="margin-top:0;">Judul Surat</label>
                <input id="edTitle" class="field-input" value="${esc(state.data.letterTitle)}" style="margin-bottom:8px;" />

                <label class="field-lbl" for="edBody" style="margin-top:2px;">Isi Surat</label>
                <textarea id="edBody" rows="9" class="field-textarea ed-letter-textarea">${esc(state.data.letterBody)}</textarea>

                <label class="field-lbl" for="edPs" style="margin-top:10px;">P.S. Rahasia (Muncul di amplop kecil)</label>
                <textarea id="edPs" rows="2" class="field-textarea ed-ps-textarea">${esc(state.data.psNote)}</textarea>
              </div>
            </div>
          </div>
        `;
      } else {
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
      }

      stage.innerHTML = `
        <div class="stationery-card">
          <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:var(--sub);margin-bottom:2px;">Studio Pembuat Kado</div>
          <h1 class="card-title" style="font-size:26px;margin-bottom:10px;">Rangkai Surat &amp; Buketmu</h1>

          <div class="ed-tabs">
            <button type="button" data-edtab="bouquet" class="ed-tab ${tab === "bouquet" ? "active" : ""}">1. Rangkai Buket</button>
            <button type="button" data-edtab="letter" class="ed-tab ${tab === "letter" ? "active" : ""}">2. Surat &amp; Tema</button>
            <button type="button" data-edtab="photos" class="ed-tab ${tab === "photos" ? "active" : ""}">3. Foto</button>
          </div>

          ${tabBody}

          <div class="nav-row studio-footer-bar">
            <button id="edPreviewBtn" type="button" class="pill-btn pill-ghost-light">Preview</button>
            <button id="edQrBtn" type="button" class="pill-btn pill-gold">Buat QR Kado ♡</button>
          </div>
        </div>
      `;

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
            if (mini) mini.textContent = (bqNoteInp.value || "Untukmu ♡").slice(0, 46) + (bqNoteInp.value.length > 46 ? "…" : "");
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
        stage.querySelectorAll("[data-th]").forEach((b) => {
          b.addEventListener("click", () => { state.data.theme = b.dataset.th; saveData(); render(); });
        });
        const bind = (id, key) => {
          const el = document.getElementById(id);
          if (el) el.addEventListener("input", () => { state.data[key] = el.value; saveData(); });
        };
        bind("edRec", "recipient");
        bind("edSen", "sender");
        stage.querySelectorAll("[data-ldr]").forEach((b) => {
          b.addEventListener("click", () => {
            state.data.ldrMode = b.dataset.ldr === "on";
            saveData();
            chime(587.33);
            render();
          });
        });
        bind("edDate", "meetDate");
        bind("edMeetLbl", "meetLabel");
        bind("edStartDate", "startDate");
        bind("edTitle", "letterTitle");
        bind("edBody", "letterBody");
        bind("edPs", "psNote");
        const bodyEl = document.getElementById("edBody");
        const wcEl = document.getElementById("edWordCount");
        if (bodyEl && wcEl) {
          bodyEl.addEventListener("input", () => {
            const w = bodyEl.value.trim() ? bodyEl.value.trim().split(/\s+/).length : 0;
            wcEl.textContent = `${w} kata`;
          });
        }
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
          e.preventDefault();
          const uid = Number(el.dataset.dragUid);
          const st = state.data.bouquet.find((s) => s.uid === uid);
          if (!st) return;

          const wasSelected = state.selectedStemUid === uid;
          state.selectedStemUid = uid;
          el.setPointerCapture(e.pointerId);

          const startX = e.clientX;
          const startY = e.clientY;
          const origX = st.x;
          const origY = st.y;
          let moved = false;

          const onMove = (ev) => {
            const dx = ev.clientX - startX;
            const dy = ev.clientY - startY;
            if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
            let nx = Math.max(-115, Math.min(115, Math.round(origX + dx)));
            const ny = Math.max(-88, Math.min(48, Math.round(origY + dy)));
            const guide = document.getElementById("snapGuideV");
            if (Math.abs(nx) <= 6) { nx = 0; if (guide) guide.classList.add("show"); }
            else if (guide) guide.classList.remove("show");
            st.x = nx;
            st.y = ny;
            updateStemTransformDom(st);
          };

          const onUp = () => {
            const guide = document.getElementById("snapGuideV");
            if (guide) guide.classList.remove("show");
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerup", onUp);
            el.removeEventListener("pointercancel", onUp);
            saveData();
            if (!wasSelected) state.bqPanel = "stem";
            if (!wasSelected || moved) render();
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerup", onUp);
          el.addEventListener("pointercancel", onUp);
        });
      });
    }

    /* ================= RECIPIENT EXPERIENCE (NO PIN, NO SCROLL, READ-ONLY BOUQUET) ================= */
    function renderRecipientPage() {
      if (state.page === "envelope") {
        stage.innerHTML = `
          <div style="text-align:center;">
            <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:var(--gold);margin-bottom:6px;">Sebuah Surat untukmu</div>
            <h1 class="font-serif" style="font-size:38px;font-weight:600;margin:0 0 6px;color:var(--paper);line-height:1.1;">Untuk ${esc(state.data.recipient)}</h1>
            <p style="font-size:13px;color:rgba(251,242,230,0.78);margin:0 0 24px;">Ketuk segel lilin untuk membuka suratmu</p>

            <div id="envTrigger" class="envelope-wrap" role="button" tabindex="0" aria-label="Buka amplop">
              ${state.data.ldrMode !== false ? `<div class="postmark-badge">✈ LDR EXPRESS</div><div class="airmail-stamp">VIA AIR MAIL<br/>${esc((state.data.meetLabel || "10–11 JAN").slice(0, 12))}</div>` : ""}
              <div class="env-flap"></div>
              <div class="env-bottom"></div>
              <div class="wax-seal"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.2-4.6-9.1-8.7C1.5 8.7 3.4 5 6.9 5c2 0 3.7 1.1 5.1 2.8C13.4 6.1 15.1 5 17.1 5c3.5 0 5.4 3.7 4 6.8-1.9 4.1-9.1 8.7-9.1 8.7z"/></svg></div>
              <div style="position:absolute;bottom:14px;left:0;right:0;z-index:4;pointer-events:none;">
                <span class="font-hand" style="font-size:21px;color:rgba(63,18,30,0.78);">${esc(state.data.sender)}</span>
              </div>
            </div>

            <button id="openEnvBtn" type="button" class="pill-btn pill-gold" style="padding:11px 26px;font-size:13px;">Buka Segel Surat</button>
          </div>
        `;
        const openIt = () => {
          const box = document.getElementById("envTrigger");
          if (!box || box.classList.contains("opened")) return;
          box.classList.add("opened");
          toggleSound(true, true);
          chime(659.25);
          setTimeout(() => goPage("puzzle"), 720);
        };
        document.getElementById("envTrigger").addEventListener("click", openIt);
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
          <div class="stationery-card" style="text-align:left;">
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
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:10px;">
              <div style="display:flex;align-items:center;gap:4px;">
                <button id="fontMinusBtn" type="button" class="pill-btn pill-ghost-light" style="padding:4px 8px;font-size:11px;">A-</button>
                <button id="fontPlusBtn" type="button" class="pill-btn pill-ghost-light" style="padding:4px 8px;font-size:11px;">A+</button>
                <button id="skipBtn" type="button" class="pill-btn pill-ghost-light" style="padding:4px 9px;font-size:11px;">tampilkan semua</button>
              </div>
              <span class="font-hand" style="font-size:22px;color:var(--ink);">${esc(state.data.sender)}</span>
            </div>
            <div style="text-align:center;margin-top:10px;">
              <button id="openPsBtn" type="button" class="pill-btn pill-gold" style="font-size:11px;padding:6px 14px;">✦ Buka Catatan P.S.</button>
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
                  <div style="font-weight:700;">${esc(meetLbl.slice(0, 12))}</div>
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

        stage.innerHTML = `
          <div class="stationery-card">
            <h2 class="card-title">Buket Khusus Untukmu ♡</h2>
            <p class="card-sub" style="margin-bottom:10px;">Dirangkai tangkai demi tangkai untukmu. Ketuk bunganya untuk membaca maknanya.</p>

            <div class="bouquet-box">
              ${wraps.back}
              ${state.data.bouquet
                .map((st) => {
                  const fl = FLOWERS.find((f) => f.id === st.flowerId) || FLOWERS[0];
                  return `<button type="button" data-read-f="${fl.id}" class="bouquet-stem readonly ${fl.id === activeInfo.id ? "selected-stem" : ""}"
                    style="z-index:${st.z}; transform:${stemTransformCss(st)};"
                    title="${esc(fl.name)}">
                    <img src="${esc(fl.src)}" alt="${esc(fl.name)}" decoding="async" />
                  </button>`;
                })
                .join("")}
              ${wraps.front}
              ${renderMiniBouquetCardHtml(true)}
            </div>

            <div style="background:rgba(255,255,255,0.84);border:1px solid var(--gold-soft);border-radius:12px;padding:9px 12px;font-size:12px;margin-bottom:10px;">
              <strong style="color:var(--rose-deep);">${esc(activeInfo.name)}:</strong> ${esc(activeInfo.meaning)}
            </div>

            <div class="nav-row">
              <button id="backCntBtn" type="button" class="pill-btn pill-ghost-light">← Hitung Mundur</button>
              <button id="openReplyBtn" type="button" class="pill-btn pill-rose">Balas Kadonya ♡</button>
            </div>
          </div>
        `;

        stage.querySelectorAll("[data-read-f]").forEach((b) => {
          b.addEventListener("click", () => { state.activeFlowerId = b.dataset.readF; chime(587.33); render(); });
        });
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
        ])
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
          }))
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
      if (th === "dusk") return { top: "#6e3632", bot: "#261414", qrDark: "#421d1a", gold: "#e8c389" };
      if (th === "lavender") return { top: "#3a285c", bot: "#171024", qrDark: "#2c1c45", gold: "#e4c994" };
      return { top: "#43101d", bot: "#21070e", qrDark: "#3f121e", gold: "#e7c587" };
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
        prompt("Salin link kado ini:", url);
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

    window.onload = () => {
      initAmbient();
      initAudioEvents();
      render();
      hydrateCompressedGiftHashIfAny();
    };
