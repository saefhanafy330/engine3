MAKINA — Automotive Engine Reference Website
UI/UX Design Prompt

─────────────────────────────────────────

PROJECT OVERVIEW
─────────────────────────────────────────
Design a premium dark automotive reference 
website called MAKINA — the world's most 
comprehensive visual encyclopedia for 
internal combustion engines (ICE).

Phase 1 scope: ICE Engines only
(Electric & Hybrid phases added later)

The experience should feel like walking into 
a high-end automotive museum at night — 
cinematic, precise, and deeply immersive.

─────────────────────────────────────────
BRAND PERSONALITY
─────────────────────────────────────────
- Premium but approachable
- Engineering precision meets cinematic art
- Dark, industrial, powerful
- Built for enthusiasts AND curious beginners
- Feels like it was made by someone who 
  genuinely loves engines

Think: intersection of Rolls-Royce 
craftsmanship × NASA technical precision 
× RTINGS.com data depth

─────────────────────────────────────────
VISUAL DIRECTION
─────────────────────────────────────────
Color Palette:
  Primary BG     →  #080808 (near black)
  Secondary BG   →  #111111
  Card Surface   →  #141414
  Border         →  #1E1E1E
  Orange Accent  →  #F97316 (main CTA)
  Orange Dim     →  #7C3A0E (subtle glow)
  White Primary  →  #F0F0F0
  White Muted    →  #888888
  White Faint    →  #333333

Typography:
  Display Font   →  Barlow Condensed
                    (700 weight, wide tracking)
                    Used for: engine names,
                    hero titles, section labels
  
  Body Font      →  DM Mono or IBM Plex Mono
                    (400/500 weight)
                    Used for: specs, data,
                    measurements — feels 
                    technical and precise
  
  UI Font        →  Barlow
                    (400/500 weight)
                    Used for: descriptions,
                    navigation, labels

Texture & Depth:
  • Subtle carbon fiber texture on hero bg
  • Thin 1px horizontal rule dividers
  • Orange glow/bloom on key 3D renders
  • Slight vignette on section edges
  • Grid dot pattern at very low opacity
    in backgrounds (technical blueprint feel)

─────────────────────────────────────────
UI STYLE REFERENCE
─────────────────────────────────────────
Take inspiration from:
  
  • Bugatti.com       → cinematic product 
                        presentation, darkness,
                        dramatic lighting
  
  • RTINGS.com        → data structure, 
                        spec tables, filters,
                        comparison tools
  
  • Linear.app        → clean dark UI, sharp
                        typography, minimal 
                        but functional
  
  • Need For Speed UI → orange accents, 
                        speed, dark energy
  
  • NASA Technical    → mono fonts, data 
    Documents           density, precision

─────────────────────────────────────────
USER EXPERIENCE PRINCIPLES
─────────────────────────────────────────

1. THE ENGINE IS THE HERO
   Every page centers around the 3D engine
   render. UI elements frame it, never 
   compete with it. The engine floats in 
   darkness, lit dramatically from below 
   and sides with orange-warm light.

2. SCROLL = DISCOVERY
   Scrolling through an engine page is a 
   journey, not a list:
   • Engine emerges from darkness
   • Parts illuminate one by one
   • Specs reveal with staggered animation
   • Car models appear grouped by category
   • Price ranges slide in last

3. INTERACTION = EDUCATION
   The 3D render has clickable hotspots:
   Click a part → panel slides in with 
   name, function, and fun fact.
   Parts include: Pistons, Crankshaft,
   Camshaft, Turbocharger, Intake Manifold,
   Exhaust Headers, Oil Pan, Timing Chain

4. SOUND AS IDENTITY
   Each engine card has a subtle audio 
   button. Tap it to hear that engine's 
   signature sound — idle or rev.
   V8 rumble, Rotary scream, Flat-6 bark.
   This is MAKINA's most memorable feature.

5. DATA FEELS ALIVE
   No static tables. Specs animate in.
   HP bars fill left to right.
   Fuel consumption gauge animates.
   Torque curve draws itself.
   Numbers count up when entering viewport.

6. ZERO FRICTION NAVIGATION
   User always knows where they are.
   One persistent top nav.
   Breadcrumb on engine detail pages.
   Fixed "Compare" button bottom-right.
   Engine family sidebar on desktop.

─────────────────────────────────────────
SITE STRUCTURE & PAGES
─────────────────────────────────────────

PAGE 1 — HOMEPAGE
  Hero:
  • Full-screen dark scene
  • Floating 3D engine render (center)
  • "MAKINA" in massive Barlow Condensed
  • Tagline: "KNOW YOUR ENGINE"
  • Subtle particle/smoke animation bg
  • Cursor moves → engine shifts slightly
    (parallax effect)
  
  Below Hero:
  • Engine Family Grid (6 families)
    Inline / V / W / Flat / Rotary / Special
  • Each family card: dark surface, 
    family icon, count of engines inside
  • Hover → orange left border appears,
    card lifts slightly

  Stats Bar:
  • 12 Engine Types  |  180+ Car Models
  • 9 Price Ranges   |  Full Spec Database

  Featured Engine:
  • One highlighted engine each section
  • Large format, cinematic presentation

─────────────────────────────────────────
PAGE 2 — ENGINE FAMILY PAGE
  Example: /engines/v-family

  Layout:
  • Left sidebar: all engines in family
    (V6 / V8 / V10 / V12)
  • Main area: engine cards grid
  
  Each Engine Card:
  • 3D render image (dark bg, orange lit)
  • Engine name (Barlow Condensed, 28px)
  • Config tag: "V-SHAPE · 8 CYL · 90°"
  • Three key specs visible:
    HP Range / Displacement / Fuel avg
  • "EXPLORE" button → detail page
  • Sound icon → plays engine sound
  • Hover: card rises, orange glow border

─────────────────────────────────────────
PAGE 3 — ENGINE DETAIL PAGE
  Example: /engines/v8

  Section A — Hero
  • Engine name massive: "V8"
  • Subline: "Eight Cylinder · V-Shape 90°"
  • 3D engine render, slowly rotating
  • Orange accent lighting
  
  Section B — Quick Specs Bar
  Fixed horizontal bar showing:
  [CYLINDERS: 8] [DISP: 4.0–6.2L] 
  [HP: 400–760] [TORQUE: 500–880Nm]
  [FUEL: 13–20 L/100km]
  All in mono font, pill-style tags

  Section C — Interactive 3D View
  • Engine render with labeled hotspots
  • Click any part → side panel opens
  • Panel shows: part name, what it does,
    fun technical fact
  • Hotspot parts: 8 key components

  Section D — Performance Ratings
  Visual rating bars (animated on scroll):
  Power Output    ████████░░  8/10
  Fuel Efficiency ████░░░░░░  4/10
  Smoothness      ███████░░░  7/10
  Reliability     ██████░░░░  6/10
  Sound Rating    ██████████  10/10
  Tuning Potential████████░░  8/10

  Section E — Cars Database
  Organized by category tabs:
  [MUSCLE] [LUXURY] [PERFORMANCE SUV] 
  [SUPERCAR] [SPORTS TRUCK]
  
  Each car entry shows:
  • Car name + model year range
  • HP in this configuration
  • Price range
  • Small car thumbnail (future phase)
  
  Section F — Engine vs Others
  Quick comparison strip:
  How does V8 compare to V6 and V10?
  Three columns, key differences highlighted

─────────────────────────────────────────
PAGE 4 — COMPARE PAGE
  /compare

  Step 1: Pick Engine A (dropdown)
  Step 2: Pick Engine B (dropdown)
  
  Result: Side by side
  • Both 3D renders visible
  • Spec bars animate simultaneously
  • Winner highlighted per category
  • Shared cars list at bottom

─────────────────────────────────────────
PAGE 5 — GLOSSARY
  /glossary

  A–Z index on left
  Cards on right:
  • Term in orange (Barlow Condensed)
  • Definition in body font
  • "Found in:" links to engine pages
  • Search bar at top

─────────────────────────────────────────
MICRO-INTERACTIONS & ANIMATIONS
─────────────────────────────────────────
- Page load: MAKINA logo assembles from
  letters with slight stagger
- Engine cards: hover lifts 4px + 
  orange left border slides in
- Spec bars: fill animation on scroll
  enter, ease-out timing
- Numbers: count up animation (0 → 760hp)
- Sound button: pulse ring when active
- Navigation: active item gets orange 
  dot indicator below
- Cursor: custom cursor — small orange
  crosshair on dark sections
- Hotspots on 3D: subtle pulse animation
  to invite interaction
- Scroll: smooth inertia scrolling 
  (Lenis library)
- Section transitions: fade + slight 
  upward drift (16px, 0.4s ease)

─────────────────────────────────────────
RESPONSIVE BEHAVIOR
─────────────────────────────────────────
Desktop (1280px+):
  Full 3D experience, sidebar navigation,
  side-by-side layouts

Tablet (768–1280px):
  3D render above, specs below
  Collapsed sidebar → hamburger

Mobile (< 768px):
  3D render as hero image (static)
  Specs in vertical accordion
  Sound button prominent
  Compare feature simplified

─────────────────────────────────────────
TECHNICAL STACK SUGGESTED
─────────────────────────────────────────
3D Engine Renders  → Three.js / Spline
Scroll Animations  → GSAP + ScrollTrigger
Sound Player       → Howler.js
Smooth Scroll      → Lenis
Fonts              → Google Fonts
  (Barlow Condensed + Barlow + IBM Plex Mono)
Icons              → Lucide or Phosphor
Hosting            → GitHub Pages (free)
Build              → Vanilla HTML/CSS/JS
                     (no framework needed
                     for Phase 1)

─────────────────────────────────────────
PHASE ROADMAP
─────────────────────────────────────────
Phase 1 (NOW):
  ✅ ICE Engines complete
  ✅ All specs + car database
  ✅ 3D renders per engine
  ✅ Sound player
  ✅ Compare tool
  ✅ Glossary

Phase 2 (LATER):
  ⬜ Electric Motors section
  ⬜ Hybrid Systems section
  ⬜ ICE vs EV comparison page
  ⬜ Engine Timeline (1885–2025)

Phase 3 (FUTURE):
  ⬜ Arabic language toggle
  ⬜ User submissions / corrections
  ⬜ Engine of the Month editorial
  ⬜ Mobile app version

─────────────────────────────────────────
TONE OF VOICE
─────────────────────────────────────────
- Technical but not boring
- Confident, never arrogant
- Short sentences. Data first.
- No filler words.
- Arabic support in labels (Phase 3)

Example copy style:
  "V8. Eight cylinders. Iconic sound.
   The engine that defined American muscle
   and still powers the world's fastest 
   production trucks."

─────────────────────────────────────────
SUCCESS METRICS FOR THE DESIGN
─────────────────────────────────────────
A great MAKINA page should make the user:
  1. Say "wow" in the first 3 seconds
  2. Click a hotspot out of curiosity
  3. Play the engine sound
  4. Stay longer than 3 minutes
  5. Come back to compare another engine
─────────────────────────────────────────