// ==UserScript==
// @name         Vimm's Lair Reborn — Dark Crimson Theme
// @namespace    https://github.com/VT0X1/Vimm-Reborn
// @version      1.0.1
// @description  A modern dark remake of Vimm's Lair with a centered game info board, aligned box/manual artwork, ordered lower media gallery, compact layouts, crimson styling, integrated card footers, ambient backdrop, and copyable hashes.
// @author       VTX
// @license      MIT
// @match        *://vimm.net/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  // ----- User configuration -----
  const ENABLE_THEME = true;
  const REPLACE_BANNER_IMAGES = true;
  const AUTO_EXPAND_HASHES = true; // Set false to hide MD5/SHA-1 expanded by default
  const HIDE_ALPHA_MENU = "game"; // "game" (game pages), "vault" (all /vault/*), "all", or "none"
  const STYLE_ELEMENT_ID = "vimms-reborn-css";

  const SYSTEM_LABELS = {
    atari2600: "Atari 2600",
    atari5200: "Atari 5200",
    nes: "NES",
    sms: "Master System",
    atari7800: "Atari 7800",
    tg16: "TG-16",
    genesis: "Genesis",
    tgcd: "TG-CD",
    snes: "SNES",
    cdi: "CD-i",
    segacd: "Sega CD",
    "3do": "3DO",
    jaguar: "Jaguar",
    "32x": "Sega 32X",
    saturn: "Saturn",
    ps1: "PS1",
    jaguarcd: "Jaguar CD",
    n64: "N64",
    dreamcast: "Dreamcast",
    ps2: "PS2",
    gamecube: "GameCube",
    xbox: "Xbox",
    xbox360: "Xbox 360",
    "x360-d": "Xbox 360 (Digital)",
    ps3: "PS3",
    wii: "Wii",
    wiiware: "WiiWare",
    wiiu: "Wii U",
    gb: "Game Boy",
    lynx: "Lynx",
    gg: "Game Gear",
    vb: "Virtual Boy",
    gbc: "GBC",
    gba: "GBA",
    ds: "DS",
    psp: "PSP",
    dsi: "DSi",
    "3ds": "3DS",
    n3ds: "New 3DS",
    mastersystem: "Master System",
    turbografx16: "TG-16",
    turbografxcd: "TG-CD",
    supernintendo: "SNES",
    playstation: "PS1",
    playstation1: "PS1",
    playstation2: "PS2",
    playstation3: "PS3",
    nintendo64: "N64",
    gameboy: "Game Boy",
    gamegear: "Game Gear",
    virtualboy: "Virtual Boy",
    gameboycolor: "GBC",
    gameboyadvance: "GBA",
    nintendods: "DS",
    psportable: "PSP",
    nintendodsi: "DSi",
    nintendo3ds: "3DS",
    newnintendo3ds: "New 3DS",
  };

  const THEME_CSS = `
:root {
    /* User crimson-to-gold base palette */
    --p-midnight:  #03071e;
    --p-burgundy:  #370617;
    --p-wine:      #6a040f;
    --p-crimson:   #9d0208;
    --p-red:       #d00000;
    --p-vermilion: #dc2f02;
    --p-ember:     #e85d04;
    --p-amber:     #f48c06;
    --p-marigold:  #faa307;
    --p-gold:      #ffba08;

    /* Complementary neutrals & accents for balanced hierarchy */
    --bg-base:     #060711;
    --bg-surface:  rgba(13, 11, 20, 0.86);
    --bg-elevated: #15101d;
    --bg-hover:    #231320;
    --border-col:  #381a27;
    --border-soft: #271521;
    --border-hot:  var(--p-crimson);

    --text-main:   #f2ede8;
    --text-label:  #9da3b4;
    --text-muted:  #b4bac8;
    --text-dim:    #828a9e;
    --link-inline: #8cc8ff;
    --link-inline-hover: #bfe2ff;
    --link-list:   #efe9e4;
    --link-list-hover: var(--p-gold);
    --caption-col: #e9c46a;
    --success:     #34d399;

    /* Layout tokens */
    --top-bar-h:   98px;
    --content-max: 1220px;
    --radius:      12px;
    --font-size:   14px;
    --font-sans:   "Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono:   "JetBrains Mono", "Cascadia Code", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

    --title-color: var(--caption-col) !important;
    --crimson-soft: color-mix(in srgb, var(--p-crimson) 26%, transparent);
    --amber-soft: color-mix(in srgb, var(--p-amber) 14%, transparent);
    color-scheme: dark;
}

/* ---------- Ambient gradient backdrop on html (visible behind fixed #main) ---------- */
html {
    min-height: 100% !important;
    background-color: var(--bg-base) !important;
    background-image:
        radial-gradient(ellipse 42% 52% at 22% 18%, rgba(157, 2, 8, 0.28), transparent 65%),
        radial-gradient(ellipse 38% 46% at 88% 20%, rgba(106, 4, 15, 0.34), transparent 68%),
        radial-gradient(ellipse 32% 30% at 78% 10%, rgba(220, 47, 2, 0.11), transparent 65%),
        radial-gradient(ellipse 44% 48% at 84% 88%, rgba(29, 78, 166, 0.26), transparent 70%),
        radial-gradient(ellipse 38% 42% at 18% 86%, rgba(106, 4, 15, 0.24), transparent 70%),
        radial-gradient(rgba(255, 220, 190, 0.06) 1px, transparent 1px),
        linear-gradient(155deg, #0b0714 0%, #050919 52%, #0a0613 100%) !important;
    background-size: auto, auto, auto, auto, auto, 28px 28px, auto !important;
    background-attachment: fixed !important;
    scroll-behavior: smooth;
}

body {
    min-height: 100vh !important;
    background: transparent !important;
    background-image: none !important;
    color: var(--text-main) !important;
    font-family: var(--font-sans) !important;
    font-size: var(--font-size) !important;
    line-height: 1.5 !important;
    margin: 0 !important;
    -webkit-font-smoothing: antialiased;
}

* {
    scrollbar-width: thin;
    scrollbar-color: var(--border-col) transparent;
}

*::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}

*::-webkit-scrollbar-track {
    background: transparent;
}

*::-webkit-scrollbar-thumb {
    background: var(--border-col);
    border-radius: 999px;
}

*::-webkit-scrollbar-thumb:hover {
    background: var(--p-crimson);
}

/* ---------- Balanced link & heading colors ---------- */
a {
    color: var(--link-inline) !important;
    text-decoration: none !important;
    transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

a:hover {
    color: var(--link-inline-hover) !important;
    text-decoration: underline !important;
    text-underline-offset: 3px;
}

/* Kill Vimm's legacy red hover glow */
a,
a:hover,
a:focus,
#mainMenu a,
#mainMenu a:hover,
#subMenu a,
#subMenu a:hover,
#vaultMenu a:hover,
nav#navbar a:hover {
    text-shadow: none !important;
    -webkit-text-stroke: 0 !important;
    filter: none !important;
}

main table a:not([href*="rating"]):not([href*="upload"]):not(.external),
#topTen a {
    color: var(--link-list) !important;
    font-weight: 500;
}

main table a:not([href*="rating"]):not([href*="upload"]):not(.external):hover,
#topTen a:hover {
    color: var(--link-list-hover) !important;
    text-decoration: none !important;
}

main table a.external {
    color: var(--link-inline) !important;
    font-weight: 550;
}

main table a.external:hover {
    color: var(--p-gold) !important;
}

h1, h2, h3, h4, h5, h6 {
    color: var(--text-main) !important;
    font-family: var(--font-sans) !important;
    font-weight: 650 !important;
    letter-spacing: -0.015em;
}

main h2 {
    margin: 0 0 14px 0 !important;
}

h2#reviews {
    text-decoration: none !important;
    font-size: 1.25em !important;
    margin-bottom: 12px !important;
}

.sectionTitle,
main .sectionTitle {
    color: var(--caption-col) !important;
    font-weight: 700 !important;
    font-size: 0.72em !important;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 2px;
}

hr {
    border: 0 !important;
    border-top: 1px solid var(--border-soft) !important;
    margin: 10px 0 !important;
}

main.mainContent > p {
    max-width: 720px !important;
    margin: 10px auto !important;
    padding: 0 8px !important;
    line-height: 1.6 !important;
    text-align: center !important;
    color: var(--text-muted) !important;
}

main.mainContent > p + p {
    margin-top: 6px !important;
    margin-bottom: 18px !important;
}

main.mainContent > p:first-of-type > br:first-child {
    display: none !important;
}

/* ---------- CSS replacement graphics ---------- */
.vl-hidden-img {
    display: none !important;
}

.vl-emblem {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 68px;
    height: 68px;
    border-radius: 999px;
    border: 2px solid transparent;
    background:
        radial-gradient(circle at 30% 25%, #240715 0%, var(--p-midnight) 78%) padding-box,
        linear-gradient(145deg, var(--p-gold) 0%, var(--p-ember) 38%, var(--p-red) 72%, var(--p-wine) 100%) border-box;
    box-shadow:
        0 6px 20px rgba(0, 0, 0, 0.55),
        0 0 22px color-mix(in srgb, var(--p-red) 28%, transparent),
        inset 0 1px 0 rgba(255, 186, 8, 0.25);
    user-select: none;
    transition: transform 0.18s ease, opacity 0.18s ease, box-shadow 0.18s ease;
}

.vl-emblem-letter {
    font-family: var(--font-sans);
    font-size: 38px;
    font-weight: 900;
    line-height: 1;
    letter-spacing: -0.04em;
    padding-right: 1px;
    background: linear-gradient(180deg, var(--p-gold) 0%, var(--p-amber) 34%, var(--p-vermilion) 70%, var(--p-red) 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 2px 6px rgba(208, 0, 0, 0.45));
}

.vl-emblem-sm {
    width: 30px;
    height: 30px;
    border-width: 1.5px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
}

.vl-emblem-sm .vl-emblem-letter {
    font-size: 16px;
}

nav#menu > .menu-segment:has(#logo) a {
    position: relative;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    text-decoration: none !important;
}

nav#menu > .menu-segment:has(#logo) a:hover .vl-emblem {
    opacity: 0.28;
    transform: scale(0.95);
    box-shadow: 0 0 28px color-mix(in srgb, var(--p-ember) 45%, transparent);
}

nav#menu #menuTip {
    pointer-events: none !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--p-gold) !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.95);
}

.vl-hero-title {
    display: block;
    margin: 2px auto 10px;
    padding-bottom: 4px;
    font-family: var(--font-sans);
    font-size: clamp(2.1rem, 4.6vw, 3.2rem);
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -0.035em;
    text-align: center;
    background: linear-gradient(180deg, var(--p-gold) 0%, var(--p-amber) 30%, var(--p-ember) 60%, var(--p-red) 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 6px 24px color-mix(in srgb, var(--p-red) 38%, transparent));
    user-select: text;
}

.vl-hero-title::after {
    content: "";
    display: block;
    width: 112px;
    height: 3px;
    margin: 10px auto 2px;
    border-radius: 999px;
    background: linear-gradient(90deg, transparent, var(--p-red), var(--p-ember), var(--p-gold), transparent);
}

.vl-banner-title {
    display: block;
    margin: 2px auto 14px;
    padding-bottom: 4px;
    font-family: var(--font-sans);
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 850;
    line-height: 1.15;
    letter-spacing: -0.025em;
    text-align: center;
    background: linear-gradient(180deg, var(--p-gold) 0%, var(--p-amber) 42%, var(--p-vermilion) 85%, var(--p-red) 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 3px 14px color-mix(in srgb, var(--p-red) 32%, transparent));
}

.vl-banner-compact {
    font-size: clamp(1.1rem, 1.9vw, 1.45rem);
    margin: 0 auto;
    padding-bottom: 0;
    line-height: 1.15;
    white-space: nowrap;
}

.vl-system-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 4px 12px;
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--p-gold);
    background: linear-gradient(135deg, var(--p-burgundy) 0%, #1c0510 100%);
    border: 1px solid var(--p-wine);
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 186, 8, 0.12);
    transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
    white-space: nowrap;
}

.innerMenu a:hover .vl-system-badge {
    border-color: var(--p-ember);
    box-shadow: 0 4px 16px color-mix(in srgb, var(--p-red) 35%, transparent);
    transform: translateY(-1px);
}

.innerMenu a:has(.vl-system-badge),
.innerMenu a:has(.vl-banner-title) {
    text-decoration: none !important;
}

/* ---------- Remove legacy top ad banner & empty ad columns ---------- */
#ads,
#headerAdContainerInline,
#headerAdContainerFixed,
.sidebarContainer,
#footerContainer,
body > form#mrgdl {
    display: none !important;
}

/* ---------- Desktop left sidebar (nav#menu) ---------- */
nav#menu {
    background: linear-gradient(180deg, rgba(20, 9, 18, 0.94) 0%, rgba(12, 10, 19, 0.94) 45%, rgba(7, 6, 15, 0.96) 100%) !important;
    backdrop-filter: blur(12px);
    border-right: 1px solid var(--border-col) !important;
    box-shadow: 4px 0 28px rgba(0, 0, 0, 0.45) !important;
    padding: 0 0 12px 0 !important;
    box-sizing: border-box !important;
}

nav#menu > .menu-segment:not(:has(#logo)) {
    display: none !important;
}

nav#menu > .menu-segment:has(#logo) {
    background: transparent !important;
    background-image: none !important;
    height: var(--top-bar-h) !important;
    padding: 0 8px !important;
    box-sizing: border-box !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-bottom: 1px solid var(--border-col) !important;
    margin: 0 0 6px 0 !important;
}

#mainMenu,
#subMenu {
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    padding: 4px 8px !important;
}

#subMenu {
    border-top: 1px solid var(--border-soft) !important;
    margin-top: 8px !important;
    padding-top: 8px !important;
}

#mainMenu a,
#subMenu a {
    display: block !important;
    color: var(--text-muted) !important;
    padding: 5px 10px 5px 12px !important;
    margin: 1px 0 !important;
    border: none !important;
    border-radius: 6px !important;
    box-shadow: none !important;
    font-size: 12.5px !important;
    font-weight: 500 !important;
    line-height: 1.35 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    text-decoration: none !important;
    text-align: left !important;
    transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

#mainMenu a:hover,
#subMenu a:hover {
    background: var(--bg-hover) !important;
    color: var(--text-main) !important;
    box-shadow: inset 3px 0 0 color-mix(in srgb, var(--p-ember) 72%, transparent) !important;
    text-decoration: none !important;
}

#mainMenu a.active,
#subMenu a.active {
    background: var(--crimson-soft) !important;
    color: var(--p-gold) !important;
    box-shadow: inset 3px 0 0 var(--p-amber) !important;
    font-weight: 650 !important;
}

#mainMenu hr,
#subMenu hr {
    margin: 6px 4px !important;
}

/* ---------- Mobile / narrow top navbar (nav#navbar) ---------- */
nav#navbar,
nav#navbar .navbar {
    background: rgba(13, 11, 20, 0.94) !important;
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-col) !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45) !important;
}

nav#navbar .navlink,
nav#navbar .dropbtn {
    background: transparent !important;
    color: var(--text-main) !important;
    border: 1px solid transparent !important;
    border-radius: calc(var(--radius) * 0.55) !important;
    font-family: var(--font-sans) !important;
    font-weight: 550 !important;
    box-shadow: none !important;
}

nav#navbar .navlink:hover,
nav#navbar .dropbtn:hover {
    background: var(--bg-hover) !important;
    color: var(--p-gold) !important;
    text-decoration: none !important;
}

nav#navbar .dropdown-content .rounded {
    background: #100c18 !important;
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55) !important;
}

nav#navbar .dropdown-content a {
    color: var(--text-muted) !important;
    padding: 5px 12px !important;
    border-radius: 6px !important;
}

nav#navbar .dropdown-content a:hover {
    background: var(--crimson-soft) !important;
    color: var(--p-gold) !important;
    text-decoration: none !important;
}

/* ---------- Main container ---------- */
#main {
    top: 0 !important;
    bottom: 0 !important;
    background: transparent !important;
    box-sizing: border-box !important;
}

@media (max-width: 767px) {
    #main {
        top: 46px !important;
    }
}

/* ---------- Vault sub-header (.innerMenu) aligned flush with logo block ---------- */
.innerMenu {
    background: rgba(13, 11, 20, 0.84) !important;
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-col) !important;
    padding: 8px 16px !important;
    margin: 0 !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
}

@media (min-width: 768px) {
    .innerMenu {
        height: var(--top-bar-h) !important;
        min-height: var(--top-bar-h) !important;
        max-height: var(--top-bar-h) !important;
        flex: 0 0 var(--top-bar-h) !important;
    }
}

.innerMenu > .mainContent {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
    margin: 0 auto !important;
}

.innerMenu > .mainContent > .centered {
    width: 100% !important;
    max-width: 1040px !important;
}

.innerMenu div[style*="flex:0 1 200px"] {
    flex: 0 1 auto !important;
    padding: 0 12px !important;
}

.innerMenu form input[type="search"] {
    z-index: 20 !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55) !important;
}

.innerMenu form button[type="submit"] {
    background: var(--bg-elevated) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--border-col) !important;
    box-shadow: none !important;
    padding: 5px 10px !important;
    font-size: 13px !important;
}

.innerMenu form button[type="submit"]:hover {
    background: var(--crimson-soft) !important;
    border-color: var(--p-ember) !important;
}

.innerMenu div[style*="flex:1 0 75px"]:last-child form {
    display: flex !important;
    justify-content: flex-end !important;
    align-items: center !important;
}

.innerMenu div[style*="flex:1 0 75px"]:last-child form input[type="search"] {
    right: 44px !important;
    margin-right: 0 !important;
}

#vaultMenu {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin-top: 6px !important;
    padding: 0 !important;
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 1px !important;
    font-size: 12px !important;
    white-space: nowrap !important;
    overflow-x: visible !important;
}

@media (max-width: 767px) {
    #vaultMenu {
        white-space: normal !important;
    }
}

#vaultMenu > * {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 22px !important;
    height: 24px !important;
    padding: 0 4px !important;
    border-radius: 6px !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    line-height: 1 !important;
    box-sizing: border-box !important;
}

#vaultMenu a {
    color: var(--text-muted) !important;
    text-decoration: none !important;
}

#vaultMenu > :not(a) {
    color: var(--text-dim) !important;
    opacity: 0.32 !important;
    cursor: default !important;
    user-select: none;
}

#vaultMenu a:hover {
    background: var(--crimson-soft) !important;
    color: var(--p-gold) !important;
    text-decoration: none !important;
}

#vaultMenu.vl-hidden-alpha {
    display: none !important;
}

.vl-inner-subbadge {
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    margin-top: 6px !important;
}

.vl-empty-state {
    margin: 12px auto !important;
    text-align: center !important;
    color: var(--text-label) !important;
    font-size: 0.92em !important;
}

/* ---------- Main content card ---------- */
.innerMain {
    padding: 14px 20px 28px !important;
    box-sizing: border-box !important;
}

.innerMain > div {
    justify-content: center !important;
}

main.mainContent {
    background: var(--bg-surface) !important;
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    padding: 20px 28px !important;
    margin: 14px auto 24px !important;
    max-width: var(--content-max) !important;
    width: 100% !important;
    box-sizing: border-box !important;
    box-shadow:
        0 18px 46px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
}

.innerMain main.mainContent {
    margin: 0 auto !important;
}

main div.mainContent,
main p.mainContent {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
}

main .centered[style*="display:flex"] {
    justify-content: center !important;
}

/* ---------- Integrated card footers & page footer ---------- */
.vl-card-footer {
    display: block !important;
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
    align-self: stretch !important;
    flex: 0 0 auto !important;
    float: none !important;
    border-top: 1px solid var(--border-soft) !important;
    background: rgba(255, 255, 255, 0.018) !important;
    padding: 8px 14px !important;
    margin: 0 !important;
    font-size: 0.88em !important;
    font-weight: 550 !important;
}

.vl-card-footer-right {
    text-align: right !important;
}

.vl-card-footer-center {
    text-align: center !important;
}

.vl-card-footer-split {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 12px !important;
    flex-wrap: wrap !important;
}

.vl-card-footer a {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
}

.vl-card-footer-note {
    color: var(--text-muted) !important;
    font-size: 0.85em !important;
    font-weight: 450 !important;
    padding: 7px 14px !important;
}

.vl-card-footer-note :is(div, p, span) {
    display: inline !important;
    margin: 0 !important;
    padding: 0 !important;
    float: none !important;
    width: auto !important;
    text-align: inherit !important;
}

.vl-card-footer.vl-card-footer-note a {
    display: inline !important;
    font-weight: 600 !important;
}

.vl-page-footer {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    flex-wrap: wrap !important;
    gap: 12px !important;
    margin-top: 24px !important;
    padding: 14px 4px 2px !important;
    border-top: 1px solid var(--border-soft) !important;
    font-size: 0.88em !important;
}

.vl-page-footer-links {
    display: inline-flex !important;
    align-items: center !important;
    gap: 16px !important;
}

.vl-page-footer-sep {
    color: var(--text-dim) !important;
    user-select: none;
}

.vl-legal-note {
    margin-top: 20px !important;
    padding-top: 12px !important;
    border-top: 1px solid var(--border-soft) !important;
    text-align: center !important;
    font-size: 0.82em !important;
    color: var(--text-dim) !important;
}

/* ---------- Universal equal-width panel grid (fixes scattered rows site-wide) ---------- */
.vl-panel-grid {
    display: grid !important;
    gap: 16px !important;
    width: 100% !important;
    max-width: 100% !important;
    margin: 18px auto 18px !important;
    align-items: stretch !important;
    box-sizing: border-box !important;
}

.vl-panel-grid.vl-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
}

.vl-panel-grid.vl-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
}

.vl-panel-grid.vl-cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
}

.vl-panel-grid.vl-cols-many {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
}

.vl-panel-grid > * {
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    margin: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    box-sizing: border-box !important;
}

.vl-panel-grid .vl-table-card {
    width: 100% !important;
    max-width: none !important;
    flex: 1 1 auto !important;
    display: flex !important;
    flex-direction: column !important;
    box-sizing: border-box !important;
}

.vl-panel-grid .vl-table-card > table.rounded {
    flex: 0 0 auto !important;
}

.vl-panel-grid .vl-table-card > .vl-card-footer {
    margin-top: auto !important;
}

.vl-spacer-div {
    display: none !important;
}

main table.rounded td[style*="width:0px"] {
    white-space: nowrap !important;
}

/* ---------- Fallback Vault regrid (Claude-inspired unified leaf-panel grid) ---------- */
.vl-regrid {
    display: flex !important;
    flex-wrap: wrap !important;
    justify-content: center !important;
    align-items: stretch !important;
    gap: 16px !important;
    width: 100% !important;
    max-width: 100% !important;
    margin: 18px auto 18px !important;
    box-sizing: border-box !important;
}

.vl-regrid > .vl-regrid-item {
    display: flex !important;
    flex-direction: column !important;
    min-width: 0 !important;
    margin: 0 !important;
    box-sizing: border-box !important;
    flex: 0 0 calc((100% - 33px) / 3) !important;
}

.vl-regrid.vl-regrid-2 > .vl-regrid-item {
    flex: 0 0 calc((100% - 17px) / 2) !important;
}

.vl-regrid > .vl-regrid-item > * {
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    margin: 0 !important;
    float: none !important;
    flex: 1 1 auto !important;
    display: flex !important;
    flex-direction: column !important;
    box-sizing: border-box !important;
}

.vl-regrid .vl-table-card {
    width: 100% !important;
    max-width: none !important;
    flex: 1 1 auto !important;
    display: flex !important;
    flex-direction: column !important;
    box-sizing: border-box !important;
}

.vl-regrid .vl-table-card > table.rounded,
.vl-regrid table {
    width: 100% !important;
    flex: 0 0 auto !important;
}

.vl-regrid .vl-table-card > .vl-card-footer {
    margin-top: auto !important;
}

/* ---------- Vault Home stacked 2-col Consoles above Handhelds ---------- */
.vl-vault-home-grid {
    display: flex !important;
    flex-direction: column !important;
    justify-content: flex-start !important;
    align-items: center !important;
    flex-wrap: nowrap !important;
    gap: 20px !important;
    width: 100% !important;
    max-width: 820px !important;
    margin: 12px auto 0 !important;
}

.vl-system-card {
    width: 100% !important;
    min-width: 0 !important;
    flex: 0 0 auto !important;
    max-width: 820px !important;
}

.vl-system-card.vl-grid-2 {
    flex: 0 0 auto !important;
    max-width: 820px !important;
}

.vl-system-card > table.rounded {
    font-size: 13.5px !important;
    font-weight: 500 !important;
    white-space: normal !important;
}

.vl-system-card > table.rounded td {
    padding: 6px 10px !important;
}

.vl-system-card > table.rounded td.yearColumn {
    flex: 0 0 auto !important;
    padding-left: 8px !important;
    white-space: nowrap !important;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    width: 100% !important;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody > tr {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    min-width: 0 !important;
    border-bottom: 1px solid color-mix(in srgb, var(--border-soft) 90%, transparent) !important;
    box-sizing: border-box !important;
    transition: background-color 0.12s ease;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody > tr:nth-child(odd) {
    border-right: 1px solid color-mix(in srgb, var(--border-soft) 90%, transparent) !important;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody > tr:last-child,
.vl-system-card.vl-grid-2 > table.rounded > tbody > tr:nth-last-child(2):nth-child(odd) {
    border-bottom: none !important;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody > tr:hover {
    background: var(--crimson-soft) !important;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody > tr > td {
    border-bottom: none !important;
    min-width: 0 !important;
}

.vl-system-card.vl-grid-2 > table.rounded > tbody > tr > td:first-child {
    flex: 1 1 auto !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
}

/* ---------- Game details layout: centered info board + aligned side artwork + lower media ---------- */
.vl-game-layout {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) minmax(330px, 360px) minmax(0, 1fr) !important;
    grid-template-rows: auto auto !important;
    gap: 22px 24px !important;
    align-items: center !important;
    justify-items: stretch !important;
    width: min(100%, 1180px) !important;
    max-width: 1180px !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
}

.vl-game-details-col {
    grid-column: 2 !important;
    grid-row: 1 !important;
    align-self: center !important;
    justify-self: center !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 360px !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
}

/* This wrapper only groups the side tiles in the DOM; its children participate
   directly in the three-column parent grid. */
.vl-game-media-col {
    display: contents !important;
}

.vl-tile-box,
.vl-tile-manual {
    grid-row: 1 !important;
    align-self: center !important;
    justify-self: center !important;
    width: min(100%, 245px) !important;
    min-width: 0 !important;
    min-height: 330px !important;
}

.vl-tile-box {
    grid-column: 1 !important;
}

.vl-tile-manual {
    grid-column: 3 !important;
}

.vl-media-tile {
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    justify-content: space-between !important;
    gap: 8px !important;
    min-width: 0 !important;
    min-height: 245px !important;
    width: 100% !important;
    padding: 12px !important;
    box-sizing: border-box !important;
    background: linear-gradient(160deg, rgba(26, 17, 29, 0.96), rgba(12, 10, 19, 0.96)) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.20) !important;
    overflow: hidden !important;
}

.vl-media-tile-body {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex: 1 1 auto !important;
    width: 100% !important;
    min-width: 0 !important;
    min-height: 190px !important;
    overflow: hidden !important;
}

.vl-media-tile img {
    display: block !important;
    width: auto !important;
    height: auto !important;
    max-width: 100% !important;
    max-height: 285px !important;
    object-fit: contain !important;
    border-radius: 5px !important;
    box-shadow: 0 5px 18px rgba(0, 0, 0, 0.24) !important;
}

.vl-media-tile table[border="1"] {
    display: table !important;
    width: auto !important;
    max-width: 100% !important;
    margin: 0 auto !important;
    border: none !important;
    border-radius: 7px !important;
    background: transparent !important;
    box-shadow: none !important;
    overflow: hidden !important;
}

.vl-media-tile table[border="1"] td {
    padding: 0 !important;
}

.vl-tile-box img,
.vl-tile-manual img { max-height: 300px !important; }
.vl-tile-disc img,
.vl-tile-cartridge img,
.vl-tile-artwork img { max-height: 235px !important; }

/* Lower media order is controlled by the script: cartridge first, then the
   title-screen/main-menu viewer, followed by any extra scans. */
.vl-game-bottom-media {
    grid-column: 1 / -1 !important;
    grid-row: 2 !important;
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)) !important;
    align-items: stretch !important;
    justify-content: center !important;
    gap: 14px !important;
    width: min(100%, 850px) !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
}

.vl-game-bottom-media > .vl-media-tile {
    min-height: 255px !important;
}

.vl-tile-screen {
    min-height: 0 !important;
    width: 100% !important;
    padding: 14px !important;
}

.vl-tile-screen .vl-media-tile-body {
    min-height: 0 !important;
    width: 100% !important;
}

.vl-tile-screen form {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 10px !important;
    width: 100% !important;
    margin: 0 !important;
    text-align: center !important;
    font-size: 0.8em !important;
    font-weight: 600 !important;
    color: var(--text-label) !important;
}

.vl-tile-screen table[border="1"],
.vl-tile-screen table[border="1"] tbody,
.vl-tile-screen table[border="1"] tr,
.vl-tile-screen table[border="1"] td {
    display: block !important;
    width: 100% !important;
    box-sizing: border-box !important;
}

.vl-tile-screen table[border="1"] {
    border: 1px solid var(--border-soft) !important;
    background: #08060e !important;
    border-radius: 8px !important;
    margin: 0 auto !important;
}

.vl-tile-screen #screenShot {
    display: block !important;
    width: 100% !important;
    max-width: 760px !important;
    height: auto !important;
    aspect-ratio: 16 / 9 !important;
    max-height: 430px !important;
    margin: 0 auto !important;
    background-color: #08060e !important;
    background-size: contain !important;
    background-repeat: no-repeat !important;
    background-position: center !important;
}

.vl-tile-screen input[name="prevScreenButton"],
.vl-tile-screen input[name="nextScreenButton"] {
    padding: 4px 11px !important;
    font-size: 0.95em !important;
    line-height: 1.2 !important;
}

.vl-media-label {
    display: block !important;
    flex: 0 0 auto !important;
    margin: 0 !important;
    padding-top: 6px !important;
    text-align: center !important;
    color: var(--text-label) !important;
    font-size: 0.72em !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.1em !important;
    line-height: 1.2 !important;
}

.vl-game-layout table.rounded.cellpadding1 td {
    padding: 7px 14px !important;
}

/* ---------- IMDb/Metacritic-style colored rating pills ---------- */
.vl-score-badge {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 38px !important;
    padding: 1px 7px !important;
    border-radius: 5px !important;
    border-width: 1px !important;
    border-style: solid !important;
    border-color: transparent;
    font-family: var(--font-mono) !important;
    font-size: 0.88em !important;
    font-weight: 700 !important;
    line-height: 1.35 !important;
    letter-spacing: 0.01em !important;
    font-variant-numeric: tabular-nums !important;
}

.vl-votes {
    margin-left: 6px !important;
    color: var(--text-label) !important;
    font-size: 0.88em !important;
    font-weight: 450 !important;
}

/* ---------- Cards, captioned table cards & tables ---------- */
.rounded {
    background: var(--bg-elevated) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.35) !important;
}

.vl-table-card {
    background: var(--bg-elevated) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.35) !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    max-width: 100% !important;
}

.vl-table-card > table.rounded {
    display: table !important;
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    background: transparent !important;
    border-collapse: separate !important;
    border-spacing: 0 !important;
}

.vl-table-card > table.rounded > caption {
    display: table-caption !important;
    box-sizing: border-box !important;
    background: linear-gradient(90deg, rgba(55, 6, 23, 0.65) 0%, rgba(21, 16, 28, 0.95) 100%) !important;
    border-bottom: 1px solid var(--border-col) !important;
    padding: 8px 14px !important;
    margin: 0 !important;
    color: var(--caption-col) !important;
    font-size: 0.8em !important;
    font-weight: 700 !important;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    text-align: left !important;
}

table.rounded caption,
caption.dateCaption {
    color: var(--caption-col) !important;
    font-size: 0.8em !important;
    font-weight: 700 !important;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 6px 10px !important;
    text-align: left !important;
}

table.rounded {
    border-collapse: separate !important;
    border-spacing: 0 !important;
    overflow: hidden;
}

main table.rounded.cellpadding1[style*="width:320px"] {
    width: 400px !important;
    max-width: 100% !important;
}

main table.rounded.cellpadding1[style*="width:320px"] > tbody > tr > td:first-child:not([colspan]) {
    color: var(--text-label) !important;
    font-weight: 500;
}

main table {
    color: var(--text-main) !important;
}

main table.rounded th {
    background: rgba(255, 255, 255, 0.025) !important;
    color: var(--text-label) !important;
    font-size: 0.8em !important;
    font-weight: 650 !important;
    padding: 8px 12px !important;
    border-bottom: 1px solid var(--border-col) !important;
}

main table.rounded td {
    padding: 6px 12px !important;
    border-bottom: 1px solid color-mix(in srgb, var(--border-soft) 90%, transparent) !important;
    vertical-align: middle;
}

main table.rounded tr:last-child td {
    border-bottom: none !important;
}

main table:not([border="1"]) tr:has(> td:only-child > hr:only-child),
main table:not([border="1"]) tr:has(> th:only-child > hr:only-child),
main table tr.vl-empty-row {
    display: none !important;
}

/* Remove ALL zebra stripes site-wide (both our old rule and Vimm's legacy #06061b stripes) */
main table:not([border="1"]) tbody tr,
main table:not([border="1"]) tbody tr:nth-child(even),
main table:not([border="1"]) tbody tr:nth-child(odd),
main table:not([border="1"]) tbody tr td,
main table:not([border="1"]) tbody tr:nth-child(even) td,
main table:not([border="1"]) tbody tr:nth-child(odd) td,
table.striped tbody tr,
table.striped tbody tr:nth-child(even),
table.striped tbody tr:nth-child(even) td {
    background: transparent !important;
    background-color: transparent !important;
}

table.striped tbody tr:hover td,
table.hovertable tbody tr:hover td {
    background: var(--crimson-soft) !important;
}

#topTen {
    display: block !important;
    width: 100% !important;
    max-height: 370px !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    scrollbar-width: thin;
}

#topTen > tr {
    display: flex !important;
    width: 100% !important;
}

#topTen > tr > td {
    display: block !important;
    flex: 1 1 100% !important;
    width: 100% !important;
    box-sizing: border-box !important;
}

#dl-row td,
#upload-row td {
    border-bottom: none !important;
    padding: 4px !important;
}

.yearColumn,
main table.rounded td[style*="text-align:right"] {
    color: var(--text-muted) !important;
    font-family: var(--font-mono) !important;
    font-size: 0.86em !important;
    font-weight: 500 !important;
}

.yearColumn {
    padding-left: 12px !important;
    text-align: right !important;
}

#reviewDiv table.mainContent.rounded {
    width: 100% !important;
    margin: 0 auto 12px !important;
}

#reviewDiv table.mainContent.rounded tr:first-child td {
    background: rgba(55, 6, 23, 0.35) !important;
    color: var(--text-muted) !important;
    font-size: 0.9em !important;
}

/* ---------- Remove legacy border="1" white frames ---------- */
table[border="1"] {
    border: 1px solid var(--border-col) !important;
    border-radius: calc(var(--radius) * 0.75) !important;
    border-collapse: separate !important;
    border-spacing: 0 !important;
    overflow: hidden !important;
    background: #07060e !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5) !important;
}

table[border="1"]:has(#screenShot) {
    background: #000000 !important;
}

table[border="1"] td {
    border: none !important;
    padding: 0 !important;
}

table[border="1"] img {
    display: block !important;
    border-radius: 0 !important;
}

#screenShot {
    display: table-cell !important;
    width: 360px !important;
    height: 270px !important;
    background-color: #000000 !important;
    background-size: contain !important;
    background-repeat: no-repeat !important;
    background-position: center !important;
}

/* ---------- Clean, non-overlapping hash rows ---------- */
#serials {
    font-family: var(--font-mono) !important;
    font-size: 0.86em !important;
    color: var(--text-main) !important;
}

tr.goodHash td {
    max-width: none !important;
    white-space: normal !important;
    overflow: visible !important;
    text-overflow: clip !important;
}

.vc-hash-wrap {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    width: 100% !important;
    min-width: 0 !important;
}

.vc-hash-text {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    font-family: var(--font-mono) !important;
    font-size: 12px !important;
    line-height: 1.4 !important;
    letter-spacing: 0.01em !important;
    color: var(--text-main) !important;
    white-space: normal !important;
    overflow: visible !important;
    text-overflow: clip !important;
    word-break: break-all !important;
    overflow-wrap: anywhere !important;
    user-select: all !important;
}

.vc-hash-actions {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex: 0 0 auto !important;
}

.vc-copy-btn {
    padding: 2px 7px !important;
    font-family: var(--font-sans) !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    line-height: 1.4 !important;
    color: var(--text-muted) !important;
    background: #0b0912 !important;
    border: 1px solid var(--border-col) !important;
    border-radius: 5px !important;
    box-shadow: none !important;
    cursor: pointer !important;
    white-space: nowrap !important;
}

.vc-copy-btn:hover {
    color: var(--p-gold) !important;
    border-color: var(--p-ember) !important;
    background: var(--crimson-soft) !important;
    box-shadow: none !important;
}

.vc-copy-btn.vc-copied {
    color: var(--success) !important;
    border-color: color-mix(in srgb, var(--success) 55%, transparent) !important;
}

/* ---------- Buttons & form inputs (restrained matte styling, no ad-like gradients) ---------- */
button,
input[type="submit"],
input[type="button"],
input[type="reset"] {
    background: #221927 !important;
    color: var(--text-main) !important;
    border: 1px solid #482c3a !important;
    border-radius: 7px !important;
    padding: 7px 14px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.9em !important;
    font-weight: 600 !important;
    cursor: pointer !important;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
    box-shadow: none !important;
}

button:hover,
input[type="submit"]:hover,
input[type="button"]:hover,
input[type="reset"]:hover {
    background: #2f2136 !important;
    border-color: #7c4459 !important;
    color: #ffffff !important;
    filter: none !important;
    box-shadow: none !important;
}

/* Primary safe Download button */
#dl-form button,
#dl-form input[type="submit"],
.vl-btn-download {
    background: rgba(52, 211, 153, 0.14) !important;
    color: #7ee8be !important;
    border: 1px solid rgba(52, 211, 153, 0.45) !important;
    padding: 7px 16px !important;
    min-width: 126px !important;
    font-weight: 650 !important;
    box-shadow: none !important;
}

#dl-form button:hover,
#dl-form input[type="submit"]:hover,
.vl-btn-download:hover {
    background: rgba(52, 211, 153, 0.24) !important;
    border-color: rgba(110, 231, 183, 0.72) !important;
    color: #c2f8e2 !important;
    box-shadow: none !important;
}

/* Secondary Play Online button */
.vl-btn-play {
    background: rgba(255, 255, 255, 0.04) !important;
    color: #e6e1dc !important;
    border: 1px solid var(--border-col) !important;
    padding: 7px 16px !important;
    min-width: 126px !important;
    font-weight: 550 !important;
    box-shadow: none !important;
}

.vl-btn-play:hover {
    background: rgba(140, 200, 255, 0.12) !important;
    border-color: rgba(140, 200, 255, 0.45) !important;
    color: #bfe2ff !important;
    box-shadow: none !important;
}

.vl-dl-size {
    color: var(--text-label) !important;
    font-family: var(--font-mono) !important;
    font-size: 0.85em !important;
    white-space: nowrap !important;
}

button:active,
input[type="submit"]:active,
input[type="button"]:active {
    transform: translateY(1px);
}

button:disabled,
input:disabled {
    opacity: 0.45 !important;
    cursor: not-allowed !important;
    box-shadow: none !important;
    filter: none !important;
}

input[name="prevScreenButton"],
input[name="nextScreenButton"],
form[action="/vault"] button[type="submit"] {
    background: var(--bg-elevated) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--border-col) !important;
    box-shadow: none !important;
    padding: 4px 10px !important;
}

input[name="prevScreenButton"]:hover:not(:disabled),
input[name="nextScreenButton"]:hover:not(:disabled),
form[action="/vault"] button[type="submit"]:hover {
    background: var(--crimson-soft) !important;
    border-color: var(--p-ember) !important;
    filter: none !important;
}

input[type="text"],
input[type="password"],
input[type="search"],
input[type="email"],
input[type="number"],
select,
textarea {
    background: var(--bg-elevated) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: calc(var(--radius) * 0.6) !important;
    padding: 7px 10px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.95em !important;
    outline: none !important;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

input[type="text"]:focus,
input[type="password"]:focus,
input[type="search"]:focus,
input[type="email"]:focus,
input[type="number"]:focus,
select:focus,
textarea:focus {
    border-color: var(--link-inline) !important;
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--link-inline) 18%, transparent) !important;
}

/* ---------- Modal dialog (tooltip dialog stays untouched) ---------- */
dialog#dialog3 {
    color: var(--text-main) !important;
    font-family: var(--font-sans) !important;
    border: none !important;
    background: transparent !important;
    padding: 0 !important;
}

dialog#dialog3::backdrop {
    background: rgba(3, 7, 30, 0.78) !important;
    backdrop-filter: blur(6px);
}

dialog#dialog3 .rounded {
    background: #0f0b16 !important;
    border: 1px solid var(--border-hot) !important;
    border-radius: var(--radius) !important;
    padding: 18px 20px !important;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6) !important;
}

.redBorder {
    border-radius: 5px !important;
}

/* ---------- Keep Cloudflare Turnstile untouched ---------- */
iframe[src*="challenges.cloudflare.com"] {
    background: transparent !important;
    border: none !important;
    border-radius: 6px;
}

img.flag {
    border-radius: 2px !important;
    box-shadow: none !important;
}

::selection {
    background: color-mix(in srgb, var(--p-red) 45%, transparent);
    color: #ffffff;
}

@media (max-width: 960px) {
    .vl-panel-grid.vl-cols-3,
    .vl-panel-grid.vl-cols-4 {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }

    .vl-regrid > .vl-regrid-item {
        flex: 0 0 calc((100% - 17px) / 2) !important;
    }

    .vl-game-layout {
        grid-template-columns: minmax(0, 1fr) minmax(310px, 360px) minmax(0, 1fr) !important;
        gap: 16px !important;
    }

    .vl-game-details-col {
        grid-column: 2 !important;
        grid-row: 1 !important;
        max-width: 360px !important;
    }

    .vl-tile-box { grid-column: 1 !important; }
    .vl-tile-manual { grid-column: 3 !important; }
}

@media (max-width: 640px) {
    .vl-panel-grid.vl-cols-2,
    .vl-panel-grid.vl-cols-3,
    .vl-panel-grid.vl-cols-4,
    .vl-panel-grid.vl-cols-many {
        grid-template-columns: 1fr !important;
    }

    .vl-regrid > .vl-regrid-item,
    .vl-regrid.vl-regrid-2 > .vl-regrid-item {
        flex: 0 0 100% !important;
    }

    .vl-game-layout {
        grid-template-columns: minmax(0, 1fr) !important;
        grid-template-rows: auto auto auto auto !important;
        gap: 14px !important;
    }

    .vl-game-details-col {
        grid-column: 1 !important;
        grid-row: 1 !important;
        max-width: 440px !important;
    }

    .vl-tile-box,
    .vl-tile-manual {
        grid-column: 1 !important;
        width: min(100%, 300px) !important;
        min-height: 220px !important;
    }

    .vl-tile-box { grid-row: 2 !important; }
    .vl-tile-manual { grid-row: 3 !important; }

    .vl-game-bottom-media {
        grid-column: 1 !important;
        grid-row: 4 !important;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)) !important;
        width: 100% !important;
    }

    .vl-media-tile {
        min-height: 205px !important;
        padding: 9px !important;
    }

    .vl-media-tile-body {
        min-height: 165px !important;
    }

    .vl-media-tile img {
        max-height: 230px !important;
    }
}

@media (max-width: 860px) {
    .innerMain {
        padding: 12px 10px 24px !important;
    }

    main.mainContent {
        padding: 16px 14px !important;
    }

    main table.rounded.cellpadding1[style*="width:320px"] {
        width: 100% !important;
    }

    #screenShot {
        width: 300px !important;
        height: 225px !important;
    }

    .vl-system-card.vl-grid-2 > table.rounded > tbody {
        grid-template-columns: 1fr !important;
    }

    .vl-system-card.vl-grid-2 > table.rounded > tbody > tr:nth-child(odd) {
        border-right: none !important;
    }

    .vl-page-footer {
        justify-content: center !important;
        text-align: center !important;
    }
}
`;

  function injectThemeStyles() {
    if (!ENABLE_THEME) {
      return;
    }

    let styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ELEMENT_ID;
      styleEl.textContent = THEME_CSS;
    }

    const target = document.head || document.documentElement;
    if (target && styleEl.parentNode !== target) {
      target.appendChild(styleEl);
    } else if (document.head && document.head.lastElementChild !== styleEl) {
      document.head.appendChild(styleEl);
    }
  }

  function createBrandEmblem(isCompact) {
    const outer = document.createElement("span");
    outer.className = isCompact ? "vl-emblem vl-emblem-sm" : "vl-emblem";
    outer.setAttribute("aria-hidden", "true");

    const letter = document.createElement("span");
    letter.className = "vl-emblem-letter";
    letter.textContent = "V";
    outer.appendChild(letter);

    return outer;
  }

  function hideAndInsertAfter(img, replacement) {
    if (!img || img.classList.contains("vl-hidden-img")) {
      return;
    }
    img.classList.add("vl-hidden-img");
    img.after(replacement);
  }

  function formatSystemLabel(raw) {
    const cleaned = String(raw || "").trim();
    if (!cleaned) {
      return "";
    }

    const lookup = SYSTEM_LABELS[cleaned.toLowerCase().replace(/\s+/g, "")];
    if (lookup) {
      return lookup;
    }

    return cleaned
      .replace(/_/g, " ")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/([a-zA-Z])(\d+)/g, "$1 $2")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractLabelFromImg(img) {
    const alt = String(img.getAttribute("alt") || "").trim();
    if (alt) {
      return formatSystemLabel(alt);
    }

    const parentLink = img.closest("a");
    if (parentLink) {
      const title = String(parentLink.getAttribute("title") || "").trim();
      if (title) {
        return title;
      }

      const href = parentLink.getAttribute("href") || "";
      const systemParam = /[?&]system=([^&#]+)/i.exec(href);
      if (systemParam) {
        return formatSystemLabel(decodeURIComponent(systemParam[1]));
      }

      const vaultSlug = /\/vault\/([^/?#]+)/i.exec(href);
      if (vaultSlug) {
        return formatSystemLabel(decodeURIComponent(vaultSlug[1]));
      }
    }

    const src = String(img.getAttribute("src") || "");
    const fileMatch =
      /\/([^/?#]+?)(?:_[A-Za-z0-9]{3,6})?\.(?:png|webp|gif|jpe?g|svg)(?:[?#]|$)/i.exec(
        src,
      );
    if (fileMatch) {
      return formatSystemLabel(decodeURIComponent(fileMatch[1]));
    }

    const sectionTitle = document.querySelector("main .sectionTitle");
    if (sectionTitle && sectionTitle.textContent) {
      return sectionTitle.textContent.trim();
    }

    return "";
  }

  // Strict check so "xbox360" ("box") and "manual.png" ("manual") are NEVER falsely skipped.
  function isRealContentImage(img) {
    if (
      img.classList.contains("vl-hidden-img") ||
      img.classList.contains("flag")
    ) {
      return true;
    }
    if (
      img.closest(
        'table[border="1"], #reviewDiv, #hashPopup, dialog, nav#menu, nav#navbar',
      )
    ) {
      return true;
    }
    const src = String(img.getAttribute("src") || "").toLowerCase();
    if (/image\.php\?[^#]*type=(?:box|cover|manual|screen|thumb)/i.test(src)) {
      return true;
    }
    if (
      /\/(?:boxes|covers|manuals|screens|screenshots|flags|avatars|thumbs?)\//i.test(
        src,
      )
    ) {
      return true;
    }
    const w = Number(img.getAttribute("width") || 0);
    const h = Number(img.getAttribute("height") || 0);
    if (w > 0 && w <= 32 && h > 0 && h <= 32) {
      return true;
    }
    return false;
  }

  function getBannerFromPath() {
    const path = String(window.location.pathname || "/").toLowerCase();
    if (path === "/" || path === "/index.php") {
      return { text: "Vimm's Lair", cls: "vl-hero-title" };
    }
    if (path.startsWith("/vault")) {
      return { text: "The Vault", cls: "vl-banner-title" };
    }
    if (path.startsWith("/emulate")) {
      return { text: "Emulation Lair", cls: "vl-banner-title" };
    }
    if (path.startsWith("/manual")) {
      return { text: "The Manual Project", cls: "vl-banner-title" };
    }
    if (path.startsWith("/romhack")) {
      return { text: "ROM Hacking", cls: "vl-banner-title" };
    }
    if (path.startsWith("/bbs")) {
      return { text: "Message Boards", cls: "vl-banner-title" };
    }
    if (path.startsWith("/links")) {
      return { text: "FFA Links", cls: "vl-banner-title" };
    }
    if (path.startsWith("/instructions")) {
      return { text: "Instructions", cls: "vl-banner-title" };
    }
    if (path.startsWith("/news")) {
      return { text: "News", cls: "vl-banner-title" };
    }
    if (path.startsWith("/privacy")) {
      return { text: "Privacy Policy", cls: "vl-banner-title" };
    }
    if (path.startsWith("/email")) {
      return { text: "Contact Info", cls: "vl-banner-title" };
    }
    if (path.startsWith("/trademark")) {
      return { text: "Trademarks", cls: "vl-banner-title" };
    }
    return null;
  }

  function replaceLegacyBanners() {
    if (!REPLACE_BANNER_IMAGES) {
      return;
    }

    // 1. Sidebar & mobile navbar logos
    const sidebarLogo = document.getElementById("logo");
    if (sidebarLogo) {
      hideAndInsertAfter(sidebarLogo, createBrandEmblem(false));
    }

    document.querySelectorAll("img.navLogo").forEach(function (img) {
      hideAndInsertAfter(img, createBrandEmblem(true));
    });

    // 2. Replace ALL images in .innerMenu (section titles become gradient banners; systems become pill badges)
    const innerSectionRules = [
      {
        altRe: /^the vault$/i,
        srcRe: /\/vault\d*(?:_[^/.]+)?\.(?:png|webp|gif|jpe?g)/i,
        text: "The Vault",
      },
      {
        altRe: /^(?:the )?manual project$/i,
        srcRe: /\/manual(?:project)?\d*(?:_[^/.]+)?\.(?:png|webp|gif|jpe?g)/i,
        text: "The Manual Project",
      },
      {
        altRe: /^emulation lair$/i,
        srcRe: /\/emulat\w*(?:_[^/.]+)?\.(?:png|webp|gif|jpe?g)/i,
        text: "Emulation Lair",
      },
      {
        altRe: /^rom hacking$/i,
        srcRe: /\/romhack\w*(?:_[^/.]+)?\.(?:png|webp|gif|jpe?g)/i,
        text: "ROM Hacking",
      },
      {
        altRe: /^message boards?$/i,
        srcRe: /\/bbs\d*(?:_[^/.]+)?\.(?:png|webp|gif|jpe?g)/i,
        text: "Message Boards",
      },
      {
        altRe: /^ffa links?$/i,
        srcRe: /\/(?:ffa)?links?\d*(?:_[^/.]+)?\.(?:png|webp|gif|jpe?g)/i,
        text: "FFA Links",
      },
    ];

    document.querySelectorAll(".innerMenu img").forEach(function (img) {
      if (
        img.classList.contains("vl-hidden-img") ||
        img.classList.contains("flag")
      ) {
        return;
      }

      const altKey = String(img.getAttribute("alt") || "").trim();
      const src = String(img.getAttribute("src") || "").toLowerCase();

      for (const rule of innerSectionRules) {
        if (rule.altRe.test(altKey) || rule.srcRe.test(src)) {
          const sectionTitle = document.createElement("span");
          sectionTitle.className = "vl-banner-title vl-banner-compact";
          sectionTitle.textContent = rule.text;
          hideAndInsertAfter(img, sectionTitle);
          return;
        }
      }

      const label = extractLabelFromImg(img);
      if (!label) {
        return;
      }

      const badge = document.createElement("span");
      badge.className = "vl-system-badge";
      badge.textContent = label;
      hideAndInsertAfter(img, badge);
    });

    // 2b. Replace inline-styled text fallback divs in .innerMenu (e.g., Atari7800 is a <div>, not an <img>)
    document.querySelectorAll(".innerMenu a > div").forEach(function (div) {
      if (
        div.classList.contains("vl-system-badge") ||
        div.classList.contains("vl-banner-title") ||
        div.children.length > 0 ||
        div.closest("form")
      ) {
        return;
      }
      const parentLink = div.parentElement;
      const rawLabel =
        String(parentLink.getAttribute("title") || "").trim() ||
        String(div.textContent || "").trim();
      const label = formatSystemLabel(rawLabel);
      if (!label) {
        return;
      }

      for (const rule of innerSectionRules) {
        if (rule.altRe.test(rawLabel) || rule.altRe.test(label)) {
          div.className = "vl-banner-title vl-banner-compact";
          div.removeAttribute("style");
          div.textContent = rule.text;
          return;
        }
      }

      div.className = "vl-system-badge";
      div.removeAttribute("style");
      div.textContent = label;
    });

    // 3. Site-wide section / hero banners inside main / .innerMain
    const bannerRules = [
      {
        re: /vimm'?s\s*lair|vimm\d+/i,
        text: "Vimm's Lair",
        cls: "vl-hero-title",
      },
      {
        re: /the\s*vault|\bvault\d*\b/i,
        text: "The Vault",
        cls: "vl-banner-title",
      },
      { re: /emulat/i, text: "Emulation Lair", cls: "vl-banner-title" },
      {
        re: /the\s*manual\s*project|manual\s*project|\bmanual\d*\b/i,
        text: "The Manual Project",
        cls: "vl-banner-title",
      },
      {
        re: /rom\s*hack|romhack/i,
        text: "ROM Hacking",
        cls: "vl-banner-title",
      },
      {
        re: /message\s*boards?|\bbbs\d*\b/i,
        text: "Message Boards",
        cls: "vl-banner-title",
      },
      {
        re: /ffa\s*links?|ffalinks|\blinks?\d*\b/i,
        text: "FFA Links",
        cls: "vl-banner-title",
      },
      { re: /instructions?/i, text: "Instructions", cls: "vl-banner-title" },
      { re: /news\s*archive/i, text: "News Archive", cls: "vl-banner-title" },
      { re: /\bnews\d*\b/i, text: "News", cls: "vl-banner-title" },
      { re: /privacy/i, text: "Privacy Policy", cls: "vl-banner-title" },
      {
        re: /contact|\bemail\d*\b/i,
        text: "Contact Info",
        cls: "vl-banner-title",
      },
      { re: /trademarks?/i, text: "Trademarks", cls: "vl-banner-title" },
      {
        re: /advanced\s*search/i,
        text: "Advanced Search",
        cls: "vl-banner-title",
      },
      {
        re: /recent\s*uploads?/i,
        text: "Recent Uploads",
        cls: "vl-banner-title",
      },
      { re: /request\s*board/i, text: "Request Board", cls: "vl-banner-title" },
      { re: /misc\s*board/i, text: "Misc Board", cls: "vl-banner-title" },
    ];

    const pathBanner = getBannerFromPath();
    let pathFallbackUsed = false;

    document
      .querySelectorAll("main img, .innerMain img")
      .forEach(function (img) {
        if (img.closest(".innerMenu") || isRealContentImage(img)) {
          return;
        }

        const alt = String(img.getAttribute("alt") || "").trim();
        const src = String(img.getAttribute("src") || "").trim();
        const fileName = src.split(/[?#]/)[0].split("/").pop() || "";
        const fileBase = fileName
          .replace(/\.[a-z0-9]+$/i, "")
          .replace(/[_-]+/g, " ")
          .trim();

        let matched = null;
        for (const rule of bannerRules) {
          if (
            (alt && rule.re.test(alt)) ||
            (fileName && rule.re.test(fileName)) ||
            (fileBase && rule.re.test(fileBase))
          ) {
            matched = { text: rule.text, cls: rule.cls };
            break;
          }
        }

        // Fallback: catch any top-of-page banner/oval graphic whose filename/alt is unexpected.
        if (
          !matched &&
          !pathFallbackUsed &&
          pathBanner &&
          !img.closest("table")
        ) {
          const w =
            img.naturalWidth ||
            Number(img.getAttribute("width") || 0) ||
            img.clientWidth;
          const h =
            img.naturalHeight ||
            Number(img.getAttribute("height") || 0) ||
            img.clientHeight;
          const isWideHeader = w >= 140 && h > 0 && h <= 160 && w / h >= 1.8;
          const nearTop = Boolean(
            img.closest(
              "main > img, main > a:first-of-type, main > div:first-of-type, main > center:first-of-type, main > p:first-of-type, main > h1, main > h2",
            ),
          );
          if (isWideHeader && nearTop) {
            matched = pathBanner;
            pathFallbackUsed = true;
          }
        }

        if (!matched) {
          return;
        }

        const titleEl = document.createElement("span");
        titleEl.className = matched.cls;
        titleEl.textContent = matched.text;
        hideAndInsertAfter(img, titleEl);
      });
  }

  function enhanceCaptionedTables() {
    document.querySelectorAll("main table.rounded").forEach(function (table) {
      if (table.closest(".vl-table-card")) {
        return;
      }

      const caption = table.querySelector(":scope > caption");
      if (!caption) {
        return;
      }

      const card = document.createElement("div");
      card.className = "vl-table-card";
      if (table.classList.contains("centered")) {
        card.classList.add("centered");
      }

      if (table.style.width) {
        card.style.width = table.style.width;
      }
      if (table.style.maxWidth) {
        card.style.maxWidth = table.style.maxWidth;
      }
      if (table.style.marginTop) {
        card.style.marginTop = table.style.marginTop;
      }
      if (table.style.marginBottom) {
        card.style.marginBottom = table.style.marginBottom;
      }
      if (table.style.marginLeft) {
        card.style.marginLeft = table.style.marginLeft;
      }
      if (table.style.marginRight) {
        card.style.marginRight = table.style.marginRight;
      }

      table.parentNode.insertBefore(card, table);
      card.appendChild(table);
    });
  }

  function enhanceScatteredText() {
    const biosNoteRe = /^requires\s+(?:(?:a|an)\s+)?[^.\n]{0,40}\bbios\b/i;

    function isBiosNoteElement(el) {
      if (
        !el ||
        !/^(DIV|P|SMALL|SPAN|CENTER)$/.test(el.tagName) ||
        el.classList.contains("vl-card-footer") ||
        el.classList.contains("vl-table-card") ||
        el.querySelector("table, form, h1, h2, h3, img")
      ) {
        return false;
      }
      const txt = String(el.textContent || "").trim();
      return txt.length > 0 && txt.length < 120 && biosNoteRe.test(txt);
    }

    function attachBiosNote(card, noteEl, skippedBr) {
      noteEl.className =
        "vl-card-footer vl-card-footer-center vl-card-footer-note";
      noteEl.removeAttribute("style");
      noteEl.removeAttribute("width");
      noteEl.removeAttribute("align");
      card.appendChild(noteEl);
      if (skippedBr) {
        skippedBr.remove();
      }
    }

    function nextSkippingBr(el) {
      let skippedBr = null;
      let cur = el ? el.nextElementSibling : null;
      if (cur && cur.tagName === "BR") {
        skippedBr = cur;
        cur = cur.nextElementSibling;
      }
      return { el: cur, skippedBr };
    }

    document.querySelectorAll(".vl-table-card").forEach(function (card) {
      const next = card.nextElementSibling;
      let attachedAction = false;

      if (
        next &&
        next.tagName === "DIV" &&
        !next.classList.contains("vl-card-footer") &&
        !next.classList.contains("vl-page-footer") &&
        !next.classList.contains("vl-table-card")
      ) {
        const links = Array.from(next.querySelectorAll("a"));
        const linksText = links
          .map(function (a) {
            return a.textContent.trim();
          })
          .join("");
        const allOnlyLinks =
          links.length > 0 &&
          next.textContent.replace(/[\s\u00a0]+/g, "") ===
            linksText.replace(/[\s\u00a0]+/g, "");

        if (allOnlyLinks && links.length === 1) {
          const link = links[0];
          const href = String(link.getAttribute("href") || "").toLowerCase();
          const text = link.textContent.trim().toLowerCase();

          const isDiscuss = href.includes("viewpost") || text === "discuss";
          const isCardAction =
            next.id === "loadMore" ||
            href.includes("p=recent") ||
            href.includes("p=missing") ||
            text === "show more" ||
            text === "recent uploads" ||
            text === "missing media" ||
            text === "view all" ||
            text === "see all" ||
            text === "more";

          if (isDiscuss) {
            next.classList.add("vl-card-footer", "vl-card-footer-right");
            next.removeAttribute("style");
            if (text === "discuss") {
              link.textContent = "Discuss \u2192";
            }
            card.appendChild(next);
            attachedAction = true;
          } else if (isCardAction) {
            next.classList.add("vl-card-footer", "vl-card-footer-center");
            next.removeAttribute("style");
            card.appendChild(next);
            attachedAction = true;
          }
        } else if (allOnlyLinks && links.length >= 2 && links.length <= 3) {
          const isActionPair = links.every(function (a) {
            const href = String(a.getAttribute("href") || "").toLowerCase();
            const text = a.textContent.trim().toLowerCase();
            return (
              href.includes("p=recent") ||
              href.includes("p=missing") ||
              text === "recent uploads" ||
              text === "missing media" ||
              text === "view all" ||
              text === "see all" ||
              text === "show more"
            );
          });

          if (isActionPair) {
            next.classList.add("vl-card-footer", "vl-card-footer-split");
            next.removeAttribute("style");
            card.appendChild(next);
            if (
              card.parentElement &&
              card.parentElement.style.maxWidth === "260px"
            ) {
              card.parentElement.style.maxWidth = "300px";
            }
            attachedAction = true;
          }
        }
      }

      if (attachedAction || card.querySelector(".vl-card-footer-note")) {
        return;
      }

      // Integrate Emulation Lair BIOS notes ("Requires a PS1 BIOS to play games", etc.)
      const direct = nextSkippingBr(card);
      if (isBiosNoteElement(direct.el)) {
        attachBiosNote(card, direct.el, direct.skippedBr);
        return;
      }

      const parent = card.parentElement;
      if (
        parent &&
        parent.tagName !== "MAIN" &&
        parent.tagName !== "BODY" &&
        parent.children.length === 1
      ) {
        const outer = nextSkippingBr(parent);
        if (isBiosNoteElement(outer.el)) {
          attachBiosNote(card, outer.el, outer.skippedBr);
          return;
        }
      }

      const hostRow = card.closest("tr");
      const nextRow = hostRow ? hostRow.nextElementSibling : null;
      if (nextRow && !nextRow.querySelector("table, form, img")) {
        const rowText = String(nextRow.textContent || "").trim();
        if (
          rowText.length > 0 &&
          rowText.length < 120 &&
          biosNoteRe.test(rowText)
        ) {
          const sourceCell = Array.from(nextRow.cells || []).find(
            function (cell) {
              return biosNoteRe.test(String(cell.textContent || "").trim());
            },
          );
          if (sourceCell) {
            const footer = document.createElement("div");
            while (sourceCell.firstChild) {
              footer.appendChild(sourceCell.firstChild);
            }
            attachBiosNote(card, footer, null);
            nextRow.remove();
          }
        }
      }
    });

    document.querySelectorAll("main > div.mainContent").forEach(function (div) {
      if (div.classList.contains("vl-page-footer")) {
        return;
      }

      const hasNews = Boolean(div.querySelector('a[href*="/news"]'));
      const hasEmail = Boolean(div.querySelector('a[href*="/email"]'));
      const hasPrivacy = Boolean(div.querySelector('a[href*="/privacy"]'));

      if (
        !((hasNews && (hasEmail || hasPrivacy)) || (hasEmail && hasPrivacy))
      ) {
        return;
      }

      div.classList.add("vl-page-footer");
      div.removeAttribute("style");

      const newsLink = div.querySelector('a[href*="/news"]');
      const emailLink = div.querySelector('a[href*="/email"]');
      const privacyLink = div.querySelector('a[href*="/privacy"]');

      const leftSlot = document.createElement("div");
      if (newsLink) {
        leftSlot.appendChild(newsLink);
      }

      const rightSlot = document.createElement("div");
      rightSlot.className = "vl-page-footer-links";
      if (emailLink) {
        rightSlot.appendChild(emailLink);
      }
      if (emailLink && privacyLink) {
        const sep = document.createElement("span");
        sep.className = "vl-page-footer-sep";
        sep.textContent = "\u2022";
        rightSlot.appendChild(sep);
      }
      if (privacyLink) {
        rightSlot.appendChild(privacyLink);
      }

      div.textContent = "";
      div.appendChild(leftSlot);
      div.appendChild(rightSlot);
    });

    document.querySelectorAll("main > div").forEach(function (div) {
      if (div.classList.contains("vl-legal-note")) {
        return;
      }
      if (
        div.querySelector('a[href*="/trademark"]') &&
        /property of their/i.test(div.textContent || "")
      ) {
        div.classList.add("vl-legal-note");
        div.removeAttribute("style");
      }
    });
  }

  function enhanceVaultHome() {
    const yearTables = document.querySelectorAll(
      "main table.rounded:has(td.yearColumn)",
    );
    if (!yearTables.length) {
      return;
    }

    yearTables.forEach(function (table) {
      const card = table.closest(".vl-table-card");
      if (!card) {
        return;
      }

      card.classList.add("vl-system-card");
      card.style.removeProperty("width");
      table.style.removeProperty("width");
      table.style.removeProperty("padding");
      table.style.removeProperty("font-size");

      if (table.querySelectorAll("tbody > tr").length >= 10) {
        card.classList.add("vl-grid-2");
      }

      if (card.parentElement) {
        card.parentElement.classList.add("vl-vault-home-grid");
      }
    });
  }

  function enhanceGamePageLayout() {
    const detailsTable = document.querySelector(
      "main table.rounded.cellpadding1",
    );
    if (!detailsTable || !detailsTable.querySelector("#data-crc, #dl-form")) {
      return;
    }

    const detailsCol = detailsTable.parentElement;
    const layoutRow = detailsCol ? detailsCol.parentElement : null;
    if (!layoutRow || layoutRow.classList.contains("vl-game-layout")) {
      return;
    }

    layoutRow.classList.add("vl-game-layout");
    detailsCol.classList.add("vl-game-details-col");

    // Keep the original download and play controls, but give them consistent styling.
    const dlBtn = detailsTable.querySelector(
      '#dl-form button, #dl-form input[type="submit"]',
    );
    if (dlBtn) {
      dlBtn.classList.add("vl-btn-download");
    }
    detailsTable
      .querySelectorAll('button, input[type="submit"], input[type="button"]')
      .forEach(function (btn) {
        const label = String(
          btn.tagName === "INPUT" ? btn.value : btn.textContent || "",
        ).trim();
        if (/^play\s*online$/i.test(label)) {
          btn.classList.add("vl-btn-play");
        }
      });

    const dlRow = detailsTable.querySelector("#dl-row");
    if (dlRow) {
      Array.from(dlRow.cells || []).forEach(function (cell) {
        if (
          /^\s*[\d.,]+\s*(?:bytes?|kb|mb|gb)\s*$/i.test(cell.textContent || "")
        ) {
          cell.classList.add("vl-dl-size");
        }
      });
    }

    // Vimm distributes game artwork among sibling columns. Collect all those
    // elements first, then rebuild them into deliberate top and bottom rows.
    const sourceCols = Array.from(layoutRow.children).filter(function (child) {
      return (
        child !== detailsCol &&
        !child.classList.contains("vl-game-media-col") &&
        !child.classList.contains("vl-game-bottom-media")
      );
    });

    const screen = layoutRow.querySelector("#screenShot");
    const screenForm = screen
      ? screen.closest("form") || screen.closest("table") || screen
      : null;
    const mediaTiles = [];
    const usedBlocks = new Set();
    const mediaLabelPattern =
      /^(?:box|cover|front cover|back cover|disc|disk|cd|dvd|cartridge|cart|manual|screenshots?|title screen|main menu|gameplay|artwork|label)$/i;

    function readNodeLabel(node) {
      if (!node || node.nodeType !== 1) return "";
      if (
        node.querySelector("img, form, input, button, select, textarea, iframe")
      )
        return "";
      const text = String(node.textContent || "")
        .replace(/[\s\u00a0]+/g, " ")
        .trim();
      return text.length <= 36 ? text : "";
    }

    function adjacentLabel(block) {
      const parent = block && block.parentElement;
      if (!parent) return "";
      for (const sibling of [
        block.nextElementSibling,
        block.previousElementSibling,
      ]) {
        const label = readNodeLabel(sibling);
        if (label && mediaLabelPattern.test(label)) return label;
      }
      return "";
    }

    function inferAssetType(img, label, fallbackIndex) {
      const src = String(
        (img && (img.currentSrc || img.getAttribute("src"))) || "",
      ).toLowerCase();
      const alt = String(
        (img && (img.getAttribute("alt") || img.getAttribute("title"))) || "",
      ).toLowerCase();
      const hint = `${label || ""} ${alt} ${src}`.toLowerCase();
      if (/manual/.test(hint)) return "manual";
      if (/screen|screenshot|title.?screen|main.?menu/.test(hint))
        return "screen";
      if (/disc|disk|\bdvd\b|\bcd\b|label/.test(hint)) return "disc";
      if (/cartridge|\bcart\b/.test(hint)) return "cartridge";
      if (/box|cover|front.?art|back.?art/.test(hint) || fallbackIndex === 0)
        return "box";
      return "artwork";
    }

    function inferAssetLabel(img, type, fallbackIndex) {
      const src = String(
        (img && (img.currentSrc || img.getAttribute("src"))) || "",
      );
      const typeParam = /[?&](?:type|kind)=([^&#]+)/i.exec(src);
      let fromParam = "";
      if (typeParam) {
        try {
          fromParam = decodeURIComponent(typeParam[1].replace(/\+/g, " "));
        } catch (_) {
          fromParam = typeParam[1];
        }
      }
      const alt = String(
        (img && (img.getAttribute("alt") || img.getAttribute("title"))) || "",
      ).trim();
      const supplied = fromParam || alt;
      if (supplied && supplied.length <= 36 && !/^image$/i.test(supplied)) {
        return supplied.replace(/[_-]+/g, " ");
      }
      const labels = {
        box: "Box",
        manual: "Manual",
        disc: "Disc",
        cartridge: "Cartridge",
        screen: "Main menu",
        artwork:
          fallbackIndex === 0
            ? "Artwork"
            : `Additional artwork ${fallbackIndex + 1}`,
      };
      return labels[type] || "Artwork";
    }

    function makeMediaTile(content, label, type) {
      const tile = document.createElement("section");
      tile.className = `vl-media-tile vl-tile-${type || "artwork"}`;
      const body = document.createElement("div");
      body.className = "vl-media-tile-body";
      if (content) body.appendChild(content);
      tile.appendChild(body);
      if (label) {
        const caption = document.createElement("div");
        caption.className = "vl-media-label";
        caption.textContent = label;
        tile.appendChild(caption);
      }
      return tile;
    }

    function mediaBlockForImage(img) {
      const anchor = img.closest("a");
      return (
        img.closest('table[border="1"]') ||
        img.closest("figure") ||
        img.closest(".centered") ||
        (anchor &&
        anchor.parentElement &&
        anchor.parentElement.tagName === "DIV"
          ? anchor.parentElement
          : anchor) ||
        img
      );
    }

    const assetImages = sourceCols
      .flatMap(function (sourceCol) {
        return Array.from(sourceCol.querySelectorAll("img"));
      })
      .filter(function (img) {
        if (
          img.classList.contains("flag") ||
          img.closest("form, #screenShot, nav, header, footer")
        ) {
          return false;
        }
        const src = String(img.getAttribute("src") || "");
        if (/\/flags?\//i.test(src)) return false;
        const knownAsset =
          /[?&](?:type|kind)=(?:box|cover|disc|disk|cd|dvd|cart|cartridge|manual|label)|\/(?:boxes|covers|discs|cds|cartridges|manuals)\//i.test(
            src,
          );
        const width = Math.max(
          Number(img.getAttribute("width") || 0),
          Number(img.naturalWidth || 0),
          Number(img.clientWidth || 0),
        );
        const height = Math.max(
          Number(img.getAttribute("height") || 0),
          Number(img.naturalHeight || 0),
          Number(img.clientHeight || 0),
        );
        const anchor = img.closest("a");
        const hasMediaWrapper = Boolean(
          img.closest('table[border="1"], figure, .centered') ||
          (anchor &&
            anchor.parentElement &&
            anchor.parentElement.tagName === "DIV"),
        );
        return knownAsset || hasMediaWrapper || (width >= 72 && height >= 72);
      });

    assetImages.forEach(function (img, index) {
      const block = mediaBlockForImage(img);
      if (
        !block ||
        block === layoutRow ||
        block === detailsCol ||
        usedBlocks.has(block)
      )
        return;
      usedBlocks.add(block);
      const label = adjacentLabel(block);
      const type = inferAssetType(img, label, index);
      const tile = makeMediaTile(
        block,
        label || inferAssetLabel(img, type, index),
        type,
      );
      mediaTiles.push({ tile: tile, type: type, index: index });
    });

    // Some games place a scanned manual inside the information column. Move
    // only the image wrapper, never the actual download/details table.
    const manualLink = detailsCol.querySelector('a[href*="/manual/"]');
    const manualImage = manualLink && manualLink.querySelector("img");
    if (manualImage) {
      const manualBlock = mediaBlockForImage(manualImage);
      if (
        manualBlock &&
        manualBlock !== detailsTable &&
        !manualBlock.contains(detailsTable) &&
        !usedBlocks.has(manualBlock)
      ) {
        usedBlocks.add(manualBlock);
        mediaTiles.push({
          tile: makeMediaTile(manualBlock, "Manual", "manual"),
          type: "manual",
          index: mediaTiles.length,
        });
      }
    }

    // Only one box image and one manual occupy the left/right positions.
    // Any duplicate or other media remains in the lower strip.
    const topTiles = [];
    const lowerTiles = [];
    let hasBox = false;
    let hasManual = false;
    mediaTiles.forEach(function (item) {
      if (item.type === "box" && !hasBox) {
        hasBox = true;
        topTiles.push(item);
      } else if (item.type === "manual" && !hasManual) {
        hasManual = true;
        topTiles.push(item);
      } else {
        lowerTiles.push(item);
      }
    });

    // Preserve the requested lower ordering: cartridge first, main-menu
    // screenshot second, then discs and any additional artwork.
    let screenTile = null;
    if (screenForm) {
      screenTile = makeMediaTile(screenForm, "Main menu", "screen");
    }
    lowerTiles.sort(function (a, b) {
      const priority = function (type) {
        if (type === "cartridge") return 0;
        if (type === "screen") return 1;
        return 2;
      };
      return priority(a.type) - priority(b.type) || a.index - b.index;
    });

    // Move all collected source blocks before removing their old columns.
    const mediaCol = document.createElement("div");
    mediaCol.className = "vl-game-media-col";
    topTiles.forEach(function (item) {
      mediaCol.appendChild(item.tile);
    });
    sourceCols.forEach(function (sourceCol) {
      if (sourceCol.parentElement === layoutRow) sourceCol.remove();
    });
    if (topTiles.length) {
      layoutRow.appendChild(mediaCol);
    }

    if (screenTile) {
      lowerTiles.push({
        tile: screenTile,
        type: "screen",
        index: Number.MAX_SAFE_INTEGER,
      });
    }
    if (lowerTiles.length) {
      // Place the screenshot directly after the cartridge, ahead of optional
      // additional scans, even on pages with several asset types.
      lowerTiles.sort(function (a, b) {
        const priority = function (type) {
          if (type === "cartridge") return 0;
          if (type === "screen") return 1;
          return 2;
        };
        return priority(a.type) - priority(b.type) || a.index - b.index;
      });
      const bottomMedia = document.createElement("div");
      bottomMedia.className = "vl-game-bottom-media";
      lowerTiles.forEach(function (item) {
        bottomMedia.appendChild(item.tile);
      });
      layoutRow.appendChild(bottomMedia);
    }
  }

  function isBlankSpacer(el) {
    if (!el || el.id) {
      return false;
    }
    if (el.tagName === "BR") {
      return true;
    }
    if (
      el.tagName !== "DIV" ||
      el.querySelector("table, img, svg, iframe, form, a, input, button")
    ) {
      return false;
    }
    return String(el.textContent || "").replace(/[\s\u00a0]+/g, "") === "";
  }

  function enhancePanelGroups() {
    document.querySelectorAll("main div").forEach(function (container) {
      if (
        container.classList.contains("vl-panel-grid") ||
        container.classList.contains("vl-vault-home-grid") ||
        container.classList.contains("vl-game-layout") ||
        container.classList.contains("vl-table-card") ||
        container.classList.contains("vl-card-footer") ||
        container.closest(
          ".innerMenu, .vl-panel-grid, .vl-vault-home-grid, .vl-game-layout",
        )
      ) {
        return;
      }

      if (
        container.querySelector(
          "td.yearColumn, #dl-form, #data-crc, #screenShot",
        )
      ) {
        return;
      }

      const inlineFlex = /flex/i.test(container.style.display || "");
      const computed = window.getComputedStyle(container);
      const isFlex =
        inlineFlex ||
        computed.display === "flex" ||
        computed.display === "inline-flex";
      if (
        !isFlex ||
        computed.flexDirection === "column" ||
        computed.flexDirection === "column-reverse"
      ) {
        return;
      }

      const rawChildren = Array.from(container.children).filter(function (ch) {
        return !isBlankSpacer(ch);
      });
      if (rawChildren.length < 2) {
        return;
      }

      const allCardSlots = rawChildren.every(function (slot) {
        if (slot.classList.contains("vl-table-card")) {
          return true;
        }
        if (slot.tagName !== "DIV") {
          return false;
        }
        const cards = slot.querySelectorAll(".vl-table-card");
        if (cards.length !== 1) {
          return false;
        }
        const card = cards[0];
        if (slot.querySelectorAll("table.rounded").length !== 1) {
          return false;
        }
        // Allow minor leftover action/caption links below a card without breaking the row grid
        const hasBlockingContent = Array.from(slot.children).some(
          function (sub) {
            if (sub === card || isBlankSpacer(sub)) {
              return false;
            }
            if (sub.querySelector("table, form, h1, h2, h3, img, iframe")) {
              return true;
            }
            return String(sub.textContent || "").trim().length > 80;
          },
        );
        return !hasBlockingContent;
      });

      if (!allCardSlots) {
        return;
      }

      const count = rawChildren.length;
      container.classList.add("vl-panel-grid");
      if (count === 2) {
        container.classList.add("vl-cols-2");
      } else if (count === 3) {
        container.classList.add("vl-cols-3");
      } else if (count === 4) {
        container.classList.add("vl-cols-4");
      } else {
        container.classList.add("vl-cols-many");
      }

      // Hide blank spacer <div>&nbsp;</div> right after/before the grid so vertical gaps stay uniform
      const prev = container.previousElementSibling;
      if (isBlankSpacer(prev)) {
        prev.classList.add("vl-spacer-div");
      }
      const next = container.nextElementSibling;
      if (isBlankSpacer(next)) {
        next.classList.add("vl-spacer-div");
      }
    });
  }

  function getMaxTableCols(table) {
    let maxCols = table.querySelectorAll(
      "thead th, tr:first-child > th",
    ).length;
    const rows = table.rows || [];
    const sample = Math.min(rows.length, 6);
    for (let i = 0; i < sample; i++) {
      let count = 0;
      const cells = rows[i].cells || [];
      for (let j = 0; j < cells.length; j++) {
        count += Number(cells[j].colSpan || 1);
      }
      if (count > maxCols) {
        maxCols = count;
      }
    }
    return maxCols;
  }

  function isSkippedRegridZone(el) {
    return Boolean(
      el.closest(
        ".vl-panel-grid, .vl-vault-home-grid, .vl-game-layout, .vl-regrid, #reviewDiv, .innerMenu, nav, header, aside",
      ),
    );
  }

  function pruneEmptyAncestors(startEl, stopAt) {
    let cur = startEl;
    while (
      cur &&
      cur !== stopAt &&
      cur.parentElement &&
      cur.tagName !== "MAIN" &&
      cur.tagName !== "BODY"
    ) {
      const parent = cur.parentElement;
      const removableTag = /^(DIV|CENTER|TD|TR|TBODY|THEAD|TFOOT|TABLE)$/.test(
        cur.tagName,
      );
      const hasRealContent =
        cur.id ||
        cur.querySelector(
          "script, style, form, input, button, select, textarea, iframe, img, svg, a",
        ) ||
        String(cur.textContent || "").replace(/[\s\u00a0]+/g, "") !== "";
      if (!removableTag || hasRealContent) {
        break;
      }
      cur.remove();
      cur = parent;
    }
  }

  // Adapted from Vault regrid: gathers scattered leaf panels on /vault/* pages
  // into a unified centered grid while protecting Vault Home, Game Pages, Reviews,
  // Completion Status, already-gridded flex rows, and wide data tables.
  function enhanceVaultRegrid() {
    const path = String(window.location.pathname || "").toLowerCase();
    if (!path.startsWith("/vault")) {
      return;
    }

    const root = document.querySelector("main");
    if (!root) {
      return;
    }
    if (
      root.querySelector(
        ".vl-vault-home-grid, .vl-game-layout, #dl-form, #data-crc, #screenShot, td.yearColumn",
      )
    ) {
      return;
    }

    // Primary targets: captioned .vl-table-card dashboard panels (catches 1-4 row cards too)
    const cardCandidates = Array.from(
      root.querySelectorAll(".vl-table-card"),
    ).filter(function (card) {
      if (isSkippedRegridZone(card)) {
        return false;
      }
      const table = card.querySelector(":scope > table.rounded");
      if (!table) {
        return false;
      }
      if (table.querySelector("caption.dateCaption")) {
        return false;
      }
      const caption = table.querySelector(":scope > caption");
      const capText = caption ? caption.textContent.trim().toLowerCase() : "";
      if (capText === "completion status") {
        return false;
      }
      if (getMaxTableCols(table) >= 3) {
        return false;
      }
      if (card.querySelector(".vl-table-card")) {
        return false;
      }
      return true;
    });

    let targets = cardCandidates;

    // Fallback: Claude's original leaf-table heuristic (5+ rows, <= 2 cols) if no captioned cards matched
    if (targets.length < 2) {
      const MIN_ROWS = 5;
      const tables = Array.from(root.querySelectorAll("table")).filter(
        function (table) {
          if (isSkippedRegridZone(table) || table.closest("form")) {
            return false;
          }
          if (table.querySelector("caption.dateCaption")) {
            return false;
          }
          const rowCount = table.rows ? table.rows.length : 0;
          return rowCount >= MIN_ROWS && getMaxTableCols(table) <= 2;
        },
      );
      targets = tables.filter(function (t) {
        return !tables.some(function (other) {
          return other !== t && t.contains(other);
        });
      });
    }

    if (targets.length < 2) {
      return;
    }

    // Grow each target up to its largest wrapper that holds no other target (keeps headings & "View all" links attached)
    const units = targets.map(function (target) {
      let u = target;
      while (
        u.tagName !== "TD" &&
        u.parentElement &&
        u.parentElement !== root &&
        !u.parentElement.classList.contains("vl-panel-grid") &&
        targets.filter(function (t) {
          return u.parentElement.contains(t);
        }).length === 1
      ) {
        u = u.parentElement;
      }
      return u;
    });

    // Split units into contiguous clusters under their common ancestor so real headings/prose/tables are never jumped over
    function isBlockingBetween(elA, elB, common) {
      let topA = elA;
      while (topA && topA.parentElement !== common) {
        topA = topA.parentElement;
      }
      let topB = elB;
      while (topB && topB.parentElement !== common) {
        topB = topB.parentElement;
      }
      if (!topA || !topB || topA === topB) {
        return false;
      }
      let cur = topA.nextElementSibling;
      while (cur && cur !== topB) {
        if (!isBlankSpacer(cur)) {
          const containsUnit = units.some(function (u) {
            return cur === u || cur.contains(u);
          });
          if (!containsUnit) {
            return true;
          }
        }
        cur = cur.nextElementSibling;
      }
      return false;
    }

    const clusters = [];
    for (const u of units) {
      const prevCluster = clusters[clusters.length - 1];
      if (!prevCluster) {
        clusters.push([u]);
        continue;
      }
      const last = prevCluster[prevCluster.length - 1];
      let common = last.parentElement;
      while (common && !common.contains(u)) {
        common = common.parentElement;
      }
      if (common && !isBlockingBetween(last, u, common)) {
        prevCluster.push(u);
      } else {
        clusters.push([u]);
      }
    }

    clusters.forEach(function (group) {
      if (group.length < 2) {
        return;
      }

      let common = group[0].parentElement;
      while (
        common &&
        !group.every(function (u) {
          return common.contains(u);
        })
      ) {
        common = common.parentElement;
      }
      if (!common) {
        return;
      }

      let anchor = group[0];
      while (anchor && anchor.parentElement !== common) {
        anchor = anchor.parentElement;
      }
      if (!anchor) {
        return;
      }

      const grid = document.createElement("div");
      grid.className = "vl-regrid";
      if (group.length === 2 || group.length === 4) {
        grid.classList.add("vl-regrid-2");
      }

      common.insertBefore(grid, anchor);

      const parentsToPrune = [];
      for (const u of group) {
        const origParent = u.parentElement;
        const item = document.createElement("div");
        item.className = "vl-regrid-item";
        if (u.tagName === "TD") {
          while (u.firstChild) {
            item.appendChild(u.firstChild);
          }
          parentsToPrune.push(u);
        } else {
          item.appendChild(u);
          if (origParent) {
            parentsToPrune.push(origParent);
          }
        }
        grid.appendChild(item);
      }

      parentsToPrune.forEach(function (p) {
        pruneEmptyAncestors(p, common);
      });

      const prev = grid.previousElementSibling;
      if (isBlankSpacer(prev)) {
        prev.classList.add("vl-spacer-div");
      }
      const next = grid.nextElementSibling;
      if (isBlankSpacer(next)) {
        next.classList.add("vl-spacer-div");
      }
    });
  }

  function cleanSpacerRows() {
    document.querySelectorAll("main table tr").forEach(function (row) {
      if (row.id || row.classList.contains("vl-empty-row")) {
        return;
      }

      if (row.closest('table[border="1"]')) {
        return;
      }

      if (
        row.querySelector(
          '[id], [style*="background-image"], img, svg, canvas, input, button, select, form, a, iframe',
        )
      ) {
        return;
      }

      const text = String(row.textContent || "").replace(/[\s\u00a0]+/g, "");
      if (text === "") {
        row.classList.add("vl-empty-row");
      }
    });
  }

  function copyTextToClipboard(text) {
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise(function (resolve, reject) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.cssText = "position:fixed; left:-9999px; top:-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        textarea.remove();
        if (ok) {
          resolve();
        } else {
          reject(new Error("execCommand copy failed"));
        }
      } catch (error) {
        reject(error);
      }
    });
  }

  function createCopyButton(hashSpan) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vc-copy-btn";
    btn.textContent = "Copy";
    btn.title = "Copy full hash";

    btn.addEventListener("click", function () {
      const value = String(
        hashSpan.textContent || hashSpan.getAttribute("title") || "",
      ).trim();
      if (!value) {
        return;
      }

      copyTextToClipboard(value)
        .then(function () {
          btn.textContent = "Copied!";
          btn.classList.add("vc-copied");
          setTimeout(function () {
            btn.textContent = "Copy";
            btn.classList.remove("vc-copied");
          }, 1200);
        })
        .catch(function (error) {
          console.warn("[vimms-reborn] Clipboard copy failed:", error);
        });
    });

    return btn;
  }

  function getScoreRgb(score) {
    // Piecewise HSL ramp inspired by IMDb/Metacritic: red -> orange -> yellow -> lime -> emerald
    const stops = [
      [0.0, 4, 0.86, 0.62],
      [4.0, 14, 0.86, 0.61],
      [5.5, 32, 0.9, 0.59],
      [6.8, 48, 0.92, 0.53],
      [7.5, 86, 0.72, 0.56],
      [8.5, 132, 0.66, 0.54],
      [10.0, 154, 0.76, 0.5],
    ];
    const s = Math.max(0, Math.min(10, score));
    let h = 154,
      sat = 0.76,
      l = 0.5;
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (s <= b[0]) {
        const t = (s - a[0]) / (b[0] - a[0]);
        h = a[1] + t * (b[1] - a[1]);
        sat = a[2] + t * (b[2] - a[2]);
        l = a[3] + t * (b[3] - a[3]);
        break;
      }
    }
    const c = (1 - Math.abs(2 * l - 1)) * sat;
    const hp = h / 60;
    const x = c * (1 - Math.abs((hp % 2) - 1));
    let r1 = 0,
      g1 = 0,
      b1 = 0;
    if (hp < 1) {
      r1 = c;
      g1 = x;
    } else if (hp < 2) {
      r1 = x;
      g1 = c;
    } else if (hp < 3) {
      g1 = c;
      b1 = x;
    } else if (hp < 4) {
      g1 = x;
      b1 = c;
    } else if (hp < 5) {
      r1 = x;
      b1 = c;
    } else {
      r1 = c;
      b1 = x;
    }
    const m = l - c / 2;
    return [
      Math.round((r1 + m) * 255),
      Math.round((g1 + m) * 255),
      Math.round((b1 + m) * 255),
    ];
  }

  function createScoreBadge(numText) {
    const score = parseFloat(numText);
    const [r, g, b] = getScoreRgb(score);
    const badge = document.createElement("span");
    badge.className = "vl-score-badge";
    badge.textContent = numText;
    badge.style.setProperty(
      "color",
      "rgb(" + r + ", " + g + ", " + b + ")",
      "important",
    );
    badge.style.setProperty(
      "background-color",
      "rgba(" + r + ", " + g + ", " + b + ", 0.16)",
      "important",
    );
    badge.style.setProperty(
      "border-color",
      "rgba(" + r + ", " + g + ", " + b + ", 0.42)",
      "important",
    );
    return badge;
  }

  function enhanceRatingColors() {
    // 1. Game detail page rating rows (Graphics, Sound, Gameplay, Overall)
    // Scans all non-leaderboard tables inside main & all cells after the label (handles spacer columns, nested wrappers, <span>/<b>/<a>)
    const isGamePage = Boolean(
      document.querySelector(".vl-game-layout, #dl-form, #data-crc"),
    );
    if (isGamePage) {
      const candidateTables = Array.from(
        document.querySelectorAll("main table"),
      ).filter(function (t) {
        return (
          t.getAttribute("border") !== "1" &&
          !t.closest(
            ".vl-table-card, #reviewDiv, .vl-vault-home-grid, .vl-panel-grid, .vl-regrid",
          )
        );
      });

      candidateTables.forEach(function (table) {
        Array.from(table.rows || []).forEach(function (row) {
          const cells = row.cells;
          if (!cells || cells.length < 2) {
            return;
          }

          let labelIdx = -1;
          for (let i = 0; i < Math.min(2, cells.length - 1); i++) {
            const lbl = String(cells[i].textContent || "")
              .replace(/[\s\u00a0:]+/g, "")
              .toLowerCase();
            if (/^(graphics|sound|gameplay|overall)$/.test(lbl)) {
              labelIdx = i;
              break;
            }
          }
          if (labelIdx === -1) {
            return;
          }

          for (let c = labelIdx + 1; c < cells.length; c++) {
            const valCell = cells[c];
            if (valCell.querySelector(".vl-score-badge")) {
              return;
            }
            if (/\b0\s*votes?\b/i.test(valCell.textContent || "")) {
              return;
            }
            const walker = document.createTreeWalker(
              valCell,
              NodeFilter.SHOW_TEXT,
            );
            let targetNode = null;
            let match = null;
            let node;
            while ((node = walker.nextNode())) {
              if (
                node.parentElement &&
                /^(SCRIPT|STYLE)$/i.test(node.parentElement.tagName)
              ) {
                continue;
              }
              const text = String(node.textContent || "");
              if (!/\d/.test(text)) {
                continue;
              }
              const m = /^([\s\u00a0]*)(\d{1,2}(?:\.\d{1,2})?)([\s\S]*)$/.exec(
                text,
              );
              if (!m) {
                continue;
              }
              const num = parseFloat(m[2]);
              if (Number.isFinite(num) && num > 0 && num <= 10) {
                targetNode = node;
                match = m;
                break;
              }
            }
            if (!targetNode || !match) {
              continue;
            }
            const frag = document.createDocumentFragment();
            frag.appendChild(createScoreBadge(match[2]));
            const rest = match[3].trim();
            if (rest) {
              const votes = document.createElement("span");
              votes.className = "vl-votes";
              votes.textContent = rest;
              frag.appendChild(votes);
            }
            targetNode.parentNode.replaceChild(frag, targetNode);

            Array.from(valCell.childNodes).forEach(function (n) {
              if (
                n.nodeType === Node.TEXT_NODE &&
                /^\s*\(\d+\s*votes?\)\s*$/i.test(n.textContent || "")
              ) {
                const votes = document.createElement("span");
                votes.className = "vl-votes";
                votes.textContent = n.textContent.trim();
                valCell.replaceChild(votes, n);
              }
            });
            break;
          }
        });
      });
    }

    // 2. Vault system rating leaderboard cards (Overall Rating, Graphics, Sound, Gameplay)
    document
      .querySelectorAll(".vl-table-card > table.rounded")
      .forEach(function (table) {
        const cap = table.querySelector(":scope > caption");
        const capText = cap ? cap.textContent.trim().toLowerCase() : "";
        if (!/^(overall rating|graphics|sound|gameplay)$/.test(capText)) {
          return;
        }
        table.querySelectorAll("tbody > tr").forEach(function (row) {
          const lastCell =
            row.cells && row.cells.length >= 2
              ? row.cells[row.cells.length - 1]
              : null;
          if (!lastCell || lastCell.querySelector(".vl-score-badge")) {
            return;
          }
          const txt = String(lastCell.textContent || "").trim();
          if (!/^\d{1,2}(?:\.\d{1,2})?$/.test(txt)) {
            return;
          }
          const num = parseFloat(txt);
          if (!Number.isFinite(num) || num <= 0 || num > 10) {
            return;
          }
          lastCell.textContent = "";
          lastCell.appendChild(createScoreBadge(txt));
        });
      });
  }

  function enhanceHashRows() {
    const hashIds = ["data-crc", "data-md5", "data-sha1"];

    if (AUTO_EXPAND_HASHES) {
      document.querySelectorAll("tr.goodHash").forEach(function (row) {
        row.style.removeProperty("display");
      });
      const toggle = document.querySelector('[onclick*="toggleHashData"]');
      if (toggle) {
        toggle.textContent = "⏶";
      }
    }

    for (const id of hashIds) {
      const hashSpan = document.getElementById(id);
      if (!hashSpan || hashSpan.closest(".vc-hash-wrap")) {
        continue;
      }

      const td = hashSpan.closest("td");
      if (!td) {
        continue;
      }

      td.classList.remove("ellipsis");
      hashSpan.classList.add("vc-hash-text");

      const toggleEl =
        id === "data-crc"
          ? td.querySelector('[onclick*="toggleHashData"]')
          : null;

      const wrap = document.createElement("div");
      wrap.className = "vc-hash-wrap";

      const actions = document.createElement("div");
      actions.className = "vc-hash-actions";
      actions.appendChild(createCopyButton(hashSpan));
      if (toggleEl) {
        actions.appendChild(toggleEl);
      }

      wrap.appendChild(hashSpan);
      wrap.appendChild(actions);

      const popup = td.querySelector("#hashPopup");
      td.textContent = "";
      if (popup) {
        td.appendChild(popup);
      }
      td.appendChild(wrap);
    }
  }

  function simplifyInnerHeader() {
    const mode = String(HIDE_ALPHA_MENU || "none").toLowerCase();
    if (mode === "none") {
      return;
    }
    const path = String(window.location.pathname || "").toLowerCase();
    const isGamePage = Boolean(
      document.querySelector(".vl-game-layout, #dl-form, #data-crc"),
    );
    const shouldHide =
      mode === "all" ||
      (mode === "vault" && path.startsWith("/vault")) ||
      (mode === "game" && isGamePage);

    if (!shouldHide) {
      return;
    }

    const vaultMenu = document.getElementById("vaultMenu");
    if (!vaultMenu || vaultMenu.dataset.vlSimplified === "1") {
      return;
    }
    vaultMenu.dataset.vlSimplified = "1";

    const badge = document.querySelector(".innerMenu .vl-system-badge");
    const badgeLink = badge ? badge.closest("a") : null;
    if (badgeLink) {
      const subRow = document.createElement("div");
      subRow.className = "vl-inner-subbadge";
      subRow.appendChild(badgeLink);
      vaultMenu.after(subRow);
    }
    vaultMenu.classList.add("vl-hidden-alpha");
  }

  function enhanceEmptyManualPage() {
    const path = String(window.location.pathname || "");
    if (
      !/^\/manual\/[a-z0-9-]+\/?$/i.test(path) ||
      /^\/manual\/\d+\/?$/i.test(path) ||
      window.location.search
    ) {
      return;
    }
    const main = document.querySelector("main.mainContent");
    if (!main || main.querySelector(".vl-empty-state")) {
      return;
    }
    const hasTable = Boolean(main.querySelector("table"));
    const note = document.createElement("p");
    note.className = "vl-empty-state";
    note.textContent = hasTable
      ? "Showing recent additions — pick a letter above or use the search box to browse all manuals for this system."
      : "No recent manual additions for this system — pick a letter above or use the search box to browse manuals.";
    main.appendChild(note);
  }

  function initDom() {
    injectThemeStyles();
    replaceLegacyBanners();
    enhanceCaptionedTables();
    enhanceScatteredText();
    enhanceVaultHome();
    enhanceGamePageLayout();
    enhancePanelGroups();
    enhanceVaultRegrid();
    cleanSpacerRows();
    enhanceHashRows();
    enhanceRatingColors();
    simplifyInnerHeader();
    enhanceEmptyManualPage();
  }

  injectThemeStyles();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDom, { once: true });
  } else {
    initDom();
  }

  window.addEventListener(
    "load",
    function () {
      replaceLegacyBanners();
      enhanceRatingColors();
    },
    { once: true },
  );
})();
