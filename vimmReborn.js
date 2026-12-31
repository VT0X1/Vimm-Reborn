// ==UserScript==
// @name         Vimm's Lair Reborn — Dark Crimson Theme
// @namespace    https://github.com/VT0X1/Vimm-Reborn
// @version      1.1.1
// @description  A modern dark remake of Vimm's Lair with a balanced 2-column game layout, tiered info/ratings/download cards, dynamic format extension sync, labeled region flags, copyable serials/hashes, crimson styling, and ambient backdrop.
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
    --bg-elevated: #14101d;
    --bg-card-hi:  #191324;
    --bg-well:     rgba(6, 5, 12, 0.56);
    --bg-hover:    #231320;
    --border-col:  rgba(255, 255, 255, 0.08);
    --border-soft: rgba(255, 255, 255, 0.055);
    --border-hi:   rgba(255, 255, 255, 0.13);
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
    margin: 0 auto 14px auto !important;
    width: auto !important;
    max-width: 100% !important;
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

/* ---------- Game details layout: centered text cards, title screen, media gallery ---------- */
.vl-game-layout {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) !important;
    grid-template-rows: auto auto auto !important;
    gap: 18px !important;
    align-items: start !important;
    justify-items: center !important;
    width: min(100%, 1040px) !important;
    max-width: 1040px !important;
    margin: 4px auto 0 !important;
    box-sizing: border-box !important;
}

.vl-game-details-col {
    grid-column: 1 !important;
    grid-row: 1 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 14px !important;
    width: min(100%, 760px) !important;
    min-width: 0 !important;
    max-width: 760px !important;
    margin: 0 auto !important;
    align-self: start !important;
    box-sizing: border-box !important;
}

.vl-game-layout.vl-no-media .vl-game-details-col {
    grid-column: 1 !important;
}

/* Media gallery sits below the title-screen viewer, centered, in order:
   Box Art -> Manual -> Cartridge/CD -> additional artwork. */
.vl-game-media-col {
    grid-column: 1 !important;
    grid-row: 3 !important;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: wrap !important;
    align-items: stretch !important;
    justify-content: center !important;
    gap: 14px !important;
    width: 100% !important;
    max-width: 1040px !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    align-self: start !important;
    box-sizing: border-box !important;
}

.vl-game-media-col > .vl-media-tile {
    flex: 0 1 220px !important;
    width: 220px !important;
    max-width: 100% !important;
    min-height: 0 !important;
}

.vl-media-tile {
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    justify-content: space-between !important;
    gap: 8px !important;
    min-width: 0 !important;
    min-height: 0 !important;
    width: 100% !important;
    padding: 12px !important;
    box-sizing: border-box !important;
    background: linear-gradient(160deg, rgba(24, 18, 33, 0.94), rgba(14, 11, 22, 0.94)) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28) !important;
    overflow: hidden !important;
}

.vl-media-tile-body {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex: 1 1 auto !important;
    width: 100% !important;
    min-width: 0 !important;
    min-height: 0 !important;
    overflow: hidden !important;
}

.vl-media-tile img {
    display: block !important;
    width: auto !important;
    height: auto !important;
    max-width: 100% !important;
    max-height: 235px !important;
    object-fit: contain !important;
    border-radius: 6px !important;
    box-shadow: 0 5px 18px rgba(0, 0, 0, 0.28) !important;
}

.vl-game-media-col .vl-tile-box img {
    max-height: 270px !important;
}

.vl-tile-disc img,
.vl-tile-cartridge img {
    box-shadow: none !important;
    filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.45)) !important;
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

.vl-media-label {
    display: block !important;
    flex: 0 0 auto !important;
    margin: 0 !important;
    padding-top: 2px !important;
    text-align: center !important;
    color: var(--text-label) !important;
    font-size: 0.78em !important;
    font-weight: 600 !important;
    text-transform: none !important;
    letter-spacing: 0.02em !important;
    line-height: 1.25 !important;
}

/* Tiered right-column cards */
.vl-game-card {
    background: var(--bg-elevated) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: var(--radius) !important;
    padding: 16px 18px !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28) !important;
    box-sizing: border-box !important;
    width: 100% !important;
    min-width: 0 !important;
}

.vl-card-download {
    background: var(--bg-card-hi) !important;
    border-color: var(--border-hi) !important;
    box-shadow:
        0 12px 32px rgba(0, 0, 0, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;
}

.vl-game-hero-header {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 6px !important;
    margin-bottom: 14px !important;
}

.vl-platform-badge {
    display: inline-flex !important;
    align-items: center !important;
    padding: 3px 10px !important;
    border-radius: 999px !important;
    background: rgba(244, 140, 6, 0.12) !important;
    border: 1px solid rgba(244, 140, 6, 0.28) !important;
    color: var(--p-gold) !important;
    font-family: var(--font-sans) !important;
    font-size: 0.72em !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.09em !important;
    line-height: 1.3 !important;
    margin: 0 !important;
}

.vl-platform-badge a {
    color: var(--p-gold) !important;
    text-decoration: none !important;
}

.vl-game-title {
    margin: 0 !important;
    font-family: var(--font-sans) !important;
    font-size: clamp(1.35rem, 2.2vw, 1.75rem) !important;
    font-weight: 750 !important;
    line-height: 1.2 !important;
    letter-spacing: -0.02em !important;
    color: var(--text-main) !important;
    text-align: left !important;
    width: 100% !important;
}

.vl-game-title-text {
    display: block !important;
}

.vl-meta-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 11px 16px !important;
    padding-top: 13px !important;
    border-top: 1px solid var(--border-soft) !important;
}

.vl-meta-item {
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
    min-width: 0 !important;
}

.vl-meta-item.vl-meta-full {
    grid-column: 1 / -1 !important;
}

.vl-meta-label {
    font-family: var(--font-sans) !important;
    font-size: 0.74em !important;
    font-weight: 600 !important;
    color: var(--text-label) !important;
    letter-spacing: 0.02em !important;
    line-height: 1.2 !important;
}

.vl-meta-value {
    font-family: var(--font-sans) !important;
    font-size: 0.93em !important;
    font-weight: 500 !important;
    color: var(--text-main) !important;
    line-height: 1.4 !important;
    min-width: 0 !important;
}

.vl-region-list {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 6px !important;
}

.vl-region-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 3px 8px !important;
    border-radius: 6px !important;
    background: rgba(255, 255, 255, 0.045) !important;
    border: 1px solid var(--border-col) !important;
    font-family: var(--font-sans) !important;
    font-size: 0.84em !important;
    font-weight: 550 !important;
    color: var(--text-main) !important;
    line-height: 1.25 !important;
}

.vl-region-pill img.flag {
    display: block !important;
    width: auto !important;
    height: 12px !important;
    border-radius: 2px !important;
}

#serials.vl-serial-list {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 6px !important;
    font-family: var(--font-mono) !important;
    font-size: 1em !important;
}

.vl-serial-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 3px 8px !important;
    border-radius: 6px !important;
    background: var(--bg-well) !important;
    border: 1px solid var(--border-col) !important;
    font-family: var(--font-mono) !important;
    font-size: 0.84em !important;
    font-weight: 500 !important;
    color: var(--text-main) !important;
    line-height: 1.35 !important;
}

.vl-serial-code {
    user-select: all !important;
    letter-spacing: 0.02em !important;
}

.vl-serial-copy {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 2px !important;
    margin: 0 !important;
    border: none !important;
    border-radius: 4px !important;
    background: transparent !important;
    color: var(--text-dim) !important;
    box-shadow: none !important;
    cursor: pointer !important;
    line-height: 1 !important;
}

.vl-serial-copy:hover {
    color: var(--p-gold) !important;
    background: rgba(255, 255, 255, 0.06) !important;
}

.vl-serial-copy.vc-copied {
    color: var(--success) !important;
}

/* Card 2: Community Ratings bar */
.vl-card-subheader {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
}

.vl-card-eyebrow {
    font-family: var(--font-sans) !important;
    font-size: 0.76em !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.08em !important;
    color: var(--text-label) !important;
}

.vl-rate-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 4px 11px !important;
    border-radius: 999px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.8em !important;
    font-weight: 600 !important;
    color: var(--p-gold) !important;
    background: rgba(244, 140, 6, 0.12) !important;
    border: 1px solid rgba(244, 140, 6, 0.28) !important;
    text-decoration: none !important;
    line-height: 1.3 !important;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease !important;
}

.vl-rate-pill:hover {
    background: rgba(244, 140, 6, 0.22) !important;
    border-color: rgba(255, 186, 8, 0.52) !important;
    color: #ffe08a !important;
    text-decoration: none !important;
}

.vl-ratings-bar {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(150px, 1.4fr) !important;
    gap: 10px !important;
    align-items: stretch !important;
}

.vl-ratings-bar.vl-ratings-single {
    grid-template-columns: minmax(0, 1fr) !important;
}

.vl-rating-stat {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    padding: 10px 8px !important;
    border-radius: 9px !important;
    background: var(--bg-well) !important;
    border: 1px solid var(--border-soft) !important;
    text-align: center !important;
    min-width: 0 !important;
}

.vl-rating-stat.vl-rating-overall {
    background: linear-gradient(155deg, rgba(244, 140, 6, 0.09), rgba(20, 16, 29, 0.72)) !important;
    border-color: rgba(244, 140, 6, 0.24) !important;
    padding: 10px 12px !important;
}

.vl-rating-stat-label {
    font-family: var(--font-sans) !important;
    font-size: 0.74em !important;
    font-weight: 600 !important;
    color: var(--text-label) !important;
    line-height: 1.2 !important;
}

.vl-rating-overall .vl-score-badge {
    font-size: 1.02em !important;
    padding: 2px 10px !important;
}

.vl-rating-votes {
    font-family: var(--font-sans) !important;
    font-size: 0.74em !important;
    font-weight: 500 !important;
    color: var(--text-label) !important;
    line-height: 1.2 !important;
}

.vl-score-unrated {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 38px !important;
    padding: 1px 7px !important;
    border-radius: 5px !important;
    border: 1px solid var(--border-col) !important;
    background: rgba(255, 255, 255, 0.03) !important;
    color: var(--text-dim) !important;
    font-family: var(--font-mono) !important;
    font-size: 0.86em !important;
    font-weight: 600 !important;
}

/* Card 3: Download & File Info */
.vl-filename-box {
    padding: 9px 12px !important;
    border-radius: 8px !important;
    background: var(--bg-well) !important;
    border: 1px solid var(--border-soft) !important;
    font-family: var(--font-mono) !important;
    font-size: 0.83em !important;
    font-weight: 500 !important;
    font-style: normal !important;
    color: var(--text-main) !important;
    line-height: 1.45 !important;
    word-break: break-word !important;
    overflow-wrap: anywhere !important;
    margin-bottom: 12px !important;
    user-select: all !important;
}

.vl-filename-box td {
    display: block !important;
    padding: 0 !important;
    font-style: normal !important;
}

.vl-filename-text {
    display: block !important;
    white-space: pre-wrap !important;
    word-break: break-word !important;
    overflow-wrap: anywhere !important;
}

.vl-filename-box b,
.vl-filename-box i,
.vl-filename-box strong,
.vl-filename-box em {
    font-family: var(--font-mono) !important;
    font-style: normal !important;
    font-weight: 500 !important;
    font-size: inherit !important;
    color: inherit !important;
}

.vl-dl-options-grid {
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)) !important;
    gap: 10px 14px !important;
    margin-bottom: 12px !important;
    align-items: end !important;
}

.vl-dl-field {
    display: flex !important;
    flex-direction: column !important;
    gap: 5px !important;
    min-width: 0 !important;
}

.vl-dl-field-label {
    font-family: var(--font-sans) !important;
    font-size: 0.74em !important;
    font-weight: 600 !important;
    color: var(--text-label) !important;
    line-height: 1.2 !important;
}

.vl-dl-field-value {
    display: flex !important;
    align-items: center !important;
    min-height: 34px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.92em !important;
    font-weight: 500 !important;
    color: var(--text-main) !important;
}

.vl-format-control {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    flex-wrap: wrap !important;
}

.vl-dl-field select {
    height: 34px !important;
    padding: 4px 10px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.88em !important;
    background: var(--bg-well) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: 7px !important;
}

.vl-btn-key {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    height: 34px !important;
    padding: 0 11px !important;
    box-sizing: border-box !important;
    border-radius: 7px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.82em !important;
    font-weight: 600 !important;
    color: var(--p-gold) !important;
    background: rgba(244, 140, 6, 0.1) !important;
    border: 1px solid rgba(244, 140, 6, 0.28) !important;
    text-decoration: none !important;
    white-space: nowrap !important;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease !important;
}

.vl-btn-key:hover {
    background: rgba(244, 140, 6, 0.2) !important;
    border-color: rgba(255, 186, 8, 0.5) !important;
    color: #ffe08a !important;
    text-decoration: none !important;
}

.vl-hashes-box {
    border-radius: 9px !important;
    background: var(--bg-well) !important;
    border: 1px solid var(--border-soft) !important;
    padding: 4px 10px !important;
    margin-bottom: 14px !important;
}

.vl-hash-table {
    width: 100% !important;
    border-collapse: collapse !important;
}

.vl-hash-table td {
    padding: 7px 4px !important;
    border-bottom: 1px solid var(--border-soft) !important;
    vertical-align: middle !important;
}

.vl-hash-table tr:last-child td {
    border-bottom: none !important;
}

.vl-hash-table td:first-child {
    width: 68px !important;
    white-space: nowrap !important;
    font-family: var(--font-sans) !important;
    font-size: 0.76em !important;
    font-weight: 600 !important;
    color: var(--text-label) !important;
}

.vl-hash-toggle-btn {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    border-radius: 5px !important;
    font-family: var(--font-sans) !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    line-height: 1.4 !important;
    color: var(--text-muted) !important;
    background: rgba(255, 255, 255, 0.045) !important;
    border: 1px solid var(--border-col) !important;
    cursor: pointer !important;
    white-space: nowrap !important;
    user-select: none !important;
    transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease !important;
}

.vl-hash-toggle-btn:hover {
    color: var(--p-gold) !important;
    border-color: rgba(244, 140, 6, 0.45) !important;
    background: rgba(244, 140, 6, 0.12) !important;
}

.vl-dl-cta-area {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    width: 100% !important;
}

.vl-dl-cta-area #dl-form {
    width: 100% !important;
    margin: 0 !important;
}

.vl-dl-notice {
    padding: 10px 12px !important;
    border-radius: 8px !important;
    background: rgba(208, 0, 0, 0.1) !important;
    border: 1px solid rgba(208, 0, 0, 0.28) !important;
    color: var(--text-muted) !important;
    font-size: 0.88em !important;
    text-align: center !important;
}

.vl-sr-hidden {
    display: none !important;
}

/* Title screen viewer, centered directly below the text cards */
.vl-game-bottom-media {
    grid-column: 1 !important;
    grid-row: 2 !important;
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)) !important;
    align-items: stretch !important;
    justify-content: center !important;
    gap: 14px !important;
    width: min(100%, 760px) !important;
    max-width: 760px !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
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

.vl-table-card.centered,
main > .vl-table-card {
    margin-left: auto !important;
    margin-right: auto !important;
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

#reviewDiv {
    width: min(100%, 800px) !important;
    max-width: 800px !important;
    margin: 0 auto !important;
}

#reviewDiv table.mainContent.rounded {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 auto 12px !important;
}

#reviewDiv table.mainContent.rounded tr:first-child td {
    background: rgba(55, 6, 23, 0.35) !important;
    color: var(--text-muted) !important;
    font-size: 0.9em !important;
    text-align: center !important;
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
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    font-family: var(--font-sans) !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    line-height: 1.4 !important;
    color: var(--text-muted) !important;
    background: rgba(255, 255, 255, 0.045) !important;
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

/* Primary high-contrast Download CTA */
#dl-form button,
#dl-form input[type="submit"],
.vl-btn-download,
.vl-btn-download-primary {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    width: 100% !important;
    background: linear-gradient(180deg, #34d399 0%, #10b981 100%) !important;
    color: #041b11 !important;
    border: 1px solid rgba(167, 243, 208, 0.55) !important;
    border-radius: 9px !important;
    padding: 11px 18px !important;
    min-width: 140px !important;
    font-family: var(--font-sans) !important;
    font-size: 0.98em !important;
    font-weight: 750 !important;
    letter-spacing: 0.01em !important;
    box-shadow:
        0 4px 16px rgba(16, 185, 129, 0.28),
        inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
    transition: transform 0.14s ease, box-shadow 0.14s ease, background 0.14s ease !important;
}

#dl-form button:hover,
#dl-form input[type="submit"]:hover,
.vl-btn-download:hover,
.vl-btn-download-primary:hover {
    background: linear-gradient(180deg, #4ade80 0%, #16a34a 100%) !important;
    border-color: rgba(187, 247, 208, 0.78) !important;
    color: #02140c !important;
    transform: translateY(-1px) !important;
    box-shadow:
        0 8px 22px rgba(16, 185, 129, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.42) !important;
}

.vl-dl-btn-sep {
    opacity: 0.55 !important;
    font-weight: 600 !important;
}

.vl-dl-btn-size {
    font-weight: 650 !important;
    font-variant-numeric: tabular-nums !important;
}

/* Secondary Play Online button */
.vl-btn-play,
.vl-btn-play-secondary {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    width: 100% !important;
    background: rgba(255, 255, 255, 0.045) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--border-col) !important;
    border-radius: 9px !important;
    padding: 9px 16px !important;
    min-width: 126px !important;
    font-family: var(--font-sans) !important;
    font-weight: 600 !important;
    box-shadow: none !important;
}

.vl-btn-play:hover,
.vl-btn-play-secondary:hover {
    background: rgba(140, 200, 255, 0.12) !important;
    border-color: rgba(140, 200, 255, 0.42) !important;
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
        gap: 16px !important;
    }
}

@media (max-width: 780px) {
    .vl-game-layout {
        grid-template-columns: minmax(0, 1fr) !important;
        grid-template-rows: auto auto auto !important;
        gap: 14px !important;
    }

    .vl-game-details-col {
        grid-column: 1 !important;
        grid-row: 1 !important;
    }

    .vl-game-bottom-media {
        grid-column: 1 !important;
        grid-row: 2 !important;
    }

    .vl-game-media-col {
        grid-column: 1 !important;
        grid-row: 3 !important;
        max-width: none !important;
        margin: 0 auto !important;
    }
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

    .vl-ratings-bar {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }

    .vl-meta-grid {
        grid-template-columns: 1fr !important;
    }

    .vl-media-tile {
        padding: 10px !important;
    }

    .vl-media-tile img {
        max-height: 230px !important;
    }

    .vl-game-media-col > .vl-media-tile {
        flex-basis: 160px !important;
        width: 160px !important;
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
        'table[border="1"], .vl-game-layout, #reviewDiv, #hashPopup, dialog, nav#menu, nav#navbar',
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
      if (
        table.classList.contains("centered") ||
        table.parentElement === document.querySelector("main")
      ) {
        card.classList.add("centered");
      }

      if (table.style.width) {
        card.style.width = table.style.width;
      }
      if (table.style.maxWidth) {
        card.style.setProperty("max-width", table.style.maxWidth, "important");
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

  function createSvgIcon(width, height, defs) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("aria-hidden", "true");
    svg.style.flexShrink = "0";

    if (defs.fill) {
      svg.setAttribute("fill", defs.fill);
    } else {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", String(defs.strokeWidth || 2));
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
    }

    for (const item of defs.shapes || []) {
      const node = document.createElementNS(svgNS, item.tag);
      for (const [k, v] of Object.entries(item.attrs || {})) {
        node.setAttribute(k, String(v));
      }
      svg.appendChild(node);
    }
    return svg;
  }

  function createClipboardIcon() {
    return createSvgIcon(12, 12, {
      strokeWidth: 2,
      shapes: [
        { tag: "rect", attrs: { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 } },
        { tag: "path", attrs: { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" } },
      ],
    });
  }

  function createCheckIcon() {
    return createSvgIcon(12, 12, {
      strokeWidth: 2.5,
      shapes: [{ tag: "polyline", attrs: { points: "20 6 9 17 4 12" } }],
    });
  }

  function createDownloadIcon() {
    return createSvgIcon(16, 16, {
      strokeWidth: 2.4,
      shapes: [
        { tag: "path", attrs: { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" } },
        { tag: "polyline", attrs: { points: "7 10 12 15 17 10" } },
        { tag: "line", attrs: { x1: 12, y1: 15, x2: 12, y2: 3 } },
      ],
    });
  }

  function createKeyIcon() {
    return createSvgIcon(14, 14, {
      strokeWidth: 2,
      shapes: [
        { tag: "circle", attrs: { cx: 7.5, cy: 15.5, r: 4.5 } },
        { tag: "path", attrs: { d: "m21 2-9.6 9.6" } },
        { tag: "path", attrs: { d: "m15.5 7.5 3 3L22 7l-3-3" } },
      ],
    });
  }

  function createStarIcon() {
    return createSvgIcon(12, 12, {
      fill: "currentColor",
      shapes: [
        { tag: "path", attrs: { d: "M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" } },
      ],
    });
  }

  function createPlayIcon() {
    return createSvgIcon(14, 14, {
      fill: "currentColor",
      shapes: [{ tag: "polygon", attrs: { points: "6 3 20 12 6 21 6 3" } }],
    });
  }

  function decodeCanvasText(canvas) {
    const b64 = canvas ? String(canvas.getAttribute("data-v") || "") : "";
    if (!b64 || b64 === "null") {
      return "";
    }
    try {
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder().decode(bytes).trim();
    } catch (_) {
      try {
        return atob(b64).trim();
      } catch (__) {
        return "";
      }
    }
  }

  function readCanvasAwareText(node) {
    if (!node) return "";
    const text = String(node.textContent || "").trim();
    if (text) return text;
    const canvas = node.matches && node.matches("canvas")
      ? node
      : node.querySelector && node.querySelector("canvas[data-v]");
    return decodeCanvasText(canvas);
  }

  function getFlagLabel(img) {
    const raw = String(
      img.getAttribute("title") || img.getAttribute("alt") || "",
    ).trim();
    if (raw) {
      return raw;
    }
    const srcAttr = String(img.getAttribute("src") || "");
    const m = /\/([^/?#]+)\.[a-z0-9]+(?:[?#]|$)/i.exec(srcAttr);
    if (m) {
      try {
        return decodeURIComponent(m[1]).replace(/[_-]+/g, " ").trim();
      } catch (_) {
        return m[1].replace(/[_-]+/g, " ").trim();
      }
    }
    return "Region";
  }

  function enhanceSerialsElement(serialsEl) {
    if (!serialsEl || serialsEl.dataset.vlObserved === "1") {
      return;
    }
    serialsEl.dataset.vlObserved = "1";
    serialsEl.classList.add("vl-serial-list");

    let isFormatting = false;

    function formatSerials() {
      if (isFormatting) {
        return;
      }
      const rawHtml = String(serialsEl.innerHTML || "");
      const withBreaks = rawHtml
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<[^>]+>/g, " ");
      const tokens = withBreaks
        .split(/[\r\n,]+/)
        .map(function (s) {
          return s.replace(/\s+/g, " ").trim();
        })
        .filter(Boolean);

      if (!tokens.length) {
        return;
      }

      isFormatting = true;
      serialsEl.textContent = "";
      tokens.forEach(function (code) {
        const pill = document.createElement("span");
        pill.className = "vl-serial-pill";

        const codeSpan = document.createElement("span");
        codeSpan.className = "vl-serial-code";
        codeSpan.textContent = code;
        pill.appendChild(codeSpan);

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "vl-serial-copy";
        copyBtn.title = "Copy serial " + code;
        copyBtn.setAttribute("aria-label", "Copy serial " + code);
        copyBtn.appendChild(createClipboardIcon());
        copyBtn.addEventListener("click", function () {
          copyTextToClipboard(code)
            .then(function () {
              copyBtn.classList.add("vc-copied");
              copyBtn.textContent = "";
              copyBtn.appendChild(createCheckIcon());
              setTimeout(function () {
                copyBtn.classList.remove("vc-copied");
                copyBtn.textContent = "";
                copyBtn.appendChild(createClipboardIcon());
              }, 1200);
            })
            .catch(function (error) {
              console.warn("[vimms-reborn] Clipboard copy failed:", error);
            });
        });
        pill.appendChild(copyBtn);
        serialsEl.appendChild(pill);
      });
      isFormatting = false;
    }

    formatSerials();
    const obs = new MutationObserver(function () {
      if (isFormatting) {
        return;
      }
      // Our own DOM rebuild must not re-trigger the observer in a loop.
      obs.disconnect();
      formatSerials();
      obs.observe(serialsEl, { childList: true });
    });
    obs.observe(serialsEl, { childList: true });
  }

  function createHashToggleProxy(nativeToggle) {
    if (!nativeToggle) {
      return null;
    }

    nativeToggle.classList.add("vl-sr-hidden");

    const proxy = document.createElement("button");
    proxy.type = "button";
    proxy.className = "vl-hash-toggle-btn";
    proxy.title = "Show or hide MD5 and SHA-1 verification hashes";

    function isAnyHashVisible() {
      const rows = Array.from(document.querySelectorAll("tr.goodHash"));
      return rows.some(function (r) {
        if (r.style.display === "none") return false;
        if (r.style.display) return true;
        return window.getComputedStyle(r).display !== "none";
      });
    }

    function updateLabel() {
      const anyVisible = isAnyHashVisible();
      proxy.textContent = anyVisible ? "MD5 / SHA-1 \u25B4" : "MD5 / SHA-1 \u25BE";
      proxy.setAttribute("aria-expanded", anyVisible ? "true" : "false");
    }

    updateLabel();

    proxy.addEventListener("click", function () {
      const wasVisible = isAnyHashVisible();
      try {
        nativeToggle.click();
      } catch (_) {}
      setTimeout(function () {
        if (isAnyHashVisible() === wasVisible) {
          document.querySelectorAll("tr.goodHash").forEach(function (r) {
            r.style.display = wasVisible ? "none" : "table-row";
          });
        }
        updateLabel();
      }, 0);
    });

    return proxy;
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

    const mainRoot = detailsTable.closest("main") || document.querySelector("main");

    // 1. Collect page-level platform badge & game title sitting above layoutRow
    let platformEl = null;
    let titleEl = null;
    if (mainRoot) {
      const sec = mainRoot.querySelector(".sectionTitle");
      if (
        sec &&
        !layoutRow.contains(sec) &&
        (layoutRow.compareDocumentPosition(sec) & Node.DOCUMENT_POSITION_PRECEDING)
      ) {
        platformEl = sec;
      }
      const h2 = mainRoot.querySelector("h2:not(#reviews)");
      if (
        h2 &&
        !layoutRow.contains(h2) &&
        (layoutRow.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_PRECEDING)
      ) {
        titleEl = h2;
      }
    }

    // 2. Collect all media assets from sibling columns & manual scan inside detailsCol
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
      /^(?:box|box art|cover|front cover|back cover|disc|disk|cd|dvd|cartridge|cart|manual|screenshots?|title screen|main menu|gameplay|artwork|label)$/i;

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

    function standardizeMediaLabel(rawLabel, type, fallbackIndex) {
      const clean = String(rawLabel || "")
        .replace(/[_-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const lower = clean.toLowerCase();
      if (type === "box" && (!clean || /^(box|cover|box art|front cover)$/i.test(lower))) {
        return "Box Art";
      }
      if (type === "disc" && (!clean || /^(disc|disk|cd|dvd|label)$/i.test(lower))) {
        return "Disc";
      }
      if (type === "cartridge" && (!clean || /^(cart|cartridge)$/i.test(lower))) {
        return "Cartridge";
      }
      if (type === "manual" && (!clean || /^manual$/i.test(lower))) {
        return "Manual";
      }
      if (type === "screen" && (!clean || /^(screen|screenshots?|main menu|title screen)$/i.test(lower))) {
        return "Title Screen";
      }
      if (clean && !/^image$/i.test(clean)) {
        return clean.replace(/\b\w/g, function (c) {
          return c.toUpperCase();
        });
      }
      const defaults = {
        box: "Box Art",
        manual: "Manual",
        disc: "Disc",
        cartridge: "Cartridge",
        screen: "Title Screen",
        artwork:
          fallbackIndex === 0
            ? "Artwork"
            : `Artwork ${fallbackIndex + 1}`,
      };
      return defaults[type] || "Artwork";
    }

    function inferAssetLabel(img, type, fallbackIndex, adjacent) {
      if (adjacent) {
        return standardizeMediaLabel(adjacent, type, fallbackIndex);
      }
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
      return standardizeMediaLabel(fromParam || alt, type, fallbackIndex);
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
        anchor.parentElement.tagName === "DIV" &&
        !anchor.parentElement.contains(detailsTable)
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
      const adj = adjacentLabel(block);
      const type = inferAssetType(img, adj, index);
      const label = inferAssetLabel(img, type, index, adj);
      const tile = makeMediaTile(block, label, type);
      mediaTiles.push({ tile: tile, type: type, index: index });
    });

    // Vimm also places disc/cartridge artwork (and sometimes a manual scan)
    // inside the information column, directly below the details table.
    // Collect those assets before the old table column is cleared.
    const detailsAssetImages = Array.from(detailsCol.querySelectorAll("img")).filter(
      function (img) {
        if (detailsTable.contains(img)) return false;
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
        const anchor = img.closest("a");
        const hasMediaWrapper = Boolean(
          img.closest('table[border="1"], figure, .centered') ||
            (anchor &&
              anchor.parentElement &&
              anchor.parentElement.tagName === "DIV"),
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
        return knownAsset || hasMediaWrapper || (width >= 72 && height >= 72);
      },
    );
    detailsAssetImages.forEach(function (img) {
      const block = mediaBlockForImage(img);
      if (
        !block ||
        block === layoutRow ||
        block === detailsCol ||
        block === detailsTable ||
        block.contains(detailsTable) ||
        usedBlocks.has(block)
      ) {
        return;
      }
      usedBlocks.add(block);
      const adj = adjacentLabel(block);
      const idx = mediaTiles.length;
      const type = inferAssetType(img, adj, idx);
      const label = inferAssetLabel(img, type, idx, adj);
      mediaTiles.push({
        tile: makeMediaTile(block, label, type),
        type: type,
        index: idx,
      });
    });

    // Some games place a scanned manual link inside the details table itself.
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

    // Build one centered gallery below the title-screen section, ordered
    // left to right: Box Art -> Manual -> Cartridge/CD -> additional artwork.
    const mediaGroupOrder = function (type) {
      if (type === "box") return 0;
      if (type === "manual") return 1;
      if (type === "cartridge" || type === "disc") return 2;
      return 3;
    };
    const orderedMedia = mediaTiles.slice().sort(function (a, b) {
      return (
        mediaGroupOrder(a.type) - mediaGroupOrder(b.type) ||
        a.index - b.index
      );
    });

    const mediaCol = document.createElement("div");
    mediaCol.className = "vl-game-media-col";
    orderedMedia.forEach(function (item, idx) {
      item.tile.classList.add(
        mediaGroupOrder(item.type) === 0 && idx === 0
          ? "vl-tile-primary"
          : "vl-tile-secondary",
      );
      mediaCol.appendChild(item.tile);
    });

    // Remove old source columns after moving their media blocks
    sourceCols.forEach(function (sourceCol) {
      if (sourceCol.parentElement === layoutRow) {
        sourceCol.remove();
      }
    });

    if (screenForm) {
      // The original viewer form carries its own text caption; hide it so the
      // standardized tile caption is the only label shown.
      Array.from(
        screenForm.querySelectorAll(":scope > div, :scope > span, :scope > p"),
      ).forEach(function (labelNode) {
        if (
          !labelNode.querySelector("input, button, a, img, table, select") &&
          /^(?:title screen|main menu|screenshots?)$/i.test(
            String(labelNode.textContent || "").trim(),
          )
        ) {
          labelNode.style.display = "none";
        }
      });
      const screenTile = makeMediaTile(screenForm, "Title Screen", "screen");
      const bottomMedia = document.createElement("div");
      bottomMedia.className = "vl-game-bottom-media";
      bottomMedia.appendChild(screenTile);
      layoutRow.appendChild(bottomMedia);
    }

    if (orderedMedia.length) {
      layoutRow.appendChild(mediaCol);
    } else if (!screenForm) {
      layoutRow.classList.add("vl-no-media");
    }

    // 3. Parse detailsTable rows into 3 structured buckets
    const metaRows = [];
    const ratingRows = [];
    const hashRows = [];
    let filenameNode = null;
    let formatCell = null;
    let versionCell = null;
    let verifiedCell = null;
    let dlRowEl = null;
    let playControlEl = null;
    const noticeNodes = [];

    const tableRows = Array.from(
      detailsTable.querySelectorAll(":scope > tbody > tr, :scope > tr"),
    );

    tableRows.forEach(function (row) {
      const cells = Array.from(row.cells || []);
      if (!cells.length) return;

      let rowText = String(row.textContent || "")
        .replace(/[\s\u00a0]+/g, " ")
        .trim();
      if (!rowText) {
        const canvasNode = row.querySelector("canvas[data-v]");
        if (canvasNode) {
          rowText = decodeCanvasText(canvasNode)
            .replace(/[\s\u00a0]+/g, " ")
            .trim();
        }
      }

      if (
        !row.id &&
        !row.querySelector("img, input, button, select, form, a, [id]") &&
        !rowText
      ) {
        return;
      }

      if (row.id === "dl-row" || row.querySelector("#dl-form")) {
        dlRowEl =
          row.id === "dl-row"
            ? row
            : row.querySelector("#dl-row") || row;
        return;
      }

      // Check Play Online row or button
      const rowBtns = Array.from(
        row.querySelectorAll('button, input[type="submit"], input[type="button"]'),
      );
      const playBtn = rowBtns.find(function (btn) {
        const lbl = String(
          btn.tagName === "INPUT" ? btn.value : btn.textContent || "",
        ).trim();
        return /^play\s*online$/i.test(lbl);
      });
      if (playBtn) {
        playControlEl = playBtn.closest("form") || playBtn;
        return;
      }

      if (row.id === "upload-row") {
        return;
      }

      if (
        row.classList.contains("goodHash") ||
        row.querySelector("#data-crc, #data-md5, #data-sha1")
      ) {
        hashRows.push(row);
        return;
      }

      // Check single-cell or colspan rows (Filename or DMCA notice)
      const isSingleSpan =
        cells.length === 1 ||
        (cells.length >= 1 && Number(cells[0].colSpan || 1) >= 2);
      if (isSingleSpan) {
        if (
          /unavailable|removed|dmca|request of|cannot be downloaded/i.test(rowText)
        ) {
          noticeNodes.push(cells[0]);
          return;
        }
        if (
          !filenameNode &&
          rowText &&
          !row.querySelector("form, select, button, input, table")
        ) {
          filenameNode =
            cells[0].querySelector("b, i, strong, em") || cells[0];
          if (cells[0] !== filenameNode && cells[0].id && !filenameNode.id) {
            filenameNode.id = cells[0].id;
            cells[0].removeAttribute("id");
          }
          return;
        }
        return;
      }

      // Labeled 2+ cell rows
      let labelIdx = -1;
      for (let i = 0; i < cells.length - 1; i++) {
        const t = String(cells[i].textContent || "")
          .replace(/[\s\u00a0:]+/g, " ")
          .trim();
        if (t) {
          labelIdx = i;
          break;
        }
      }

      if (labelIdx === -1) {
        return;
      }

      const rawLabel = String(cells[labelIdx].textContent || "")
        .replace(/[\s\u00a0:]+/g, " ")
        .trim();
      const key = rawLabel.toLowerCase();
      const valueCells = cells.slice(labelIdx + 1);

      if (/^(graphics|sound|gameplay|overall|rating)$/.test(key)) {
        ratingRows.push({
          key: key === "rating" ? "overall" : key,
          label: key === "rating" ? "Overall" : rawLabel,
          valueCells: valueCells,
        });
        return;
      }
      if (key === "format") {
        formatCell = valueCells[valueCells.length - 1] || valueCells[0];
        return;
      }
      if (key === "version") {
        versionCell = valueCells[valueCells.length - 1] || valueCells[0];
        return;
      }
      if (key === "verified") {
        verifiedCell = valueCells[valueCells.length - 1] || valueCells[0];
        return;
      }
      if (/^(crc-?32|md5|sha-?1)$/.test(key)) {
        hashRows.push(row);
        return;
      }
      if (key === "manual") {
        const hasRealLink = valueCells.some(function (c) {
          return Boolean(c.querySelector("a"));
        });
        if (!hasRealLink) return;
      }

      metaRows.push({ key: key, label: rawLabel, valueCells: valueCells });
    });

    // Clear stray non-card leftovers in detailsCol (e.g., orphan "Manual" label) while keeping scripts/hidden inputs
    const preservedExtras = Array.from(detailsCol.children).filter(function (ch) {
      if (ch === detailsTable) return false;
      if (/^(SCRIPT|STYLE|DIALOG)$/.test(ch.tagName)) return true;
      if (ch.tagName === "INPUT" && ch.type === "hidden") return true;
      return false;
    });
    detailsCol.textContent = "";
    preservedExtras.forEach(function (el) {
      detailsCol.appendChild(el);
    });

    // 4. Build Card 1: Header & Metadata
    const cardHeader = document.createElement("section");
    cardHeader.className = "vl-game-card vl-card-header";

    if (platformEl || titleEl) {
      const heroHeader = document.createElement("div");
      heroHeader.className = "vl-game-hero-header";
      if (platformEl) {
        platformEl.className = "vl-platform-badge";
        heroHeader.appendChild(platformEl);
      }
      if (titleEl) {
        titleEl.classList.add("vl-game-title");
        const titleCanvas = titleEl.querySelector("canvas[data-v]");
        if (titleCanvas && !String(titleEl.textContent || "").trim()) {
          const decodedTitle = decodeCanvasText(titleCanvas);
          if (decodedTitle) {
            titleCanvas.style.display = "none";
            titleCanvas.setAttribute("aria-hidden", "true");
            const titleText = document.createElement("span");
            titleText.className = "vl-game-title-text";
            titleText.textContent = decodedTitle;
            titleEl.appendChild(titleText);
          }
        }
        heroHeader.appendChild(titleEl);
      }
      cardHeader.appendChild(heroHeader);
    }

    if (metaRows.length) {
      const metaOrder = [
        "year",
        "players",
        "publisher",
        "developer",
        "region",
        "languages",
        "genre",
        "serial #",
        "serial",
      ];
      metaRows.sort(function (a, b) {
        const ia = metaOrder.indexOf(a.key);
        const ib = metaOrder.indexOf(b.key);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });

      const metaGrid = document.createElement("div");
      metaGrid.className = "vl-meta-grid";

      metaRows.forEach(function (m) {
        const item = document.createElement("div");
        item.className = "vl-meta-item";
        if (m.key === "serial #" || m.key === "serial") {
          item.classList.add("vl-meta-full");
        }

        const lbl = document.createElement("div");
        lbl.className = "vl-meta-label";
        lbl.textContent = m.label;
        item.appendChild(lbl);

        const val = document.createElement("div");
        val.className = "vl-meta-value";

        if (m.key === "region") {
          const flags = [];
          m.valueCells.forEach(function (vc) {
            vc.querySelectorAll("img.flag").forEach(function (img) {
              flags.push(img);
            });
          });
          if (flags.length) {
            const regionList = document.createElement("div");
            regionList.className = "vl-region-list";
            flags.forEach(function (flagImg) {
              const label = getFlagLabel(flagImg);
              const pill = document.createElement("span");
              pill.className = "vl-region-pill";
              pill.title = label;
              pill.appendChild(flagImg);
              const nameSpan = document.createElement("span");
              nameSpan.textContent = label;
              pill.appendChild(nameSpan);
              regionList.appendChild(pill);
            });
            val.appendChild(regionList);
          } else {
            m.valueCells.forEach(function (vc) {
              while (vc.firstChild) val.appendChild(vc.firstChild);
            });
          }
        } else if (m.key === "serial #" || m.key === "serial") {
          m.valueCells.forEach(function (vc) {
            while (vc.firstChild) val.appendChild(vc.firstChild);
          });
          const serialsEl =
            val.querySelector("#serials") ||
            (function () {
              const s = document.createElement("span");
              s.id = "serials";
              while (val.firstChild) s.appendChild(val.firstChild);
              val.appendChild(s);
              return s;
            })();
          enhanceSerialsElement(serialsEl);
        } else {
          m.valueCells.forEach(function (vc) {
            while (vc.firstChild) val.appendChild(vc.firstChild);
          });
        }

        item.appendChild(val);
        metaGrid.appendChild(item);
      });

      cardHeader.appendChild(metaGrid);
    }

    detailsCol.appendChild(cardHeader);

    // 5. Build Card 2: Community Ratings
    if (ratingRows.length) {
      const cardRatings = document.createElement("section");
      cardRatings.className = "vl-game-card vl-card-ratings";

      let rateLinkEl = null;
      const parsedStats = [];

      const ratingOrder = ["graphics", "sound", "gameplay", "overall"];
      ratingRows.sort(function (a, b) {
        return ratingOrder.indexOf(a.key) - ratingOrder.indexOf(b.key);
      });

      ratingRows.forEach(function (r) {
        let combinedText = "";
        r.valueCells.forEach(function (vc) {
          const anchors = Array.from(vc.querySelectorAll("a"));
          anchors.forEach(function (a) {
            const aText = String(a.textContent || "").trim();
            const aHref = String(a.getAttribute("href") || "").toLowerCase();
            if (/rate/i.test(aText) || aHref.includes("rate")) {
              rateLinkEl = a;
              a.remove();
            }
          });
          combinedText += " " + String(vc.textContent || "");
        });
        combinedText = combinedText.replace(/[\s\u00a0]+/g, " ").trim();

        const isZeroVotes = /\b0\s*votes?\b/i.test(combinedText);
        const votesMatch = /\(\s*\d+\s*votes?\s*\)/i.exec(combinedText);
        const scoreMatch =
          !isZeroVotes &&
          /^(\d{1,2}(?:\.\d{1,2})?)(?:\s|$|\()/.exec(combinedText);
        let scoreNum = scoreMatch ? parseFloat(scoreMatch[1]) : NaN;
        if (!Number.isFinite(scoreNum) || scoreNum <= 0 || scoreNum > 10) {
          scoreNum = NaN;
        }

        parsedStats.push({
          key: r.key,
          label: r.label,
          scoreText: Number.isFinite(scoreNum) ? scoreMatch[1] : null,
          votesText: votesMatch ? votesMatch[0].replace(/\s+/g, " ") : "",
        });
      });

      const subheader = document.createElement("div");
      subheader.className = "vl-card-subheader";

      const eyebrow = document.createElement("span");
      eyebrow.className = "vl-card-eyebrow";
      eyebrow.textContent = "Community Ratings";
      subheader.appendChild(eyebrow);

      if (rateLinkEl) {
        rateLinkEl.className = "vl-rate-pill";
        const labelTxt = String(rateLinkEl.textContent || "").trim() || "Rate it!";
        rateLinkEl.textContent = "";
        rateLinkEl.appendChild(createStarIcon());
        const txtSpan = document.createElement("span");
        txtSpan.textContent = labelTxt;
        rateLinkEl.appendChild(txtSpan);
        subheader.appendChild(rateLinkEl);
      }

      cardRatings.appendChild(subheader);

      const ratingsBar = document.createElement("div");
      ratingsBar.className = "vl-ratings-bar";
      if (parsedStats.length === 1) {
        ratingsBar.classList.add("vl-ratings-single");
      }

      parsedStats.forEach(function (st) {
        const statCard = document.createElement("div");
        statCard.className = "vl-rating-stat";
        if (st.key === "overall") {
          statCard.classList.add("vl-rating-overall");
        }

        const lbl = document.createElement("span");
        lbl.className = "vl-rating-stat-label";
        lbl.textContent = st.label;
        statCard.appendChild(lbl);

        if (st.scoreText) {
          statCard.appendChild(createScoreBadge(st.scoreText));
        } else {
          const unrated = document.createElement("span");
          unrated.className = "vl-score-unrated";
          unrated.textContent = "\u2014";
          statCard.appendChild(unrated);
        }

        if (st.key === "overall" && st.votesText) {
          const votes = document.createElement("span");
          votes.className = "vl-rating-votes";
          votes.textContent = st.votesText;
          statCard.appendChild(votes);
        }

        ratingsBar.appendChild(statCard);
      });

      cardRatings.appendChild(ratingsBar);
      detailsCol.appendChild(cardRatings);
    }

    // 6. Build Card 3: Download & File Info
    const cardDownload = document.createElement("section");
    cardDownload.className = "vl-game-card vl-card-download";

    const dlSubheader = document.createElement("div");
    dlSubheader.className = "vl-card-subheader";
    const dlEyebrow = document.createElement("span");
    dlEyebrow.className = "vl-card-eyebrow";
    dlEyebrow.textContent = "Download & File Info";
    dlSubheader.appendChild(dlEyebrow);
    cardDownload.appendChild(dlSubheader);

    // Format / Version / Verified refs
    const formatSelect = formatCell ? formatCell.querySelector("select") : null;
    const versionSelect = versionCell ? versionCell.querySelector("select") : null;

    // Filename box + dynamic Format extension sync
    if (filenameNode) {
      const fnBox = document.createElement("div");
      fnBox.className = "vl-filename-box";
      const fnCanvas =
        filenameNode.matches && filenameNode.matches("canvas[data-v]")
          ? filenameNode
          : filenameNode.querySelector("canvas[data-v]");
      let filenameTextEl = filenameNode;

      if (fnCanvas) {
        // Vimm renders the filename into a canvas to deter scrapers. Decode it
        // into readable monospace text while keeping the hidden canvas as the
        // live data source that the site updates on format/version changes.
        fnCanvas.style.display = "none";
        fnCanvas.setAttribute("aria-hidden", "true");
        filenameTextEl = document.createElement("span");
        filenameTextEl.className = "vl-filename-text";
        filenameTextEl.textContent = decodeCanvasText(fnCanvas) || "filename";
        fnBox.appendChild(filenameNode);
        fnBox.appendChild(filenameTextEl);
      } else {
        fnBox.appendChild(filenameNode);
      }
      cardDownload.appendChild(fnBox);

      if (formatSelect || fnCanvas) {
        let isSyncingFn = false;
        let baseNameWithoutExt = "";

        function extractExtFromOption(selectEl) {
          if (!selectEl || selectEl.selectedIndex < 0) return "";
          const opt = selectEl.options[selectEl.selectedIndex];
          const txt = String((opt && opt.textContent) || selectEl.value || "").trim();
          const dotMatch = /(\.[a-z0-9]{2,5}(?:\.[a-z0-9]{2,5})?)/i.exec(txt);
          if (dotMatch) return dotMatch[1];
          if (/^[a-z0-9]{2,5}$/i.test(txt)) return "." + txt.toLowerCase();
          return "";
        }

        function captureBaseName(raw) {
          const trimmed = String(raw || "").trim();
          const stripped = trimmed.replace(
            /\.(?:nkit\.iso|dec\.iso|nkit\.gcz|iso|wua|wux|wud|rvz|wbfs|gcz|gcm|cso|chd|bin|cue|7z|zip|rar|nes|sfc|smc|z64|n64|v64|gba|gb|gbc|nds|dsi|3ds|cia|nsp|xci|wad|dol|img|mdf|cdi|gdi|xiso|pkg|rap)$/i,
            "",
          );
          if (stripped !== trimmed) {
            baseNameWithoutExt = stripped;
            return true;
          }
          return false;
        }

        function readFilenameText() {
          return String(filenameTextEl.textContent || "").trim();
        }

        function applyCanvasFilename() {
          if (!fnCanvas) return;
          const decoded = decodeCanvasText(fnCanvas);
          if (!decoded) return;
          // Keep the site's newest base title; re-apply the active format ext.
          baseNameWithoutExt = "";
          captureBaseName(decoded);
          const currentText = readFilenameText();
          if (currentText !== decoded) {
            isSyncingFn = true;
            filenameTextEl.textContent = decoded;
            isSyncingFn = false;
          }
        }

        function syncFilenameWithFormat() {
          if (isSyncingFn || !formatSelect) return;
          const activeExt = extractExtFromOption(formatSelect);
          if (!activeExt) return;
          const currentText = readFilenameText();
          if (!baseNameWithoutExt) {
            captureBaseName(currentText);
          }
          if (!baseNameWithoutExt) return;
          const base = baseNameWithoutExt || currentText;
          const target = base + activeExt;
          if (currentText !== target) {
            isSyncingFn = true;
            filenameTextEl.textContent = target;
            isSyncingFn = false;
          }
        }

        if (fnCanvas) {
          applyCanvasFilename();
        }
        if (formatSelect) {
          captureBaseName(readFilenameText());
          syncFilenameWithFormat();
        }

        if (formatSelect) {
          formatSelect.addEventListener("change", function () {
            setTimeout(syncFilenameWithFormat, 0);
          });
        }
        if (versionSelect) {
          versionSelect.addEventListener("change", function () {
            setTimeout(function () {
              baseNameWithoutExt = "";
              captureBaseName(readFilenameText());
              syncFilenameWithFormat();
            }, 0);
          });
        }
        const fnObs = new MutationObserver(function () {
          if (isSyncingFn) return;
          if (fnCanvas) {
            applyCanvasFilename();
          } else {
            baseNameWithoutExt = "";
            captureBaseName(readFilenameText());
          }
          syncFilenameWithFormat();
        });
        fnObs.observe(filenameNode, {
          childList: true,
          characterData: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["data-v"],
        });
      }
    }

    // Options grid (Format + Key, Version, Verified)
    if (formatCell || versionCell || verifiedCell) {
      const optsGrid = document.createElement("div");
      optsGrid.className = "vl-dl-options-grid";

      if (formatCell) {
        const field = document.createElement("div");
        field.className = "vl-dl-field";
        const lbl = document.createElement("span");
        lbl.className = "vl-dl-field-label";
        lbl.textContent = "Format";
        field.appendChild(lbl);

        const ctrl = document.createElement("div");
        ctrl.className = "vl-format-control";

        // Style any "key" link inside formatCell
        const keyLink = Array.from(formatCell.querySelectorAll("a")).find(
          function (a) {
            const t = String(a.textContent || "").trim();
            const h = String(a.getAttribute("href") || "").toLowerCase();
            return /^keys?$/i.test(t) || h.includes("key");
          },
        );
        if (keyLink) {
          keyLink.classList.add("vl-btn-key");
          const rawKeyText = String(keyLink.textContent || "").trim();
          const finalKeyText = /^key$/i.test(rawKeyText)
            ? "Download Key"
            : rawKeyText;
          keyLink.textContent = "";
          keyLink.appendChild(createKeyIcon());
          const span = document.createElement("span");
          span.textContent = finalKeyText;
          keyLink.appendChild(span);
          if (!keyLink.title) {
            keyLink.title = "Download decryption key required for encrypted formats";
          }
        }

        while (formatCell.firstChild) {
          const node = formatCell.firstChild;
          if (
            node.nodeType === Node.TEXT_NODE &&
            !String(node.textContent || "").trim()
          ) {
            node.remove();
            continue;
          }
          ctrl.appendChild(node);
        }
        field.appendChild(ctrl);
        optsGrid.appendChild(field);
      }

      if (versionCell) {
        const field = document.createElement("div");
        field.className = "vl-dl-field";
        const lbl = document.createElement("span");
        lbl.className = "vl-dl-field-label";
        lbl.textContent = "Version";
        field.appendChild(lbl);

        const val = document.createElement("div");
        val.className = "vl-dl-field-value";
        while (versionCell.firstChild) {
          val.appendChild(versionCell.firstChild);
        }
        field.appendChild(val);
        optsGrid.appendChild(field);
      }

      if (verifiedCell) {
        const field = document.createElement("div");
        field.className = "vl-dl-field";
        const lbl = document.createElement("span");
        lbl.className = "vl-dl-field-label";
        lbl.textContent = "Verified";
        field.appendChild(lbl);

        const val = document.createElement("div");
        val.className = "vl-dl-field-value";
        while (verifiedCell.firstChild) {
          val.appendChild(verifiedCell.firstChild);
        }
        field.appendChild(val);
        optsGrid.appendChild(field);
      }

      cardDownload.appendChild(optsGrid);
    }

    // Verification hashes box (CRC-32, MD5, SHA-1)
    if (hashRows.length) {
      const hashesBox = document.createElement("div");
      hashesBox.className = "vl-hashes-box";
      const hashTable = document.createElement("table");
      hashTable.className = "vl-hash-table";
      const hashTbody = document.createElement("tbody");

      hashRows.forEach(function (row) {
        if (AUTO_EXPAND_HASHES && row.classList.contains("goodHash")) {
          row.style.removeProperty("display");
          if (window.getComputedStyle(row).display === "none") {
            row.style.display = "table-row";
          }
        }
        hashTbody.appendChild(row);
      });

      hashTable.appendChild(hashTbody);
      hashesBox.appendChild(hashTable);
      cardDownload.appendChild(hashesBox);
    }

    // Action CTA area (Download button with integrated size & icon, Play Online, Notices)
    const ctaArea = document.createElement("div");
    ctaArea.className = "vl-dl-cta-area";

    if (dlRowEl) {
      const dlForm = dlRowEl.querySelector("#dl-form") || dlRowEl.querySelector("form");
      let sizeCell = null;
      Array.from(dlRowEl.cells || []).forEach(function (cell) {
        if (cell.contains(dlForm)) return;
        const txt = String(cell.textContent || "").trim();
        if (
          /^[\d.,]+\s*(?:bytes?|kb|mb|gb|tb)$/i.test(txt) ||
          cell.id === "dl-size"
        ) {
          sizeCell = cell;
        }
      });

      if (dlForm) {
        const dlBtn = dlForm.querySelector('button, input[type="submit"]');
        if (dlBtn) {
          dlBtn.classList.add("vl-btn-download", "vl-btn-download-primary");
          if (dlBtn.tagName === "BUTTON") {
            const baseLabel =
              String(dlBtn.textContent || "").trim() || "Download";
            const sizeSpan = document.createElement("span");
            sizeSpan.className = "vl-dl-btn-size";
            const sepSpan = document.createElement("span");
            sepSpan.className = "vl-dl-btn-sep";
            sepSpan.textContent = "\u2022";

            function syncButtonSize() {
              const sTxt = sizeCell
                ? String(sizeCell.textContent || "").replace(/\s+/g, " ").trim()
                : "";
              if (sTxt) {
                sepSpan.style.display = "";
                sizeSpan.style.display = "";
                sizeSpan.textContent = sTxt;
              } else {
                sepSpan.style.display = "none";
                sizeSpan.style.display = "none";
              }
            }

            dlBtn.textContent = "";
            dlBtn.appendChild(createDownloadIcon());
            const labelSpan = document.createElement("span");
            labelSpan.textContent = baseLabel;
            dlBtn.appendChild(labelSpan);
            dlBtn.appendChild(sepSpan);
            dlBtn.appendChild(sizeSpan);
            syncButtonSize();

            if (sizeCell) {
              sizeCell.classList.add("vl-sr-hidden");
              ctaArea.appendChild(sizeCell);
              const sizeObs = new MutationObserver(syncButtonSize);
              sizeObs.observe(sizeCell, {
                childList: true,
                characterData: true,
                subtree: true,
              });
            }
          }
        }
        ctaArea.appendChild(dlForm);
      }
    }

    if (playControlEl) {
      const playBtn =
        playControlEl.tagName === "FORM"
          ? playControlEl.querySelector('button, input[type="submit"], input[type="button"]')
          : playControlEl;
      if (playBtn) {
        playBtn.classList.add("vl-btn-play", "vl-btn-play-secondary");
        if (playBtn.tagName === "BUTTON") {
          const txt = String(playBtn.textContent || "").trim() || "Play Online";
          playBtn.textContent = "";
          playBtn.appendChild(createPlayIcon());
          const span = document.createElement("span");
          span.textContent = txt;
          playBtn.appendChild(span);
        }
      }
      ctaArea.appendChild(playControlEl);
    }

    noticeNodes.forEach(function (n) {
      const notice = document.createElement("div");
      notice.className = "vl-dl-notice";
      while (n.firstChild) {
        notice.appendChild(n.firstChild);
      }
      ctaArea.appendChild(notice);
    });

    if (ctaArea.children.length) {
      cardDownload.appendChild(ctaArea);
    }

    detailsCol.appendChild(cardDownload);
    detailsTable.remove();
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
    btn.title = "Copy full hash";

    function setIdle() {
      btn.textContent = "";
      btn.appendChild(createClipboardIcon());
      const span = document.createElement("span");
      span.textContent = "Copy";
      btn.appendChild(span);
    }

    function setCopied() {
      btn.textContent = "";
      btn.appendChild(createCheckIcon());
      const span = document.createElement("span");
      span.textContent = "Copied!";
      btn.appendChild(span);
    }

    setIdle();

    btn.addEventListener("click", function () {
      const value = String(
        hashSpan.textContent || hashSpan.getAttribute("title") || "",
      ).trim();
      if (!value) {
        return;
      }

      copyTextToClipboard(value)
        .then(function () {
          btn.classList.add("vc-copied");
          setCopied();
          setTimeout(function () {
            btn.classList.remove("vc-copied");
            setIdle();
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
            ".vl-table-card, .vl-game-card, #reviewDiv, .vl-vault-home-grid, .vl-panel-grid, .vl-regrid",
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
        if (window.getComputedStyle(row).display === "none") {
          row.style.display = "table-row";
        }
      });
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
      const toggleProxy = toggleEl ? createHashToggleProxy(toggleEl) : null;

      const wrap = document.createElement("div");
      wrap.className = "vc-hash-wrap";

      const actions = document.createElement("div");
      actions.className = "vc-hash-actions";
      actions.appendChild(createCopyButton(hashSpan));
      if (toggleEl) {
        actions.appendChild(toggleEl);
      }
      if (toggleProxy) {
        actions.appendChild(toggleProxy);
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
