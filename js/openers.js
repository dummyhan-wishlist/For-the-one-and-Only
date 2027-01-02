// Layered watercolor mechanical openers for For the One and Only
// Uses Gemini-generated transparent watercolor layers matching box-base / box-lid style.

(function () {
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function trimWords(str, max) {
    const clean = String(str || "").trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max);
    const sp = cut.lastIndexOf(" ");
    const out = sp > Math.floor(max * 0.55) ? cut.slice(0, sp) : cut;
    return out.replace(/[\s,.;:!?-]+$/, "") + "…";
  }

  // 1. KOPER LDR (Watercolor suitcase-base + suitcase-lid + rising airmail card)
  function renderSuitcase(data, isMini) {
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    const meet = escHtml(trimWords(data.meetLabel || "LDR EXPRESS", 18));
    return `
      <div class="op-wc op-wc-suitcase ${isMini ? "is-mini" : "is-full"}">
        <div class="op-wc-glow"></div>
        <img class="wc-sc-base" src="${OPENER_ASSETS.suitcaseBase}" alt="Koper LDR" draggable="false" />
        <div class="wc-sc-letter">
          <div class="wc-sc-stripe"></div>
          <div class="wc-sc-kicker">✈ ${meet}</div>
          <div class="wc-sc-to font-hand">Untuk ${rec}</div>
        </div>
        <img class="wc-sc-lid" src="${OPENER_ASSETS.suitcaseLid}" alt="" aria-hidden="true" draggable="false" />
        <div class="wc-sc-tag font-hand">✈ ${rec}</div>
      </div>
    `;
  }

  // 2. BOTOL PESAN (Translucent watercolor bottle-body + bottle-scroll inside + pop-off bottle-cork)
  function renderBottle(data, isMini) {
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    const sender = escHtml(trimWords(data.sender || "Aku", 18));
    return `
      <div class="op-wc op-wc-bottle ${isMini ? "is-mini" : "is-full"}">
        <div class="op-wc-glow"></div>
        <div class="wc-bt-scroll-wrap">
          <img class="wc-bt-scroll" src="${OPENER_ASSETS.bottleScroll}" alt="" aria-hidden="true" draggable="false" />
          <div class="wc-bt-note">
            <div class="wc-bt-kicker">Untuk ${rec}</div>
            <div class="wc-bt-from font-hand">Surat dari ${sender}</div>
          </div>
        </div>
        <img class="wc-bt-body" src="${OPENER_ASSETS.bottleBody}" alt="Botol Pesan" draggable="false" />
        <img class="wc-bt-cork" src="${OPENER_ASSETS.bottleCork}" alt="" aria-hidden="true" draggable="false" />
        <div class="wc-bt-pulse" aria-hidden="true"></div>
      </div>
    `;
  }

  // 3. BUKU HARIAN (Watercolor diary-cover swings open to reveal watercolor diary-open 2-page spread)
  function renderDiary(data, isMini) {
    const rec = escHtml(trimWords(data.recipient || "My Love", 15));
    const sender = escHtml(trimWords(data.sender || "Aku", 16));
    const body = escHtml(trimWords(data.letterBody || "Sebuah cerita kecil yang aku simpan khusus untukmu.", isMini ? 54 : 84));
    return `
      <div class="op-wc op-wc-diary ${isMini ? "is-mini" : "is-full"}">
        <div class="op-wc-glow"></div>

        <!-- Open Watercolor 2-Page Diary Spread -->
        <div class="wc-dy-open-wrap">
          <img class="wc-dy-open-img" src="${OPENER_ASSETS.diaryOpen}" alt="Buku Harian Terbuka" draggable="false" />
          <div class="wc-dy-left-txt">
            <div class="wc-dy-kicker">JURNAL 2027</div>
            <div class="wc-dy-heart" aria-hidden="true">♡</div>
            <div class="wc-dy-ded font-serif">Disimpan khusus<br/>untuk ${rec}</div>
          </div>
          <div class="wc-dy-right-txt">
            <div class="wc-dy-rtitle font-serif">Untuk ${rec}</div>
            <div class="wc-dy-rbody font-hand">${body}</div>
            <div class="wc-dy-rsig font-hand">${sender}</div>
          </div>
        </div>

        <!-- Closed Watercolor Burgundy & Gold Hardcover -->
        <div class="wc-dy-cover-wrap">
          <img class="wc-dy-cover-img" src="${OPENER_ASSETS.diaryCover}" alt="Buku Harian" draggable="false" />
          <div class="wc-dy-medallion-txt">
            <div class="wc-dy-mto font-serif">${rec}</div>
            <div class="wc-dy-mfrom font-hand">${sender}</div>
          </div>
        </div>
      </div>
    `;
  }

  // 4. KASET MIXTAPE (Watercolor cassette-body + crisp label on blank cream strip + spinning spools + J-card)
  function renderCassette(data, isMini) {
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    const sender = escHtml(trimWords(data.sender || "Aku", 18));
    return `
      <div class="op-wc op-wc-cassette ${isMini ? "is-mini" : "is-full"}">
        <div class="op-wc-glow"></div>

        <div class="wc-cs-notes" aria-hidden="true">
          <span>♪</span><span>♫</span><span>♪</span>
        </div>

        <div class="wc-cs-jcard">
          <div class="wc-cs-jkicker">SIDE A • LOVE MIXTAPE</div>
          <div class="wc-cs-jtitle font-hand">Untuk ${rec}</div>
          <div class="wc-cs-jsub">dari ${sender}</div>
        </div>

        <div class="wc-cs-shell-wrap">
          <img class="wc-cs-img" src="${OPENER_ASSETS.cassetteBody}" alt="Kaset Mixtape" draggable="false" />
          <div class="wc-cs-label">
            <div class="wc-cs-side">SIDE A • LOVE MIXTAPE</div>
            <div class="wc-cs-for font-hand">For ${rec}</div>
          </div>
          <svg class="wc-cs-reel l" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#e4bd7a" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="18" y1="6" x2="18" y2="30" stroke="#e4bd7a" stroke-width="1.6"/>
            <line x1="6" y1="18" x2="30" y2="18" stroke="#e4bd7a" stroke-width="1.6"/>
          </svg>
          <svg class="wc-cs-reel r" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#e4bd7a" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="18" y1="6" x2="18" y2="30" stroke="#e4bd7a" stroke-width="1.6"/>
            <line x1="6" y1="18" x2="30" y2="18" stroke="#e4bd7a" stroke-width="1.6"/>
          </svg>
        </div>
      </div>
    `;
  }

  // 5. LIONTIN HATI (Watercolor locket-closed opens into locket-open with photo & special date)
  function renderLocket(data, isMini) {
    const rec = escHtml(trimWords(data.recipient || "My Love", 15));
    const meet = escHtml(trimWords(data.meetLabel || "2027", 18));
    const photoSrc = (data.photos && data.photos[0] && data.photos[0].src) || "assets/photos/memory-01.jpg";
    return `
      <div class="op-wc op-wc-locket ${isMini ? "is-mini" : "is-full"}">
        <div class="op-wc-glow"></div>

        <!-- Open Gold Locket with Photo (Left) & Special Date (Right) -->
        <div class="wc-lk-open-wrap">
          <img class="wc-lk-open-img" src="${OPENER_ASSETS.locketOpen}" alt="Liontin Terbuka" draggable="false" />
          <div class="wc-lk-left-photo">
            <img src="${escHtml(photoSrc)}" alt="Kenangan" draggable="false" />
          </div>
          <div class="wc-lk-right-note">
            <div class="wc-lk-kicker">OUR UNIVERSE</div>
            <div class="wc-lk-to font-hand">${rec}</div>
            <div class="wc-lk-date">${meet}</div>
          </div>
        </div>

        <!-- Closed Gold Heart Locket -->
        <div class="wc-lk-closed-wrap">
          <img class="wc-lk-closed-img" src="${OPENER_ASSETS.locketClosed}" alt="Liontin Hati" draggable="false" />
        </div>
      </div>
    `;
  }

  window.renderMechanicalOpener = function (op, data, isMini) {
    if (op === "suitcase") return renderSuitcase(data, isMini);
    if (op === "bottle") return renderBottle(data, isMini);
    if (op === "diary") return renderDiary(data, isMini);
    if (op === "cassette") return renderCassette(data, isMini);
    if (op === "locket") return renderLocket(data, isMini);
    return "";
  };
})();
