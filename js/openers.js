// Bespoke multi-layer SVG mechanical openers for For the One and Only
// Each opener is constructed from separate physical layers so every lid, cork,
// book cover, reel, and letter animates cleanly without image clipping artifacts.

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

  function uidPrefix(isMini, name) {
    return (isMini ? "m" : "f") + "_" + name + "_";
  }

  // 1. KOPER LDR (Separate Top Hinged Lid + Velvet Interior + Rising Airmail Letter + Lower Leather Trunk)
  function renderSuitcase(data, isMini) {
    const p = uidPrefix(isMini, "sc");
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    const meet = escHtml(trimWords(data.meetLabel || "LDR EXPRESS", 18));
    return `
      <div class="op-v2 op-v2-suitcase ${isMini ? "is-mini" : "is-full"}">
        <div class="op-v2-glow"></div>

        <!-- Back interior cavity (visible when lid opens) -->
        <div class="sc-interior" aria-hidden="true">
          <div class="sc-interior-light"></div>
        </div>

        <!-- Rising LDR Airmail Letter / Boarding Pass -->
        <div class="sc-letter">
          <div class="sc-letter-stripe"></div>
          <div class="sc-letter-kicker">✈ ${meet}</div>
          <div class="sc-letter-to">Untuk ${rec}</div>
          <div class="sc-letter-sub">Koper penuh rindu telah tiba</div>
        </div>

        <!-- Lower Suitcase Trunk (Front Body) -->
        <svg class="sc-base-svg" viewBox="0 0 260 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="${p}leather" x1="0" y1="68" x2="260" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#b56c3b"/>
              <stop offset="48%" stop-color="#944f25"/>
              <stop offset="100%" stop-color="#6b3416"/>
            </linearGradient>
            <linearGradient id="${p}strap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#5c2810"/>
              <stop offset="100%" stop-color="#3a1608"/>
            </linearGradient>
            <linearGradient id="${p}brass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f6dca0"/>
              <stop offset="55%" stop-color="#c99645"/>
              <stop offset="100%" stop-color="#8a5e1f"/>
            </linearGradient>
          </defs>
          <!-- Soft ground shadow -->
          <ellipse cx="130" cy="179" rx="102" ry="8" fill="rgba(0,0,0,0.34)"/>
          <!-- Trunk body -->
          <rect x="26" y="74" width="208" height="100" rx="12" fill="url(#${p}leather)" stroke="#4c210b" stroke-width="2.5"/>
          <!-- Inner stitching -->
          <rect x="33" y="81" width="194" height="86" rx="8" stroke="rgba(252,226,184,0.28)" stroke-width="1.2" stroke-dasharray="4 4"/>
          <!-- Vintage travel stickers -->
          <g transform="rotate(-8 62 126)">
            <rect x="44" y="110" width="34" height="24" rx="3" fill="#fbf2e2" stroke="#c89d66" stroke-width="1.2"/>
            <text x="61" y="121" text-anchor="middle" font-size="6.5" font-weight="700" fill="#8f2d42" font-family="Inter,sans-serif">AIR</text>
            <text x="61" y="129" text-anchor="middle" font-size="6" fill="#5e3a28" font-family="Inter,sans-serif">MAIL</text>
          </g>
          <g transform="rotate(7 136 130)">
            <circle cx="136" cy="130" r="15" fill="#f7ead6" stroke="#b87e42" stroke-width="1.4"/>
            <circle cx="136" cy="130" r="11" fill="none" stroke="#9e394e" stroke-width="1" stroke-dasharray="2 2"/>
            <text x="136" y="133" text-anchor="middle" font-size="7" font-weight="700" fill="#7d2538" font-family="Inter,sans-serif">LDR</text>
          </g>
          <g transform="rotate(-5 202 128)">
            <rect x="184" y="114" width="34" height="22" rx="3" fill="#efe2cd" stroke="#9e7448" stroke-width="1.2"/>
            <path d="M192 126 L201 119 L210 126" stroke="#8f2d42" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            <text x="201" y="133" text-anchor="middle" font-size="5.5" font-weight="700" fill="#4f2918" font-family="Inter,sans-serif">2027</text>
          </g>
          <!-- Vertical leather straps -->
          <rect x="74" y="74" width="16" height="100" fill="url(#${p}strap)"/>
          <rect x="170" y="74" width="16" height="100" fill="url(#${p}strap)"/>
          <!-- Brass buckles -->
          <rect x="71" y="102" width="22" height="16" rx="3" fill="url(#${p}brass)" stroke="#5c3a0e" stroke-width="1.2"/>
          <rect x="76" y="106" width="12" height="8" rx="1.5" fill="#4b200c"/>
          <rect x="167" y="102" width="22" height="16" rx="3" fill="url(#${p}brass)" stroke="#5c3a0e" stroke-width="1.2"/>
          <rect x="172" y="106" width="12" height="8" rx="1.5" fill="#4b200c"/>
          <!-- Brass corner protectors -->
          <path d="M26 156 L26 164 Q26 174 36 174 L46 174 L46 165 L35 165 L35 156 Z" fill="url(#${p}brass)"/>
          <path d="M234 156 L234 164 Q234 174 224 174 L214 174 L214 165 L225 165 L225 156 Z" fill="url(#${p}brass)"/>
        </svg>

        <!-- Hinged Upper Suitcase Lid (Swings back cleanly on seam y=74) -->
        <div class="sc-lid-wrap" aria-hidden="true">
          <svg class="sc-lid-svg" viewBox="0 0 260 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="${p}lid" x1="26" y1="34" x2="234" y2="80" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#c97e4a"/>
                <stop offset="55%" stop-color="#a65b2d"/>
                <stop offset="100%" stop-color="#7c3e1b"/>
              </linearGradient>
              <linearGradient id="${p}brass2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fae2ab"/>
                <stop offset="60%" stop-color="#c99645"/>
                <stop offset="100%" stop-color="#8a5e1f"/>
              </linearGradient>
            </defs>
            <!-- Leather top handle -->
            <path d="M98 42 C98 20, 162 20, 162 42" stroke="#5c2810" stroke-width="9" stroke-linecap="round" fill="none"/>
            <path d="M98 42 C98 22, 162 22, 162 42" stroke="#a65b2d" stroke-width="4" stroke-linecap="round" fill="none"/>
            <rect x="92" y="36" width="12" height="10" rx="2.5" fill="url(#${p}brass2)"/>
            <rect x="156" y="36" width="12" height="10" rx="2.5" fill="url(#${p}brass2)"/>
            <!-- Lid shell -->
            <path d="M24 54 Q24 42 36 42 L224 42 Q236 42 236 54 L236 78 L24 78 Z" fill="url(#${p}lid)" stroke="#4c210b" stroke-width="2.5"/>
            <!-- Lid rim highlight -->
            <line x1="28" y1="74" x2="232" y2="74" stroke="rgba(255,232,195,0.4)" stroke-width="1.5"/>
            <!-- Top strap extensions -->
            <rect x="74" y="42" width="16" height="36" fill="#4e200b"/>
            <rect x="170" y="42" width="16" height="36" fill="#4e200b"/>
            <!-- Brass top corner caps -->
            <path d="M24 58 L24 52 Q24 42 34 42 L44 42 L44 50 L33 50 L33 58 Z" fill="url(#${p}brass2)"/>
            <path d="M236 58 L236 52 Q236 42 226 42 L216 42 L216 50 L227 50 L227 58 Z" fill="url(#${p}brass2)"/>
            <!-- Center brass latch -->
            <rect x="119" y="64" width="22" height="15" rx="3" fill="url(#${p}brass2)" stroke="#5c3a0e" stroke-width="1.2"/>
            <circle cx="130" cy="71.5" r="2.5" fill="#4c210b"/>
          </svg>
        </div>

        <!-- Luggage Tag -->
        <div class="sc-tag font-hand">✈ ${rec}</div>
      </div>
    `;
  }

  // 2. BOTOL PESAN (Separate Tapered Cork + Separate Scroll Inside Glass + Translucent Glass Bottle)
  function renderBottle(data, isMini) {
    const p = uidPrefix(isMini, "bt");
    const sender = escHtml(trimWords(data.sender || "Aku", 18));
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    return `
      <div class="op-v2 op-v2-bottle ${isMini ? "is-mini" : "is-full"}">
        <div class="op-v2-glow"></div>

        <!-- Cork stopper (pops cleanly up & off — zero glass attached!) -->
        <svg class="bt-cork-svg" viewBox="0 0 180 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="${p}cork" x1="72" y1="24" x2="108" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#dfb178"/>
              <stop offset="55%" stop-color="#b98349"/>
              <stop offset="100%" stop-color="#87582a"/>
            </linearGradient>
          </defs>
          <path d="M74 28 Q90 22 106 28 L102 58 Q90 61 78 58 Z" fill="url(#${p}cork)" stroke="#68411b" stroke-width="1.6"/>
          <ellipse cx="90" cy="28" rx="16" ry="4.5" fill="#e8c391" stroke="#7d5023" stroke-width="1.2"/>
          <circle cx="83" cy="39" r="1.4" fill="rgba(90,52,20,0.45)"/>
          <circle cx="96" cy="44" r="1.7" fill="rgba(90,52,20,0.4)"/>
          <circle cx="88" cy="49" r="1.2" fill="rgba(90,52,20,0.4)"/>
        </svg>

        <!-- Back glass layer -->
        <svg class="bt-back-svg" viewBox="0 0 180 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <ellipse cx="90" cy="216" rx="46" ry="7" fill="rgba(0,0,0,0.34)"/>
          <path d="M72 52 L72 78 C72 88, 44 96, 44 120 L44 196 C44 208, 56 214, 90 214 C124 214, 136 208, 136 196 L136 120 C136 96, 108 88, 108 78 L108 52 Z"
                fill="rgba(220, 240, 248, 0.16)" stroke="rgba(255,255,255,0.42)" stroke-width="2"/>
        </svg>

        <!-- THE ACTUAL SCROLL INSIDE THE BOTTLE (Rises smoothly out of neck when uncorked!) -->
        <div class="bt-scroll-wrap">
          <svg class="bt-scroll-svg" viewBox="0 0 180 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="${p}parch" x1="68" y1="100" x2="112" y2="195" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff8e8"/>
                <stop offset="50%" stop-color="#f2dec0"/>
                <stop offset="100%" stop-color="#d7b68a"/>
              </linearGradient>
            </defs>
            <g transform="rotate(6 90 154)">
              <rect x="75" y="106" width="30" height="92" rx="7" fill="url(#${p}parch)" stroke="#9e7448" stroke-width="1.5"/>
              <ellipse cx="90" cy="108" rx="15" ry="4.5" fill="#e8cfa8" stroke="#9e7448" stroke-width="1.2"/>
              <ellipse cx="90" cy="108" rx="8" ry="2.2" fill="#8b6238"/>
              <!-- Burgundy ribbon around scroll -->
              <rect x="74" y="146" width="32" height="10" rx="2" fill="#9c2746"/>
              <path d="M90 151 C78 138, 66 146, 76 155 C68 164, 80 166, 90 154" fill="#b8385c"/>
              <path d="M90 151 C102 138, 114 146, 104 155 C112 164, 100 166, 90 154" fill="#b8385c"/>
              <circle cx="90" cy="151" r="4" fill="#7a1b34"/>
            </g>
          </svg>
          <!-- Unfurling tag attached to scroll (fades in once scroll clears neck) -->
          <div class="bt-scroll-note">
            <div class="bt-note-kicker">Untuk ${rec}</div>
            <div class="bt-note-from font-hand">Surat dari ${sender}</div>
          </div>
        </div>

        <!-- Front glass specular reflection + twine neck bow -->
        <svg class="bt-front-svg" viewBox="0 0 180 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Glass lip -->
          <rect x="67" y="48" width="46" height="8" rx="4" fill="rgba(235,248,255,0.34)" stroke="rgba(255,255,255,0.68)" stroke-width="1.6"/>
          <!-- Specular highlights on glass -->
          <path d="M55 122 L55 190" stroke="rgba(255,255,255,0.48)" stroke-width="4" stroke-linecap="round"/>
          <path d="M126 126 L126 184" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M56 202 Q90 212 124 202" stroke="rgba(255,255,255,0.36)" stroke-width="3" stroke-linecap="round"/>
          <!-- Rustic twine around neck -->
          <path d="M70 66 Q90 71 110 66" stroke="#c89a63" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M70 71 Q90 76 110 71" stroke="#a67742" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M108 69 Q120 64 118 74 M108 70 Q119 78 113 84" stroke="#c89a63" stroke-width="2" stroke-linecap="round" fill="none"/>
        </svg>

        <div class="bt-pulse" aria-hidden="true"></div>
      </div>
    `;
  }

  // 3. BUKU HARIAN (True 2-Page Open Book Spread + 3D Hinged Velvet Cover with Marbled Inner Endpaper)
  function renderDiary(data, isMini) {
    const p = uidPrefix(isMini, "dy");
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    const sender = escHtml(trimWords(data.sender || "Aku", 18));
    const body = escHtml(trimWords(data.letterBody || "Sebuah cerita kecil yang aku simpan khusus untukmu.", isMini ? 56 : 86));
    return `
      <div class="op-v2 op-v2-diary ${isMini ? "is-mini" : "is-full"}">
        <div class="op-v2-glow"></div>

        <div class="dy-book-stage">
          <!-- Back leather board + right-hand lined cream page (always anchored cleanly behind cover) -->
          <div class="dy-right-page">
            <div class="dy-page-crease"></div>
            <div class="dy-page-kicker">Untuk ${rec}</div>
            <div class="dy-page-body">${body}</div>
            <div class="dy-page-sig">${sender}</div>
            <div class="dy-ribbon" aria-hidden="true"></div>
          </div>

          <!-- Hinged Front Hardcover (Front = Burgundy Gold Filigree, Backface = Clean Cream Marbled Endpaper!) -->
          <div class="dy-cover-flipper">
            <!-- Front Face (visible when closed) -->
            <div class="dy-cover-front">
              <svg class="dy-cover-svg" viewBox="0 0 150 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="${p}velvet" x1="0" y1="0" x2="150" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#8b1d39"/>
                    <stop offset="55%" stop-color="#611026"/>
                    <stop offset="100%" stop-color="#3c0816"/>
                  </linearGradient>
                  <linearGradient id="${p}gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fae1a6"/>
                    <stop offset="55%" stop-color="#d4a559"/>
                    <stop offset="100%" stop-color="#9b6d29"/>
                  </linearGradient>
                </defs>
                <!-- Leather cover -->
                <rect x="4" y="4" width="142" height="192" rx="10" fill="url(#${p}velvet)" stroke="#2b0610" stroke-width="2.5"/>
                <!-- Spine ridges -->
                <rect x="4" y="4" width="16" height="192" rx="4" fill="rgba(0,0,0,0.24)"/>
                <line x1="20" y1="6" x2="20" y2="194" stroke="rgba(246,216,154,0.35)" stroke-width="1.2"/>
                <!-- Ornate gold frame -->
                <rect x="28" y="16" width="106" height="168" rx="6" fill="none" stroke="url(#${p}gold)" stroke-width="1.8"/>
                <rect x="33" y="21" width="96" height="158" rx="4" fill="none" stroke="rgba(246,216,154,0.45)" stroke-width="1"/>
                <!-- Corner fleur accents -->
                <circle cx="38" cy="26" r="2.2" fill="#e8c37c"/>
                <circle cx="124" cy="26" r="2.2" fill="#e8c37c"/>
                <circle cx="38" cy="174" r="2.2" fill="#e8c37c"/>
                <circle cx="124" cy="174" r="2.2" fill="#e8c37c"/>
                <!-- Center medallion -->
                <ellipse cx="81" cy="98" rx="34" ry="44" fill="rgba(36,4,13,0.32)" stroke="url(#${p}gold)" stroke-width="1.2"/>
                <!-- Brass heart clasp on right edge -->
                <rect x="132" y="88" width="16" height="24" rx="5" fill="url(#${p}gold)" stroke="#684312" stroke-width="1.2"/>
                <path d="M140 104 C136 101 135 98 137.5 96.5 C139 95.8 140 97 140 97 C140 97 141 95.8 142.5 96.5 C145 98 144 101 140 104 Z" fill="#5c1024"/>
              </svg>
              <div class="dy-cover-title">
                <div class="dy-ct-to font-serif">${rec}</div>
                <div class="dy-ct-from font-hand">${sender}</div>
              </div>
            </div>

            <!-- Inner Left Cover Face (visible cleanly when swung open — NO mirrored text!) -->
            <div class="dy-cover-back">
              <div class="dy-endpaper">
                <div class="dy-endpaper-kicker">Jurnal 2027</div>
                <div class="dy-endpaper-heart" aria-hidden="true">♡</div>
                <div class="dy-endpaper-note font-serif">Disimpan khusus<br/>untuk ${rec}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 4. KASET MIXTAPE (Zero floating boxes! Crisp vintage cassette shell + real spinning geared spools + sliding J-card)
  function renderCassette(data, isMini) {
    const p = uidPrefix(isMini, "cs");
    const rec = escHtml(trimWords(data.recipient || "My Love", 16));
    const sender = escHtml(trimWords(data.sender || "Aku", 18));
    return `
      <div class="op-v2 op-v2-cassette ${isMini ? "is-mini" : "is-full"}">
        <div class="op-v2-glow"></div>

        <!-- Floating musical notes on play/open -->
        <div class="cs-notes" aria-hidden="true">
          <span>♪</span><span>♫</span><span>♪</span>
        </div>

        <!-- Sliding J-Card / Lyric Letter Slip (tucked cleanly behind cassette, slides up when opened) -->
        <div class="cs-jcard">
          <div class="cs-jcard-kicker">SIDE A • LOVE MIXTAPE</div>
          <div class="cs-jcard-title font-hand">Untuk ${rec}</div>
          <div class="cs-jcard-sub">dari ${sender}</div>
        </div>

        <!-- Crisp Vintage Cassette Shell (Label strictly inside frame, real geared spools inside window) -->
        <div class="cs-body-wrap">
          <svg class="cs-shell-svg" viewBox="0 0 260 166" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="${p}shell" x1="0" y1="0" x2="260" y2="166" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6b1d32"/>
                <stop offset="50%" stop-color="#4e1223"/>
                <stop offset="100%" stop-color="#310915"/>
              </linearGradient>
              <linearGradient id="${p}paper" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fffaf0"/>
                <stop offset="100%" stop-color="#f2e1c7"/>
              </linearGradient>
              <linearGradient id="${p}gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f7dca0"/>
                <stop offset="100%" stop-color="#b9863c"/>
              </linearGradient>
            </defs>
            <!-- Soft shadow -->
            <ellipse cx="130" cy="159" rx="112" ry="6" fill="rgba(0,0,0,0.34)"/>
            <!-- Outer cassette body -->
            <rect x="12" y="10" width="236" height="144" rx="13" fill="url(#${p}shell)" stroke="url(#${p}gold)" stroke-width="2"/>
            <!-- Corner screws -->
            <circle cx="23" cy="21" r="3" fill="#2a0711" stroke="#c99a54" stroke-width="1"/>
            <circle cx="237" cy="21" r="3" fill="#2a0711" stroke="#c99a54" stroke-width="1"/>
            <circle cx="23" cy="143" r="3" fill="#2a0711" stroke="#c99a54" stroke-width="1"/>
            <circle cx="237" cy="143" r="3" fill="#2a0711" stroke="#c99a54" stroke-width="1"/>
            <!-- Inner Cream Paper Label (STRICTLY inside the shell!) -->
            <rect x="26" y="22" width="208" height="94" rx="7" fill="url(#${p}paper)" stroke="#d5ad6f" stroke-width="1.4"/>
            <!-- Subtle notebook rule lines on label -->
            <line x1="36" y1="42" x2="224" y2="42" stroke="rgba(140,61,82,0.18)" stroke-width="1"/>
            <line x1="36" y1="58" x2="224" y2="58" stroke="rgba(140,61,82,0.22)" stroke-width="1"/>
            <!-- Label text rendered natively inside SVG so it NEVER misaligns or overflows -->
            <text x="130" y="36" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="1.6" fill="#9c2c4a" font-family="Inter,sans-serif">SIDE A • LOVE MIXTAPE</text>
            <text x="130" y="54" text-anchor="middle" font-size="17" font-weight="700" fill="#3a0f1c" font-family="Caveat,cursive">For ${rec}</text>
            <!-- Smoked-glass center tape window -->
            <rect x="52" y="66" width="156" height="40" rx="20" fill="#230710" stroke="#7d4a3a" stroke-width="1.8"/>
            <!-- Visible dark magnetic tape strip between reels -->
            <rect x="98" y="74" width="64" height="24" rx="3" fill="#3c1b18"/>
            <line x1="104" y1="82" x2="156" y2="82" stroke="rgba(230,192,130,0.28)" stroke-width="1.2"/>
            <line x1="104" y1="90" x2="156" y2="90" stroke="rgba(230,192,130,0.22)" stroke-width="1.2"/>
            <!-- Left spinning geared reel -->
            <g class="cs-spool cs-spool-l">
              <circle cx="80" cy="86" r="14" fill="#3b1620" stroke="#e4bd7a" stroke-width="2"/>
              <circle cx="80" cy="86" r="5" fill="#1b050b"/>
              <line x1="80" y1="73" x2="80" y2="99" stroke="#e4bd7a" stroke-width="2"/>
              <line x1="67" y1="86" x2="93" y2="86" stroke="#e4bd7a" stroke-width="2"/>
              <line x1="71" y1="77" x2="89" y2="95" stroke="#e4bd7a" stroke-width="1.5"/>
              <line x1="89" y1="77" x2="71" y2="95" stroke="#e4bd7a" stroke-width="1.5"/>
            </g>
            <!-- Right spinning geared reel -->
            <g class="cs-spool cs-spool-r">
              <circle cx="180" cy="86" r="14" fill="#3b1620" stroke="#e4bd7a" stroke-width="2"/>
              <circle cx="180" cy="86" r="5" fill="#1b050b"/>
              <line x1="180" y1="73" x2="180" y2="99" stroke="#e4bd7a" stroke-width="2"/>
              <line x1="167" y1="86" x2="193" y2="86" stroke="#e4bd7a" stroke-width="2"/>
              <line x1="171" y1="77" x2="189" y2="95" stroke="#e4bd7a" stroke-width="1.5"/>
              <line x1="189" y1="77" x2="171" y2="95" stroke="#e4bd7a" stroke-width="1.5"/>
            </g>
            <!-- Bottom cassette trapezoid deck ridge -->
            <path d="M56 154 L66 126 L194 126 L204 154 Z" fill="#3b0c1a" stroke="rgba(228,189,122,0.42)" stroke-width="1.4"/>
            <circle cx="88" cy="142" r="4.5" fill="#1a040a" stroke="#b9863c" stroke-width="1"/>
            <circle cx="172" cy="142" r="4.5" fill="#1a040a" stroke="#b9863c" stroke-width="1"/>
            <rect x="118" y="138" width="24" height="7" rx="3" fill="#1a040a"/>
          </svg>
        </div>
      </div>
    `;
  }

  window.renderMechanicalOpener = function (op, data, isMini) {
    if (op === "suitcase") return renderSuitcase(data, isMini);
    if (op === "bottle") return renderBottle(data, isMini);
    if (op === "diary") return renderDiary(data, isMini);
    if (op === "cassette") return renderCassette(data, isMini);
    return "";
  };
})();
