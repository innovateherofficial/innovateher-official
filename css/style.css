/* =========================================================
   INNOVATEHER — MAIN STYLESHEET
   Same wine + blush + pink identity, with a friendlier,
   more playful feel for girls: rounded shapes, sticker-style
   cards, pastel accents, scalloped edges and bouncy buttons.
   ========================================================= */

@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fredoka:wght@500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap");

/* ---------- 1. DESIGN SYSTEM ---------- */

:root {
  /* Brand (unchanged from before) */
  --wine: #642d3d;
  --wine-dark: #49202d;
  --wine-light: #824b5b;

  --blush: #f4e3e5;
  --blush-light: #faf1f1;
  --pink: #dba8b1;
  --pink-dark: #bd7e8c;
  --rose-text: #a4546a; /* pink that is dark enough for small text */

  --ivory: #fcfaf7;
  --cream: #f5f0e9;
  --white: #ffffff;

  --text: #342d2d;
  --text-body: #5f5555;
  --text-light: #7d7270;

  --border: #eadfdd;
  --border-dark: #d9c8c7;

  /* New: soft pastels for icon bubbles, tags and stickers */
  --butter: #fdeeb9;
  --lilac: #e9dff8;
  --mint: #d6f0e3;
  --sky: #d8ecf8;
  --peach: #fddccb;

  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "DM Sans", "Segoe UI", sans-serif;
  --font-ui: "Fredoka", "DM Sans", "Segoe UI", sans-serif;

  --radius-sm: 12px;
  --radius-md: 22px;
  --radius-lg: 32px;
  --radius-pill: 999px;

  --shadow-soft: 0 6px 0 rgba(100, 45, 61, 0.07);
  --shadow-card: 0 14px 36px rgba(73, 32, 45, 0.1);
  --shadow-hover: 0 10px 0 rgba(189, 126, 140, 0.28);

  --transition: 220ms cubic-bezier(0.34, 1.56, 0.64, 1);
  --container: 1180px;

  /* Scalloped edge (bunting) used on tinted sections and footer */
  --scallop: 26px;
}

/* ---------- 2. RESET & GLOBAL ---------- */

* { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; scroll-padding-top: 100px; }

body {
  background: var(--ivory);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

body, button, input, textarea, select { font-family: var(--font-body); }

img { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
button { color: inherit; }
ul, ol { padding-left: 1.25rem; }
li::marker { color: var(--pink-dark); }
::selection { background: var(--pink); color: var(--wine-dark); }

:focus-visible { outline: 3px solid var(--wine); outline-offset: 4px; }

.container { width: min(var(--container), calc(100% - 64px)); margin-inline: auto; }

.section { position: relative; padding: 96px 0; }
.section-sm { padding: 56px 0; }
.bg-blush, .section-blush { background: var(--blush-light); }
.section-alt { background: var(--cream); }

/* Scalloped top edge on tinted sections */
.bg-blush::before,
.section-blush::before {
  position: absolute;
  top: -1px;
  right: 0;
  left: 0;
  height: calc(var(--scallop) / 2);
  background: radial-gradient(circle at 50% 0, var(--ivory) calc(var(--scallop) / 2 - 1px), transparent calc(var(--scallop) / 2)) 0 0 / var(--scallop) 100% repeat-x;
  content: "";
}

.text-center { text-align: center; }
.mx-auto { margin-inline: auto; }
.text-wine { color: var(--wine); }

/* ---------- 3. TYPOGRAPHY ---------- */

h1, h2, h3, h4 {
  color: var(--wine-dark);
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.2;
}

h1 { font-size: clamp(42px, 5.4vw, 68px); letter-spacing: -1.4px; }
h2 { font-size: clamp(32px, 4vw, 46px); letter-spacing: -0.6px; }
h3 { font-size: 24px; }
h4 { font-size: 19px; }

p { color: var(--text-body); }
p + p { margin-top: 14px; }
strong { color: var(--wine-dark); font-weight: 700; }

/* "Highlighted" words get a wavy hand-drawn underline */
em {
  color: var(--rose-text);
  font-style: italic;
  text-decoration: underline wavy var(--pink);
  text-decoration-thickness: 3px;
  text-underline-offset: 7px;
  text-decoration-skip-ink: none;
}

.eyebrow,
.section-eyebrow {
  display: inline-block;
  margin-bottom: 16px;
  padding: 6px 16px;
  border-radius: var(--radius-pill);
  background: var(--butter);
  color: var(--wine-dark);
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1.2px;
  line-height: 1.4;
  text-transform: uppercase;
  transform: rotate(-1.5deg);
}

.section-heading { margin-bottom: 18px; }
.section-sub { max-width: 600px; margin-bottom: 8px; font-size: 18px; }

/* ---------- 4. HEADER & NAVIGATION ---------- */

.site-header {
  position: sticky;
  z-index: 1000;
  top: 0;
  width: 100%;
  background: rgba(252, 250, 247, 0.96);
  border-bottom: 3px solid var(--blush);
  backdrop-filter: blur(14px);
}

.nav {
  position: relative;
  display: flex;
  width: min(1320px, calc(100% - 64px));
  min-height: 84px;
  margin-inline: auto;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.nav-logo {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--wine-dark);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.6px;
  white-space: nowrap;
}

.nav-logo .her { color: var(--rose-text); font-style: italic; }

.logo-mark { display: inline-flex; width: 38px; height: 38px; align-items: center; justify-content: center; }
.logo-mark img { width: 100%; height: 100%; object-fit: contain; }

.nav-links { display: flex; align-items: center; gap: 8px; padding: 0; list-style: none; }

.nav-links a {
  position: relative;
  display: inline-block;
  padding: 9px 18px;
  border-radius: var(--radius-pill);
  color: var(--text-body);
  font-family: var(--font-ui);
  font-size: 16px;
  font-weight: 500;
  transition: background var(--transition), color var(--transition), transform var(--transition);
}

.nav-links a:hover { background: var(--blush); color: var(--wine); transform: translateY(-2px); }
.nav-links a[aria-current="page"] { background: var(--wine); color: var(--white); }

.nav-actions { display: flex; align-items: center; gap: 16px; }

.nav-toggle {
  display: none;
  width: 46px;
  height: 46px;
  padding: 11px;
  border: 2px solid var(--blush);
  border-radius: 14px;
  background: var(--white);
  cursor: pointer;
}

.nav-toggle span { display: block; width: 100%; height: 3px; margin: 5px 0; border-radius: 3px; background: var(--wine); transition: var(--transition); }

/* ---------- 5. BUTTONS ---------- */

.btn {
  display: inline-flex;
  min-height: 50px;
  padding: 12px 28px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border: 2px solid transparent;
  border-radius: var(--radius-pill);
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  transition: transform var(--transition), box-shadow var(--transition), background 150ms, color 150ms, border-color 150ms;
}

.btn:hover { transform: translateY(-3px) rotate(-1deg); }
.btn:active { transform: translateY(2px); }

.btn-primary { background: var(--wine); color: var(--white); box-shadow: 0 5px 0 var(--wine-dark); }
.btn-primary:hover { background: var(--wine-light); box-shadow: 0 8px 0 var(--wine-dark); }
.btn-primary:active { box-shadow: 0 2px 0 var(--wine-dark); }
.btn-primary:disabled { opacity: 0.6; cursor: wait; transform: none; }

.btn-secondary { border-color: var(--wine); background: var(--white); color: var(--wine); box-shadow: 0 5px 0 var(--pink); }
.btn-secondary:hover { background: var(--blush-light); box-shadow: 0 8px 0 var(--pink); }
.btn-secondary:active { box-shadow: 0 2px 0 var(--pink); }

.btn-outline { min-height: 44px; padding: 9px 22px; border-color: var(--wine); background: transparent; color: var(--wine); font-size: 15px; }
.btn-outline:hover { background: var(--wine); color: var(--white); }

.btn-light { background: var(--white); color: var(--wine); }
.btn-block { width: 100%; }

.hero-actions { display: flex; flex-wrap: wrap; gap: 16px; }

.back-link {
  display: inline-flex;
  margin-bottom: 32px;
  padding: 8px 18px 8px 14px;
  align-items: center;
  gap: 9px;
  border-radius: var(--radius-pill);
  background: var(--blush);
  color: var(--wine);
  font-family: var(--font-ui);
  font-size: 15px;
  font-weight: 500;
  transition: transform var(--transition);
}

.back-link:hover { transform: translateX(-4px); }

/* ---------- 6. HOMEPAGE HERO ---------- */

.hero {
  position: relative;
  overflow: hidden;
  padding: 80px 0 110px;
  background:
    radial-gradient(circle, rgba(219, 168, 177, 0.35) 2px, transparent 2.5px) 0 0 / 26px 26px,
    linear-gradient(135deg, #fbf3f1 0%, #f7e9e9 60%, #f4e3e5 100%);
}

/* Scalloped bottom edge */
.hero::after {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: calc(var(--scallop) / 2);
  background: radial-gradient(circle at 50% 100%, var(--ivory) calc(var(--scallop) / 2 - 1px), transparent calc(var(--scallop) / 2)) 0 0 / var(--scallop) 100% repeat-x;
  content: "";
}

/* Floating sparkles */
.hero::before {
  position: absolute;
  top: 40px;
  left: 46%;
  width: 54px;
  height: 54px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cpath d='M18 2 L20.6 15.4 L34 18 L20.6 20.6 L18 34 L15.4 20.6 L2 18 L15.4 15.4 Z' fill='%23dba8b1'/%3E%3C/svg%3E") center / contain no-repeat;
  content: "";
  animation: floaty 5s ease-in-out infinite;
}

.hero-inner { position: relative; z-index: 1; display: grid; grid-template-columns: 0.95fr 1.05fr; align-items: center; gap: 70px; }

.hero h1 { max-width: 650px; margin-bottom: 24px; }
.hero p { max-width: 500px; margin-bottom: 32px; font-size: 18px; line-height: 1.8; }

.hero-media { position: relative; min-width: 0; }

.hero-media .media-frame {
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 5 / 4;
  border: 9px solid var(--white);
  border-radius: 44px 44px 44px 12px;
  background: var(--blush);
  box-shadow: var(--shadow-card), 10px 10px 0 var(--pink);
  transform: rotate(1.5deg);
}

.hero-media img { width: 100%; height: 100%; object-fit: cover; object-position: center; }

.hero-badge {
  position: absolute;
  z-index: 2;
  top: -22px;
  right: 18px;
  padding: 10px 22px;
  border: 3px dashed rgba(255, 255, 255, 0.7);
  border-radius: var(--radius-pill);
  background: var(--wine);
  box-shadow: 0 5px 0 var(--wine-dark);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 16px;
  font-style: italic;
  transform: rotate(6deg);
}

/* ---------- 7. PAGE HEROES ---------- */

.page-hero {
  position: relative;
  padding: 88px 0 100px;
  background:
    radial-gradient(circle, rgba(219, 168, 177, 0.3) 2px, transparent 2.5px) 0 0 / 26px 26px,
    linear-gradient(135deg, var(--blush-light), #f7e9e9);
  text-align: center;
}

.page-hero::after {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: calc(var(--scallop) / 2);
  background: radial-gradient(circle at 50% 100%, var(--ivory) calc(var(--scallop) / 2 - 1px), transparent calc(var(--scallop) / 2)) 0 0 / var(--scallop) 100% repeat-x;
  content: "";
}

.page-hero .container { max-width: 850px; }
.page-hero h1 { margin-bottom: 20px; }
.page-hero p { max-width: 660px; margin-inline: auto; font-size: 18px; line-height: 1.8; }

.breadcrumbs {
  display: inline-flex;
  margin-top: 28px;
  padding: 6px 18px;
  align-items: center;
  gap: 10px;
  border-radius: var(--radius-pill);
  background: var(--white);
  color: var(--text-light);
  font-family: var(--font-ui);
  font-size: 14px;
}

.breadcrumbs a { color: var(--wine); }
.breadcrumbs a:hover { text-decoration: underline; }
.breadcrumbs .current { color: var(--text-body); }

/* ---------- 8. MISSION & FEATURE CARDS ---------- */

.mission, .story-block { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 65px; }
.mission p, .story-block p { line-height: 1.85; }
.mission-copy .section-heading, .story-copy .section-heading { margin-bottom: 20px; }

.mission-cards { display: grid; gap: 20px; }

.mission-card {
  display: flex;
  padding: 26px;
  align-items: flex-start;
  gap: 18px;
  border: 3px solid var(--blush);
  border-radius: var(--radius-md);
  background: var(--white);
  box-shadow: var(--shadow-soft);
  transition: transform var(--transition), box-shadow var(--transition), border-color 150ms;
}

.mission-card:hover { transform: translateY(-4px) rotate(-0.6deg); border-color: var(--pink); box-shadow: var(--shadow-hover); }
.mission-card h3 { margin-bottom: 6px; font-size: 22px; }
.mission-card p { font-size: 16px; line-height: 1.65; }
.mission-card.accent { border-color: var(--wine); background: var(--wine); }
.mission-card.accent h3 { color: var(--white); }
.mission-card.accent p { color: rgba(255, 255, 255, 0.85); }

/* Round pastel icon bubbles */
.icon {
  display: inline-flex;
  width: 54px;
  height: 54px;
  flex: 0 0 54px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--butter);
  color: var(--wine);
}

.mission-card:nth-child(2) .icon { background: var(--lilac); }
.mission-card:nth-child(3) .icon { background: var(--white); }

.feature-grid, .values-grid, .pillar-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 48px; text-align: left; }

.feature-card {
  padding: 36px 30px;
  border: 3px solid var(--blush);
  border-radius: var(--radius-lg);
  background: var(--white);
  box-shadow: var(--shadow-soft);
  transition: transform var(--transition), box-shadow var(--transition), border-color 150ms;
}

.feature-card:nth-child(1) { transform: rotate(-1deg); }
.feature-card:nth-child(3) { transform: rotate(1deg); }
.feature-card.center { margin-top: 22px; }

.feature-card:hover { transform: translateY(-6px) rotate(0deg); border-color: var(--pink); box-shadow: var(--shadow-hover); }
.feature-card .icon { width: 66px; height: 66px; margin-bottom: 20px; background: var(--peach); }
.feature-card:nth-child(2) .icon { background: var(--mint); }
.feature-card:nth-child(3) .icon { background: var(--sky); }
.feature-card h3 { margin-bottom: 10px; }
.feature-card p { font-size: 16px; line-height: 1.7; }

/* ---------- 9. ABOUT PAGE ---------- */

.story-media {
  display: flex;
  overflow: hidden;
  min-height: 380px;
  align-items: center;
  justify-content: center;
  border: 8px solid var(--white);
  border-radius: 44px 44px 12px 44px;
  background:
    radial-gradient(circle, rgba(255, 255, 255, 0.45) 2px, transparent 2.5px) 0 0 / 24px 24px,
    linear-gradient(135deg, var(--pink), var(--pink-dark));
  box-shadow: var(--shadow-card), -10px 10px 0 var(--butter);
  transform: rotate(-1.5deg);
}

.story-media img { width: 100%; height: 100%; min-height: 380px; object-fit: cover; }

.wordmark { padding: 24px; color: var(--white); font-family: var(--font-display); font-size: clamp(38px, 5vw, 62px); font-weight: 600; letter-spacing: -1px; line-height: 1.1; text-align: center; }
.wordmark .her { color: var(--wine-dark); font-style: italic; }
.wordmark .tagline { display: block; margin-top: 14px; color: var(--white); font-family: var(--font-ui); font-size: 15px; font-weight: 600; font-style: normal; letter-spacing: 6px; }

/* ---------- 10. EVENTS PAGE ---------- */

.tab-radio { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }

.filter-tabs, .resource-tabs { display: flex; margin-bottom: 40px; flex-wrap: wrap; justify-content: center; gap: 12px; }

.filter-tab, .resource-tab {
  display: inline-flex;
  min-height: 46px;
  padding: 10px 24px;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--blush);
  border-radius: var(--radius-pill);
  background: var(--white);
  color: var(--text-body);
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 16px;
  font-weight: 500;
  transition: transform var(--transition), background 150ms, color 150ms, border-color 150ms;
}

.filter-tab:hover, .resource-tab:hover { border-color: var(--pink-dark); color: var(--wine); transform: translateY(-2px); }

/* Active tab (pure CSS, driven by the hidden radio buttons) */
#filter-all:checked ~ .filter-tabs label[for="filter-all"],
#filter-workshop:checked ~ .filter-tabs label[for="filter-workshop"],
#filter-info-session:checked ~ .filter-tabs label[for="filter-info-session"],
#filter-conference:checked ~ .filter-tabs label[for="filter-conference"],
#filter-showcase:checked ~ .filter-tabs label[for="filter-showcase"],
#tab-elementary:checked ~ .resource-tabs label[for="tab-elementary"],
#tab-intermediate:checked ~ .resource-tabs label[for="tab-intermediate"],
#tab-highschool:checked ~ .resource-tabs label[for="tab-highschool"] {
  border-color: var(--wine);
  background: var(--wine);
  box-shadow: 0 4px 0 var(--wine-dark);
  color: var(--white);
}

/* Keyboard focus ring on the visible label */
#filter-all:focus-visible ~ .filter-tabs label[for="filter-all"],
#filter-workshop:focus-visible ~ .filter-tabs label[for="filter-workshop"],
#filter-info-session:focus-visible ~ .filter-tabs label[for="filter-info-session"],
#filter-conference:focus-visible ~ .filter-tabs label[for="filter-conference"],
#filter-showcase:focus-visible ~ .filter-tabs label[for="filter-showcase"],
#tab-elementary:focus-visible ~ .resource-tabs label[for="tab-elementary"],
#tab-intermediate:focus-visible ~ .resource-tabs label[for="tab-intermediate"],
#tab-highschool:focus-visible ~ .resource-tabs label[for="tab-highschool"],
#tab-questions:focus-visible ~ .involve-left label[for="tab-questions"],
#tab-chapter:focus-visible ~ .involve-left label[for="tab-chapter"] {
  outline: 3px solid var(--wine);
  outline-offset: 4px;
}

/* Event filtering (pure CSS) */
#filter-workshop:checked ~ .events-grid .event-card-link:not([data-event-category="workshop"]),
#filter-info-session:checked ~ .events-grid .event-card-link:not([data-event-category="info-session"]),
#filter-conference:checked ~ .events-grid .event-card-link:not([data-event-category="conference"]),
#filter-showcase:checked ~ .events-grid .event-card-link:not([data-event-category="showcase"]) {
  display: none;
}

/* events empty state: shown automatically when the chosen category has no cards */
.empty-state, #events-empty {
  display: none;
  padding: 40px 20px;
  border: 3px dashed var(--pink);
  border-radius: var(--radius-md);
  background: var(--blush-light);
  color: var(--text-body);
  font-family: var(--font-ui);
  font-size: 18px;
  text-align: center;
}

#filter-workshop:checked ~ .events-grid:not(:has([data-event-category="workshop"])) ~ #events-empty,
#filter-info-session:checked ~ .events-grid:not(:has([data-event-category="info-session"])) ~ #events-empty,
#filter-conference:checked ~ .events-grid:not(:has([data-event-category="conference"])) ~ #events-empty,
#filter-showcase:checked ~ .events-grid:not(:has([data-event-category="showcase"])) ~ #events-empty {
  display: block;
}

.events-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }

.event-card-link { display: block; border-radius: var(--radius-lg); }

.event-card {
  display: flex;
  height: 100%;
  padding: 30px;
  flex-direction: column;
  border: 3px solid var(--blush);
  border-radius: var(--radius-lg);
  background: var(--white);
  box-shadow: var(--shadow-soft);
  transition: transform var(--transition), box-shadow var(--transition), border-color 150ms;
}

.event-card-link:hover .event-card { transform: translateY(-6px) rotate(-0.8deg); border-color: var(--pink); box-shadow: var(--shadow-hover); }

.top-row { display: flex; margin-bottom: 18px; align-items: center; justify-content: space-between; gap: 10px; }

.tag {
  display: inline-block;
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  background: var(--butter);
  color: var(--wine-dark);
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.4px;
}

.location { color: var(--text-light); font-family: var(--font-ui); font-size: 14px; }

.event-card h3 { margin-bottom: 10px; font-size: 26px; }
.event-card p { font-size: 15.5px; line-height: 1.7; }

.event-meta { display: grid; margin-top: auto; padding-top: 22px; gap: 10px; }

.meta-row { display: flex; align-items: center; gap: 10px; color: var(--wine-dark); font-size: 15px; font-weight: 500; }
.meta-row svg { flex: 0 0 auto; color: var(--rose-text); }

/* ---------- 11. EVENT DETAIL PAGES ---------- */

.event-detail { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(290px, 0.8fr); align-items: start; gap: 55px; }
.event-detail-copy h1 { margin-bottom: 22px; font-size: clamp(36px, 4.5vw, 54px); }
.event-detail-copy > p { margin-bottom: 28px; font-size: 18px; line-height: 1.85; }

.info-box { margin-top: 30px; padding: 30px; border: 3px dashed var(--pink); border-radius: var(--radius-md); background: var(--blush-light); }
.info-box h3 { margin-bottom: 16px; }
.info-box ul { display: grid; gap: 12px; color: var(--text-body); font-size: 16px; }
.info-box a { color: var(--wine); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }

.event-sidebar {
  position: sticky;
  top: 110px;
  padding: 32px;
  border: 3px solid var(--blush);
  border-radius: var(--radius-lg);
  background: var(--white);
  box-shadow: var(--shadow-card), 8px 8px 0 var(--butter);
}

.sidebar-row { display: flex; margin-bottom: 24px; align-items: flex-start; gap: 14px; }
.sidebar-row .icon { width: 44px; height: 44px; flex-basis: 44px; background: var(--blush); }
.sidebar-row:nth-child(2) .icon { background: var(--lilac); }
.sidebar-row:nth-child(3) .icon { background: var(--mint); }
.sidebar-row:nth-child(4) .icon { background: var(--sky); }
.sidebar-row .label { margin-bottom: 2px; color: var(--text-light); font-family: var(--font-ui); font-size: 13px; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; }
.sidebar-row .value { color: var(--wine-dark); font-size: 16px; font-weight: 700; line-height: 1.5; }
.sidebar-row .value span { display: block; color: var(--text-body); font-size: 14px; font-weight: 400; }
.sidebar-note { margin-top: 14px; font-size: 13px; text-align: center; }

/* ---------- 12. RESOURCES PAGE ---------- */

.resource-panel { display: none; }

#tab-elementary:checked ~ #panel-elementary,
#tab-intermediate:checked ~ #panel-intermediate,
#tab-highschool:checked ~ #panel-highschool {
  display: block;
  animation: panelFade 300ms ease;
}

.resource-panel-header { max-width: 680px; margin: 0 auto 40px; text-align: center; }
.resource-panel-header h2 { margin: 14px 0 12px; }

.age-badge {
  display: inline-block;
  padding: 7px 18px;
  border-radius: var(--radius-pill);
  background: var(--lilac);
  color: var(--wine-dark);
  font-family: var(--font-ui);
  font-size: 15px;
  font-weight: 500;
}

.resource-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }

.resource-card {
  display: flex;
  padding: 28px;
  flex-direction: column;
  border: 3px solid var(--blush);
  border-radius: var(--radius-lg);
  background: var(--white);
  box-shadow: var(--shadow-soft);
  transition: transform var(--transition), box-shadow var(--transition), border-color 150ms;
}

.resource-card:hover { transform: translateY(-6px) rotate(0.6deg); border-color: var(--pink); box-shadow: var(--shadow-hover); }

.resource-card .top-row svg { color: var(--pink-dark); }
.resource-card:nth-child(4n+2) .tag { background: var(--mint); }
.resource-card:nth-child(4n+3) .tag { background: var(--sky); }
.resource-card:nth-child(4n+4) .tag { background: var(--peach); }

.resource-card h3 { margin-bottom: 10px; font-size: 22px; }
.resource-card p { margin-bottom: 22px; font-size: 15.5px; line-height: 1.7; }
.resource-card .btn { margin-top: auto; align-self: flex-start; }

/* ---------- 13. GET INVOLVED PAGE ---------- */

.involve-layout { display: grid; grid-template-columns: 0.9fr 1.1fr; align-items: start; gap: 55px; }

.involve-media {
  overflow: hidden;
  min-height: 320px;
  border: 8px solid var(--white);
  border-radius: 44px 44px 12px 44px;
  background: var(--blush);
  box-shadow: var(--shadow-card), -8px 8px 0 var(--pink);
  transform: rotate(-1deg);
}

.involve-media img { width: 100%; height: 100%; min-height: 320px; object-fit: cover; }

.involve-tabs { display: grid; margin-top: 34px; gap: 14px; }

.involve-tab {
  display: flex;
  padding: 16px 20px;
  align-items: center;
  gap: 16px;
  border: 3px solid var(--blush);
  border-radius: var(--radius-md);
  background: var(--white);
  color: var(--text-body);
  cursor: pointer;
  transition: transform var(--transition), border-color 150ms, background 150ms;
}

.involve-tab:hover { border-color: var(--pink-dark); transform: translateX(4px); }
.involve-tab strong { display: block; font-family: var(--font-ui); font-size: 18px; font-weight: 600; }
.involve-tab span > span { font-size: 15px; }
.involve-tab .icon { width: 46px; height: 46px; flex-basis: 46px; background: var(--peach); }
label[for="tab-chapter"] .icon { background: var(--mint); }

#tab-questions:checked ~ .involve-left label[for="tab-questions"],
#tab-chapter:checked ~ .involve-left label[for="tab-chapter"] {
  border-color: var(--wine);
  background: var(--wine);
  box-shadow: 0 5px 0 var(--wine-dark);
  color: rgba(255, 255, 255, 0.85);
}

#tab-questions:checked ~ .involve-left label[for="tab-questions"] strong,
#tab-chapter:checked ~ .involve-left label[for="tab-chapter"] strong { color: var(--white); }

.involve-panel { display: none; padding: 38px; border: 3px solid var(--blush); border-radius: var(--radius-lg); background: var(--white); box-shadow: var(--shadow-card); }

#tab-questions:checked ~ .involve-right #panel-questions,
#tab-chapter:checked ~ .involve-right #panel-chapter { display: block; animation: panelFade 300ms ease; }

.involve-panel h2 { margin-bottom: 12px; font-size: 34px; }
.involve-panel > p { margin-bottom: 26px; }

/* ---------- 14. FORMS ---------- */

form { width: 100%; }
.form-grid { display: grid; gap: 20px; }

.field label { display: block; margin-bottom: 8px; color: var(--wine-dark); font-family: var(--font-ui); font-size: 15px; font-weight: 500; }
.required { color: var(--rose-text); }

input:not([type="radio"]):not([type="checkbox"]):not([type="hidden"]),
textarea,
select {
  width: 100%;
  min-height: 52px;
  padding: 12px 18px;
  border: 2px solid var(--border-dark);
  border-radius: var(--radius-sm);
  outline: none;
  background: var(--white);
  color: var(--text);
  font-size: 16px;
  transition: border-color 150ms, box-shadow 150ms;
}

textarea { min-height: 140px; resize: vertical; }

input:not([type="radio"]):not([type="checkbox"]):focus,
textarea:focus,
select:focus { border-color: var(--wine); box-shadow: 0 0 0 4px rgba(219, 168, 177, 0.4); }

input::placeholder, textarea::placeholder { color: #9a8f8e; }

.form-success, .form-error { display: none; padding: 14px 18px; border-radius: var(--radius-sm); font-family: var(--font-ui); font-size: 16px; font-weight: 500; text-align: center; }
.form-success { background: var(--mint); color: #1e5a3e; }
.form-error { background: #fde3e1; color: #8a2a2a; }
.form-success.show, .form-error.show { display: block; }
.form-grid > p + p { margin-top: 0; }

/* ---------- 15. CTA SECTIONS ---------- */

.know-more { max-width: 720px; text-align: center; }
.know-more h2 { margin-bottom: 16px; }
.know-more p { margin-bottom: 8px; font-size: 18px; }
.know-more .actions { display: flex; margin-top: 28px; flex-wrap: wrap; justify-content: center; gap: 16px; }

.suggest-band { max-width: 720px; text-align: center; }
.suggest-band h2 { margin-bottom: 14px; }
.suggest-band p { margin-bottom: 26px; font-size: 18px; }

/* ---------- 16. FOOTER ---------- */

.site-footer { position: relative; margin-top: 30px; padding: 84px 0 26px; background: #38232a; color: var(--white); }

.site-footer::before {
  position: absolute;
  top: -1px;
  right: 0;
  left: 0;
  height: calc(var(--scallop) / 2);
  background: radial-gradient(circle at 50% 0, var(--ivory) calc(var(--scallop) / 2 - 1px), transparent calc(var(--scallop) / 2)) 0 0 / var(--scallop) 100% repeat-x;
  content: "";
}

.footer-top { display: grid; grid-template-columns: 1.6fr 0.8fr 1fr; gap: 65px; padding-bottom: 48px; }

.footer-brand .nav-logo { margin-bottom: 18px; color: var(--white); }
.footer-brand .nav-logo .her { color: var(--pink); }
.footer-brand p { max-width: 360px; margin-bottom: 22px; color: rgba(255, 255, 255, 0.75); font-size: 15px; line-height: 1.8; }

.footer-col h4 { margin-bottom: 20px; color: var(--butter); font-family: var(--font-ui); font-size: 15px; font-weight: 600; letter-spacing: 1.4px; text-transform: uppercase; }
.footer-col ul { display: grid; gap: 12px; padding: 0; list-style: none; }
.footer-col a { color: rgba(255, 255, 255, 0.8); font-size: 15px; transition: color 150ms; }
.footer-col a:hover { color: var(--pink); text-decoration: underline; }

.social-links { display: flex; align-items: center; gap: 12px; }

.social-links a {
  display: flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  color: var(--white);
  transition: transform var(--transition), background 150ms, color 150ms;
}

.social-links a:hover { border-color: var(--pink); background: var(--pink); color: var(--wine-dark); transform: translateY(-3px) rotate(-6deg); }

.footer-bottom { padding-top: 22px; border-top: 1px solid rgba(255, 255, 255, 0.16); color: rgba(255, 255, 255, 0.6); font-size: 13px; text-align: center; }

/* ---------- 17. ANIMATIONS ---------- */

@keyframes panelFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes floaty { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-14px) rotate(12deg); } }

/* ---------- 18. TABLET ---------- */

@media (max-width: 960px) {
  .nav { width: min(100% - 48px, 1320px); gap: 16px; }
  .nav-links { gap: 2px; }
  .nav-links a { padding: 8px 12px; font-size: 15px; }
  .hero-inner { grid-template-columns: 1fr 1fr; gap: 38px; }
  .mission, .story-block, .involve-layout { grid-template-columns: 1fr; gap: 40px; }
  .event-detail { grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr); gap: 30px; }
  .events-grid, .resource-grid { grid-template-columns: repeat(2, 1fr); }
  .feature-grid, .values-grid, .pillar-grid { grid-template-columns: repeat(2, 1fr); }
  .feature-card.center { margin-top: 0; }
  .footer-top { gap: 35px; }
}

/* ---------- 19. MOBILE ---------- */

@media (max-width: 720px) {
  html { scroll-padding-top: 80px; }
  body { font-size: 16px; }
  .container { width: calc(100% - 40px); }
  .section { padding: 68px 0; }

  .nav { width: calc(100% - 40px); min-height: 72px; }
  .nav-logo { font-size: 24px; }
  .nav-actions > .btn { display: none; }
  .nav-toggle { display: block; }

  .nav-links {
    position: absolute;
    top: calc(100% + 3px);
    right: -20px;
    left: -20px;
    display: none;
    padding: 18px 20px 26px;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    border-bottom: 3px solid var(--blush);
    background: var(--ivory);
    box-shadow: var(--shadow-card);
  }

  .site-header.menu-open .nav-links { display: flex; }
  .nav-links a { display: block; padding: 14px 18px; font-size: 18px; }

  .nav-toggle.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
  .nav-toggle.open span:nth-child(2) { opacity: 0; }
  .nav-toggle.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

  .hero { padding: 56px 0 80px; }
  .hero-inner { grid-template-columns: 1fr; gap: 46px; }
  .hero h1 { font-size: clamp(40px, 11vw, 54px); }
  .hero p { font-size: 16px; }
  .hero-media { order: -1; }
  .hero-media .media-frame { aspect-ratio: 4 / 3; }
  .hero-badge { top: -14px; right: 12px; font-size: 14px; }
  .hero::before { left: auto; right: 24px; width: 38px; height: 38px; }
  .hero-actions { gap: 12px; }
  .hero-actions .btn { flex: 1 1 auto; }

  .page-hero { padding: 64px 0 76px; }
  .page-hero p { font-size: 16px; }

  .story-media, .involve-media { min-height: 260px; }
  .story-media img, .involve-media img { min-height: 260px; }

  .events-grid, .resource-grid, .feature-grid, .values-grid, .pillar-grid { grid-template-columns: 1fr; gap: 22px; }
  .feature-card:nth-child(1), .feature-card:nth-child(3) { transform: none; }

  .event-detail { grid-template-columns: 1fr; gap: 36px; }
  .event-sidebar { position: static; }

  .filter-tabs, .resource-tabs { justify-content: flex-start; gap: 8px; }
  .filter-tab, .resource-tab { padding: 9px 18px; font-size: 15px; }
  .involve-panel { padding: 26px 22px; }

  .footer-top { grid-template-columns: 1fr 1fr; gap: 35px 25px; }
  .footer-brand { grid-column: 1 / -1; }
}

@media (max-width: 420px) {
  h1 { font-size: 39px; }
  h2 { font-size: 30px; }
  .hero-actions { flex-direction: column; }
  .hero-actions .btn { width: 100%; }
  .footer-top { grid-template-columns: 1fr; }
  .footer-brand { grid-column: auto; }
}

/* ---------- 20. REDUCED MOTION ---------- */

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}
