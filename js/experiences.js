// Interactive Experiences Module:
// 1. Connect the Stars (Konstelasi Hati — Our Little Universe)
// 2. Midnight Cinema (Sobek Tiket + Tirai Beludru + Pilih Camilan)
// 3. Swipe Kartu Resolusi 2027 (Tinder-style Swipe Deck inside Kapsul Harapan)

(function () {
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // =========================================================================
  // 1. CONNECT THE STARS — KONSTELASI HATI (7 Bintang Membentuk Hati)
  // =========================================================================
  const HEART_STARS = [
    { id: 1, x: 50, y: 34 },
    { id: 2, x: 32, y: 21 },
    { id: 3, x: 17, y: 39 },
    { id: 4, x: 50, y: 78 },
    { id: 5, x: 83, y: 39 },
    { id: 6, x: 68, y: 21 },
    { id: 7, x: 50, y: 34 } // closes the heart smoothly
  ];
  const STAR_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];

  window.renderStarsChallenge = function (stage, state, helpers) {
    const { chime, spawnSparkleBurst, toggleSound, goPage } = helpers;
    let connected = state.starsConnected || 0;
    const meet = escHtml(state.data.meetLabel || "2027");
    const rec = escHtml(state.data.recipient || "My Love");

    function buildLinesSvg(count) {
      let lines = "";
      for (let i = 0; i < count - 1; i++) {
        const a = HEART_STARS[i];
        const b = HEART_STARS[i + 1];
        lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="star-line-glow" />`;
      }
      if (count >= 6) {
        // Close heart from star 6 back to star 1
        const a = HEART_STARS[5];
        const b = HEART_STARS[0];
        lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="star-line-glow" />`;
      }
      return lines;
    }

    function draw() {
      const done = connected >= 6;
      const ambientDots = [
        [10, 14], [24, 10], [42, 12], [78, 12], [90, 22], [12, 66],
        [26, 78], [76, 74], [89, 64], [18, 86], [82, 86], [60, 88]
      ]
        .map(([ax, ay], idx) => `<span class="sky-dust" style="left:${ax}%;top:${ay}%;animation-delay:${(idx * 0.35).toFixed(2)}s;"></span>`)
        .join("");

      stage.innerHTML = `
        <div class="stationery-card">
          <h2 class="card-title">Our Little Universe</h2>
          <p class="card-sub">Ketuk bintang 1 sampai 6 berurutan untuk menyambungkan konstelasi hati kita.</p>

          <div id="starsSky" class="stars-sky ${done ? "completed" : ""}">
            ${ambientDots}
            <svg class="stars-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              ${buildLinesSvg(connected)}
            </svg>
            ${HEART_STARS.slice(0, 6)
              .map((s, idx) => {
                const isLit = idx < connected;
                const isNext = idx === connected && !done;
                return `<button type="button" data-star="${idx}" class="star-node ${isLit ? "lit" : ""} ${isNext ? "next" : ""}"
                  style="left:${s.x}%;top:${s.y}%;" aria-label="Bintang ${s.id}">
                  <span class="star-core">✦</span>
                  <span class="star-num">${s.id}</span>
                </button>`;
              })
              .join("")}
            <div class="stars-center-reveal ${done ? "show" : ""}">
              <div class="scr-kicker">KONSTELASI TERBENTUK</div>
              <div class="scr-date font-serif">${meet}</div>
              <div class="scr-to font-hand">Untuk ${rec}</div>
            </div>
          </div>

          <div class="nav-row" style="margin-top:12px;">
            <button id="starsResetBtn" type="button" class="pill-btn pill-ghost-light">Ulangi</button>
            <span style="font-size:12px;color:var(--sub);font-weight:600;">${done ? "Konstelasi Lengkap ♡" : `${connected}/6 bintang terhubung`}</span>
            <button id="starsAutoBtn" type="button" class="pill-btn pill-ghost-light">Hubungkan Cepat</button>
          </div>

          ${
            done
              ? `<div class="nav-row center" style="margin-top:12px;animation:pageIn 0.4s ease;">
                   <button id="toLetterBtn" type="button" class="pill-btn pill-rose" style="padding:10px 24px;">Baca Suratnya →</button>
                 </div>`
              : ""
          }
        </div>
      `;

      const sky = document.getElementById("starsSky");
      stage.querySelectorAll("[data-star]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.star);
          if (idx === connected) {
            connected++;
            state.starsConnected = connected;
            chime(STAR_NOTES[Math.min(idx, STAR_NOTES.length - 1)]);
            if (sky) spawnSparkleBurst(sky, HEART_STARS[idx].x, HEART_STARS[idx].y);
            draw();
          } else if (idx > connected) {
            btn.classList.add("shake");
            setTimeout(() => btn.classList.remove("shake"), 320);
          }
        });
      });

      const resetBtn = document.getElementById("starsResetBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          connected = 0;
          state.starsConnected = 0;
          draw();
        });
      }
      const autoBtn = document.getElementById("starsAutoBtn");
      if (autoBtn) {
        autoBtn.addEventListener("click", () => {
          connected = 6;
          state.starsConnected = 6;
          chime(880);
          draw();
        });
      }
      const nextBtn = document.getElementById("toLetterBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          toggleSound(true, true);
          goPage("letter");
        });
      }
    }

    draw();
  };

  // =========================================================================
  // 2. MIDNIGHT CINEMA — SOBEK TIKET + TIRAI BELUDRU + PILIH CAMILAN
  // =========================================================================
  const CINEMA_SNACKS = [
    { id: "popcorn", label: "Popcorn Karamel", icon: "🍿" },
    { id: "choco", label: "Cokelat Hangat", icon: "☕" },
    { id: "icecream", label: "Es Krim Vanila", icon: "🍨" },
    { id: "boba", label: "Teh Susu", icon: "🧋" }
  ];

  window.renderCinemaChallenge = function (stage, state, helpers) {
    const { chime, spawnSparkleBurst, toggleSound, goPage } = helpers;
    let ticketTorn = !!state.cinemaTorn;
    let pickedSnacks = Array.isArray(state.cinemaSnacks) ? [...state.cinemaSnacks] : ["popcorn"];
    const rec = escHtml(state.data.recipient || "My Love");
    const meet = escHtml(state.data.meetLabel || "Malam Ini");
    const photoSrc = (state.data.photos && state.data.photos[0] && state.data.photos[0].src) || "assets/photos/memory-01.jpg";

    function draw() {
      const snackSummary = pickedSnacks.length
        ? pickedSnacks.map((id) => (CINEMA_SNACKS.find((s) => s.id === id) || {}).label).filter(Boolean).join(" + ")
        : "Pilih camilan favoritmu";

      stage.innerHTML = `
        <div class="stationery-card">
          <h2 class="card-title">Midnight Cinema</h2>
          <p class="card-sub">${
            ticketTorn
              ? "Tirai terbuka! Pilih camilan nobar sebelum kita mulai membaca suratnya."
              : "Sobek tiket masuk bioskop privat ini untuk membuka tirai layar kenangan kita."
          }</p>

          <!-- Vintage Velvet Curtain Screen -->
          <div id="cinemaStage" class="cinema-stage ${ticketTorn ? "open" : ""}">
            <div class="cinema-screen">
              <img src="${escHtml(photoSrc)}" alt="Layar Kenangan" class="cinema-screen-img" />
              <div class="cinema-screen-overlay">
                <div class="cso-kicker">NOW SHOWING • STUDIO 01</div>
                <div class="cso-title font-serif">Cerita Untuk ${rec}</div>
              </div>
            </div>
            <div class="cinema-curtain left" aria-hidden="true"></div>
            <div class="cinema-curtain right" aria-hidden="true"></div>
            <div class="cinema-valance" aria-hidden="true"></div>
          </div>

          ${
            !ticketTorn
              ? `<!-- Interactive Perforated Ticket -->
                 <div id="cinemaTicket" class="cinema-ticket" role="button" tabindex="0" aria-label="Sobek tiket bioskop">
                   <div class="ct-main">
                     <div class="ct-kicker">ADMIT TWO • STUDIO 01</div>
                     <div class="ct-title font-serif">Midnight Cinema</div>
                     <div class="ct-meta">Untuk ${rec} • ${meet}</div>
                   </div>
                   <div class="ct-perf" aria-hidden="true"></div>
                   <div class="ct-stub">
                     <div class="ct-seat">SEAT</div>
                     <div class="ct-seat-val">SEBELAHMU</div>
                     <div class="ct-tear-hint">Ketuk untuk sobek</div>
                   </div>
                 </div>
                 <div class="nav-row center" style="margin-top:12px;">
                   <button id="tearTicketBtn" type="button" class="pill-btn pill-gold" style="padding:10px 22px;">Sobek Tiket &amp; Buka Tirai</button>
                 </div>`
              : `<!-- Snack Picker -->
                 <div class="cinema-snacks-box">
                   <div class="csb-head">
                     <span>Pilih Camilan Nobar</span>
                     <small>${escHtml(snackSummary)}</small>
                   </div>
                   <div class="cinema-snack-grid">
                     ${CINEMA_SNACKS.map((sn) => {
                       const act = pickedSnacks.includes(sn.id);
                       return `<button type="button" data-snack="${sn.id}" class="snack-pill ${act ? "active" : ""}">
                         <span aria-hidden="true">${sn.icon}</span>
                         <span>${sn.label}</span>
                       </button>`;
                     }).join("")}
                   </div>
                 </div>
                 <div class="nav-row center" style="margin-top:14px;animation:pageIn 0.4s ease;">
                   <button id="toLetterBtn" type="button" class="pill-btn pill-rose" style="padding:10px 24px;">Mulai Film &amp; Baca Surat →</button>
                 </div>`
          }
        </div>
      `;

      const tearNow = () => {
        const t = document.getElementById("cinemaTicket");
        if (t && !t.classList.contains("tearing")) {
          t.classList.add("tearing");
          chime(659.25);
          const cs = document.getElementById("cinemaStage");
          if (cs) spawnSparkleBurst(cs, 50, 50);
          setTimeout(() => {
            ticketTorn = true;
            state.cinemaTorn = true;
            chime(783.99);
            draw();
          }, 520);
        }
      };

      const ticketEl = document.getElementById("cinemaTicket");
      if (ticketEl) {
        ticketEl.addEventListener("click", tearNow);
        ticketEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            tearNow();
          }
        });
      }
      const tearBtn = document.getElementById("tearTicketBtn");
      if (tearBtn) tearBtn.addEventListener("click", tearNow);

      stage.querySelectorAll("[data-snack]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.dataset.snack;
          if (pickedSnacks.includes(id)) {
            pickedSnacks = pickedSnacks.filter((x) => x !== id);
          } else {
            pickedSnacks.push(id);
          }
          state.cinemaSnacks = [...pickedSnacks];
          chime(587.33);
          draw();
        });
      });

      const nextBtn = document.getElementById("toLetterBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          toggleSound(true, true);
          goPage("letter");
        });
      }
    }

    draw();
  };

  // =========================================================================
  // 3. SWIPE KARTU RESOLUSI 2027 (Tinder-style Swipe Deck inside Kapsul Modal)
  // =========================================================================
  const DEFAULT_RESOLUTIONS = [
    { tag: "Momen Berdua", text: "Ketemu lebih sering & pelukan lama tanpa buru-buru pulang" },
    { tag: "Movie Date", text: "Nonton film bareng di bioskop sambil pegangan tangan" },
    { tag: "Petualangan", text: "Liburan singkat ke kota atau pantai baru berdua di 2027" },
    { tag: "Quality Time", text: "Masak makan malam bareng dari nol dan makan di meja yang sama" },
    { tag: "Kenangan", text: "Foto di photobooth bareng dan cetak semua foto strip-nya" },
    { tag: "Obrolan", text: "Deep talk tengah malam tanpa lihat jam dan tanpa khawatir sinyal" },
    { tag: "Tumbuh Bareng", text: "Saling jaga kesehatan dan rayakan setiap pencapaian kecil bersama" }
  ];

  const RES_STORAGE_KEY = "the_letter_resolutions_2027";

  function loadPickedResolutions() {
    try {
      const raw = localStorage.getItem(RES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function savePickedResolutions(arr) {
    try {
      localStorage.setItem(RES_STORAGE_KEY, JSON.stringify(arr));
    } catch {}
  }

  window.renderResolutionSwipeDeck = function (container, state, helpers) {
    const { chime, showToast } = helpers;
    let index = 0;
    let liked = loadPickedResolutions();

    function renderDeck() {
      const remaining = DEFAULT_RESOLUTIONS.slice(index);
      if (remaining.length === 0) {
        container.innerHTML = `
          <div class="res-done-box">
            <div class="res-done-title font-serif">Resolusi 2027 Terpilih (${liked.length})</div>
            ${
              liked.length
                ? `<ul class="res-picked-list">${liked.map((t) => `<li>♡ ${escHtml(t)}</li>`).join("")}</ul>`
                : `<p style="font-size:12px;color:var(--sub);margin:6px 0 10px;">Belum ada kartu yang dipilih. Ulangi untuk memilih resolusi 2027 favoritmu.</p>`
            }
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
              <button id="resRestartBtn" type="button" class="pill-btn pill-ghost-light" style="min-height:38px;font-size:12px;">Ulangi Kartu</button>
              <button id="resCopyWaBtn" type="button" class="pill-btn pill-rose" style="min-height:38px;font-size:12px;">Salin ke WA</button>
            </div>
          </div>
        `;
        const restartBtn = container.querySelector("#resRestartBtn");
        if (restartBtn) {
          restartBtn.addEventListener("click", () => {
            index = 0;
            liked = [];
            savePickedResolutions([]);
            renderDeck();
          });
        }
        const copyBtn = container.querySelector("#resCopyWaBtn");
        if (copyBtn) {
          copyBtn.addEventListener("click", () => {
            const txt = liked.length
              ? `Resolusi 2027 kita:\n${liked.map((r, i) => `${i + 1}. ${r}`).join("\n")}\n\n— untuk ${state.data.sender || "kamu"} ♡`
              : "Ayo kita buat resolusi 2027 bareng ♡";
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(txt).then(() => showToast("Resolusi 2027 disalin! Siap kirim ke WA ♡"));
            } else {
              showToast("Resolusi 2027 siap dibagikan!");
            }
          });
        }
        return;
      }

      const top = remaining[0];
      const next = remaining[1];
      container.innerHTML = `
        <div class="res-deck-meta">
          <span>Kartu ${index + 1} / ${DEFAULT_RESOLUTIONS.length}</span>
          <strong>${liked.length} dipilih</strong>
        </div>
        <div class="res-deck-stage">
          ${
            next
              ? `<div class="res-card is-behind" aria-hidden="true">
                   <div class="res-card-tag">${escHtml(next.tag)}</div>
                   <div class="res-card-text font-serif">${escHtml(next.text)}</div>
                 </div>`
              : ""
          }
          <div id="activeResCard" class="res-card is-top" role="group" aria-label="Kartu resolusi">
            <div class="res-stamp like">PILIH ♡</div>
            <div class="res-stamp nope">NANTI</div>
            <div class="res-card-tag">${escHtml(top.tag)}</div>
            <div class="res-card-text font-serif">${escHtml(top.text)}</div>
            <div class="res-card-hint">Geser kanan untuk pilih, kiri untuk lewati</div>
          </div>
        </div>
        <div class="res-actions">
          <button id="resSkipBtn" type="button" class="pill-btn pill-ghost-light">✕ Lewati</button>
          <button id="resLikeBtn" type="button" class="pill-btn pill-rose">♡ Pilih Resolusi</button>
        </div>
      `;

      const card = container.querySelector("#activeResCard");
      const commitChoice = (isLike) => {
        if (!card || card.dataset.swiping) return;
        card.dataset.swiping = "1";
        card.classList.add(isLike ? "fly-right" : "fly-left");
        if (isLike) {
          if (!liked.includes(top.text)) liked.push(top.text);
          savePickedResolutions(liked);
          chime(659.25);
        } else {
          chime(440);
        }
        setTimeout(() => {
          index++;
          renderDeck();
        }, 260);
      };

      const skipBtn = container.querySelector("#resSkipBtn");
      const likeBtn = container.querySelector("#resLikeBtn");
      if (skipBtn) skipBtn.addEventListener("click", () => commitChoice(false));
      if (likeBtn) likeBtn.addEventListener("click", () => commitChoice(true));

      // Real touch/pointer swipe drag
      if (card) {
        let startX = 0;
        let dx = 0;
        let dragging = false;
        card.addEventListener("pointerdown", (e) => {
          dragging = true;
          startX = e.clientX;
          dx = 0;
          card.style.transition = "none";
          card.setPointerCapture(e.pointerId);
        });
        card.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          dx = e.clientX - startX;
          card.style.transform = `translateX(${dx}px) rotate(${(dx * 0.06).toFixed(1)}deg)`;
          card.classList.toggle("show-like", dx > 36);
          card.classList.toggle("show-nope", dx < -36);
        });
        const endDrag = () => {
          if (!dragging) return;
          dragging = false;
          card.style.transition = "";
          if (dx > 64) {
            commitChoice(true);
          } else if (dx < -64) {
            commitChoice(false);
          } else {
            card.style.transform = "";
            card.classList.remove("show-like", "show-nope");
          }
        };
        card.addEventListener("pointerup", endDrag);
        card.addEventListener("pointercancel", endDrag);
      }
    }

    renderDeck();
  };
})();
