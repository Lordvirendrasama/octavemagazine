# RAGA MAGAZINE — Master Design & Product Architecture (`DESIGN.md`)

> **Version**: 2.0 (Mobile-First Tiranga Revision)  
> **Project**: **Raga Magazine** (`ragamagazine.com`) — Music Journalism, Longform Reviews, Live Sessions & Video Docs, Spotify-Driven Top 10 Charts, and Listening Club Hub  
> **Visual Lineage**: Forensic reverse-engineering of **tubik UX / tubik**'s *"Case Study: Community Website Design"* (`MM.GOAT.COM`, Dribbble Shots `25660389`, `25654484`, `25648671`, `25625628`) re-engineered into an unapologetic **Indian Flag (Tiranga) + Editorial Pop-Art** palette and elevated into the **single best music magazine in the universe**.

---

## Table of Contents
1. [Forensic Breakdown of the Reference Design System](#1-forensic-breakdown-of-the-reference-design-system)
2. [Raga Magazine Brand Philosophy: The Tiranga & *Prahar* Concept](#2-raga-magazine-brand-philosophy-the-tiranga--prahar-concept)
3. [Color System: Indian Flag Core + Harmonized Editorial Palette](#3-color-system-indian-flag-core--harmonized-editorial-palette)
4. [Typography System & Kinetic Text Rules](#4-typography-system--kinetic-text-rules)
5. [Spatial Layout, Alignment, Placement & Component Anatomy](#5-spatial-layout-alignment-placement--component-anatomy)
6. [Complete Animation & Motion Choreography Spec](#6-complete-animation--motion-choreography-spec)
7. [Page-by-Page Architecture: Landing Cover to Deep Archives](#7-page-by-page-architecture-landing-cover-to-deep-archives)
8. [The Universe-Best Music Magazine Feature Matrix](#8-the-universe-best-music-magazine-feature-matrix)
9. [Technical Stack, Media Pipeline & Performance Standards](#9-technical-stack-media-pipeline--performance-standards)
10. [Implementation Checklist & Build Phases](#10-implementation-checklist--build-phases)

---

## 1. Forensic Breakdown of the Reference Design System

Every visual token, layout proportion, micro-glyph, and motion curve in this spec originates from a frame-by-frame audit of the reference Dribbble showcase (`25660389`), its interactive videos (`Video 1` desktop scroll reel and `Video 2` video-carousel-to-fullscreen player), its three sibling mobile/carousel shots (`25654484`, `25648671`, `25625628`), and the supplied multi-device grid screenshot.

### 1.1 Exact Observed Visual Language (Reference Baseline)
- **Quantized Color Signature (sampled directly from the supplied screenshot)**:
  - Deep Organic Olive Frame: `#404820` / `#444823`
  - Warm Editorial Paper Cream: `#E8E8D8` / `#F3EAE3`
  - Acid Chartreuse / Electric Lime: `#E0F860` / `#E0F068`
  - Neon Magenta / Fuchsia Glow: `#F060F0` / `#F060F8` (fading to `#FEAED1` in soft gradients)
  - Deep Stage Cobalt / Cinema Navy: `#003870` / `#004080` / `#000818`
  - Charcoal Vinyl Ink: `#080808` / `#101008`
- **Structural DNA**:
  1. **Translucent Top Utility Bar** over a soft top-edge radial color bloom: comma-separated lowercase-tracked micro-links on the left (`Events, Services, Gallery, Us`), bold condensed center wordmark (`MM.GOAT.COM`), single right contact link + high-contrast rounded `...` pill button.
  2. **Staggered Dual-Line Kinetic Hero**: Full-bleed monochrome/warm-tinted lifestyle hero image, two massive condensed lines horizontally offset from each other (Line 1 shifted slightly left, Line 2 shifted slightly right) resolving from blurred bloom to sharp type, anchored by a **centered hairline-bordered rounded video card** (`PLAY / 00:03:18`).
  3. **Wall-to-Wall Color-Block Manifesto with Inline Embedded Media**: Saturated solid backdrop holding giant tight-leading uppercase typography where **3 rounded-rectangle photos sit inline directly inside the text run** like living glyphs, followed by a `1px dashed` 3-column numbered strip (`01 | 02 | 03`).
  4. **Overlapping Staggered Photo Collage on Paper Cream**: 3 glowing 5-point stars (`★ ★ ★`), uppercase editorial lead, horizontal overlapping strip of 6 rounded-corner photos at staggered vertical `translateY` offsets, massive left-aligned dark condensed headline, and a right-aligned pill CTA (`SEE ALL PICTURES ->`) paired with two overlapping thumbnails.
  5. **Viewfinder Video Carousel & Fullscreen Zoom (`STAND-UP` / `SURFING`)**: Dark stage backdrop cross-fading to match the active clip, 4 `+` crosshair markers pinned to the 4 outer corners, giant glowing top title, horizontal card track where side cards dim (`~0.45` opacity) and the **center active card is locked inside 4 detached L-shaped corner reticles (`┌ ┐ └ ┘`)**, plus a click-to-fullscreen zoom revealing a circular `BACK` button, stacked location/year list, and `PAUSE 00:03:22` timer.
  6. **Gradient-Melted Events Horizon with Dashed Timeline**: An architectural bridge photo fading smoothly into a saturated full-bleed color band featuring 3 glowing stars, a 3-line glowing headline, a **full-width `1px dashed` horizontal timeline** carrying two centered overlapping thumbnails, and 3 equal-width dashed columns (`01`, `02`, `03`).
  7. **Signature Bento & Mobile Variations**:
     - `SOME FUFU / STUFF TO PLAY`: 2-column grid carved by `1px dashed` vertical & horizontal intersecting axes.
     - `EXPO + INK / PLACE`: Vertical multi-stop mesh gradient poster with `+` typographic joiner, centered rounded B&W portrait, bold date/venue, and hairline outlined `I'LL BE THERE` pill CTA.
     - `LAST EVENT 41°24'12.2"N 2°10'26.5"E`: Floating solid rounded GPS-coordinate pill overlapped on its upper-right edge by a framed thumbnail.
     - `REEZE TEMPO LAYLA / ANY PLACE`: Stacked modular rounded blocks (header pill with mini-square avatar -> big rounded feature photo -> `01` indexed micro-copy card) separated by paper-cream gutters.
     - `ANY PLACE`: Giant vertical condensed display stack overlapped by ~10 translucent pastel 5-point stars (`★`) and an underlined `SEE EVENT DETAILS` link.
     - `CREATING AN UPLIFTING COMMUNITY`: Centered portrait centered squarely over intersecting full-bleed `1px dashed` crosshairs + `CH.01_GET ACQUAINTED` chapter footer tag.
  8. **Monumental Bleed Footer**: Asymmetric 4-column editorial directory on paper cream above an **edge-to-edge oversized glowing wordmark** anchored flush to the bottom edge.

---

## 2. Raga Magazine Brand Philosophy: The Tiranga & *Prahar* Concept

In classical Indian music theory, a **raga** (*"that which colors the mind"*) is not just a scale—it is a living emotional and temporal organism tied to a **Prahar** (time-of-day window: Dawn, Afternoon, Dusk, Midnight) and a **Rasa** (emotional essence: Wonder, Devotion, Rebellion, Melancholy, Euphoria).

**Raga Magazine** unites:
- **The Cultural Authority** of *Pitchfork* & *The Wire*,
- **The Visual Electricity** of *tubik*'s brutalist-editorial zine UI,
- **The Live Performance Soul** of *Boiler Room* & *NPR Tiny Desk*, and
- **The Pride & Aesthetics of the Tiranga**—reimagined for global music culture without clichés.

### Core Editorial & Design Ethos
1. **Unapologetically Music-First, Community-Rooted**: Built around the exact *"Uniting Kindred Spirits"* community ethos—reviews, essays, live video sessions, and Top 10 charts exist to start listening clubs, debates, and real-world gigs.
2. **Global Soul, Indian Spine**: Covers indie, classical crossover, hip-hop, jazz, ambient, electronic, rock, and global underground scenes, anchored visually by Indian-rooted warmth, typography density, and Tiranga discipline.
3. **Zero Passive Content**: Every headline, album cover, Top 10 row, and video frame is playable, annotated, and collectible into a listener's **Crate**.

---

## 3. Color System: Unified 4-Color Indian Flag (*Tiranga*) Editorial Palette

To maintain a disciplined, luxury music-magazine identity without clashing neons, **ragamagazine.com** uses a strict **4-color Tiranga palette** across every page and graphic:

### 3.1 Master Token Table

| Token Name | Hex | Role & Origin |
| :--- | :--- | :--- |
| `--raga-khadi` | `#F7F3EB` | **Primary Canvas (Tiranga Paper White)**: Warm ivory editorial paper for reviews, Top 10 charts, and spacious mobile-first reading. |
| `--raga-white` | `#FFFDF9` | **Elevated Card Surface**: Crisp card container against Khadi Ivory. |
| `--raga-navy` | `#0B1538` | **Deep Anchor (Ashoka Chakra Midnight Navy)**: Header, Hero cover, Video Vault stage, Spotify player frame, and Footer. |
| `--raga-ink` | `#121622` | **Charcoal Body Ink**: High-contrast readable typography on Khadi surfaces. |
| `--raga-saffron` | `#FF671F` | **Primary Brand Accent (Tiranga Kesari Saffron)**: Primary CTAs, editorial manifesto band, Top 10 ranks, and active reticles. |
| `--raga-green` | `#046A38` | **Secondary Brand Accent (Tiranga India Green)**: Listening Clubs horizon, `ESSENTIAL` / rising `▲` badges, and Spotify action links. |

### 3.2 Audio & Music Source
- Zero synthetic placeholder tracks: all magazine music discovery connects directly to an official **Spotify Playlist** configured in `src/config/site.ts` (`spotifyPlaylistUrl`) or connected live via the Spotify Rotation module.

---

## 4. Typography System & Kinetic Text Rules

The Dribbble reference relies on an extreme contrast between **ultra-compressed, wall-to-wall brutalist display headers** and **tiny, razor-sharp technical micro-copy**.

### 4.1 Font Pairing Stack
| Role | Primary Recommendation | Fallback / Open-Source Equivalent | Characteristics |
| :--- | :--- | :--- | :--- |
| **Display Brutalist** (`--font-display`) | **Druk Cond Super** or **Anton** | **Big Shoulders Display (800/900)** or **Barlow Condensed (800)** | Tall, ultra-condensed grotesque, zero ascender waste, all-caps |
| **Editorial Body & UI** (`--font-sans`) | **Neue Haas Grotesk** / **Plus Jakarta Sans** | **Inter** / **DM Sans** | Crisp geometric clarity for longform essays & comma-nav |
| **Longform Reader Mode** (`--font-serif`) | **Newsreader** / **Instrument Serif** | **Literata** | Optional toggle for 3,000-word essays in Reader Mode |
| **HUD / Timestamps / Index** (`--font-mono`) | **JetBrains Mono** | **Space Mono** | Tabular numbers for `00:03:18`, BPM, GPS coords, `CH.01` |

### 4.2 Exact Scale, Tracking & Line-Height Rules
1. **Monumental Wordmark (`RAGA` Footer / Cover)**:
   - Size: `clamp(7rem, 24vw, 26rem)` | Line-height: `0.78` | Letter-spacing: `-0.04em` | Uppercase.
   - Effect: Outer glow `text-shadow: 0 0 42px rgba(236, 38, 120, 0.55), 0 0 14px rgba(255, 107, 26, 0.35)`.
2. **Hero Stacked Kinetic Headline (`FREQUENCIES THAT / COLOR THE MIND`)**:
   - Size: `clamp(3.25rem, 9.5vw, 8.5rem)` | Line-height: `0.86` | Letter-spacing: `-0.025em` | Uppercase.
   - **Signature Offset Placement**: Line 1 `transform: translateX(-4%)`, Line 2 `transform: translateX(6%)` on desktop; centered stack on mobile.
   - Glow: `text-shadow: 0 0 28px rgba(255, 210, 63, 0.65)`.
3. **Manifesto Inline-Media Wall (`H2` Full-Bleed)**:
   - Size: `clamp(2.2rem, 5.4vw, 5.2rem)` | Line-height: `0.94` | Letter-spacing: `-0.015em` | Uppercase, justified/wall-to-wall rhythm.
4. **Section Category Display (`LIVE SESSIONS` / `TOP 10` / `REVIEWS`)**:
   - Size: `clamp(2.5rem, 6vw, 5.5rem)` | Line-height: `0.88` | Letter-spacing: `-0.02em`.
5. **Micro-Editorial / Numbered Stripping (`01 — ...`)**:
   - Size: `0.6875rem` to `0.75rem` (`11px–12px`) | Line-height: `1.35` | Letter-spacing: `+0.06em` | Font-weight: `600` | Uppercase! This tiny, widely tracked uppercase micro-copy contrasting against `9rem` display letters is **mandatory** for the authentic Tubik aesthetic.
6. **Top Bar Comma-Nav**:
   - Size: `0.75rem` (`12px`) | Sentence case (`Reviews, Videos, Top 10, Sessions, Clubs`) | Warm Khadi `rgba(245, 239, 228, 0.88)`.

---

## 5. Spatial Layout, Alignment, Placement & Component Anatomy

Every element in the reference follows strict spatial rules—breaking grids intentionally only where media overlaps text.

### 5.1 Translucent Atmospheric Header (`<TopNav />`)
- **Placement**: `position: fixed; top: 0; inset-x: 0; z-index: 50; height: 56px; padding: 0 24px`.
- **Backdrop**: Not a solid bar! Transparent over a full-width top edge radial mist (`height: 110px; pointer-events: none; background: radial-gradient(ellipse at top center, rgba(236,38,120,0.45) 0%, rgba(255,107,26,0.22) 45%, transparent 80%)`) that transitions subtly to blurred glass (`backdrop-filter: blur(10px)`) once scrolled past the hero.
- **3-Zone Alignment**:
  - **Left**: `Reviews, Videos, Top 10, Clubs` (comma-separated inline links, `gap: 4px`, hover turns `--raga-haldi-glow`).
  - **Center**: Absolute-centered `RAGAMAG.IN` in bold condensed uppercase (`--raga-haldi-glow` or `--raga-kesari`), acting as Home link + live "On Air" pulse dot if audio is playing.
  - **Right**: `Submit / Pitch` text link + **`...` Pill Button** (`background: #FFD23F; color: #172B1C; border-radius: 999px; padding: 4px 12px; font-weight: 900`). Clicking `...` opens the **Raga Command & Crate Drawer** (Search, Prahar Mode Switcher, Saved Crate, Issue Archive).

### 5.2 Hero Inset Video Preview Card (`PLAY 00:03:18`)
- **Placement**: Centered horizontally (`left: 50%; transform: translateX(-50%)`), anchored vertically over the lower-middle focal apex of the hero image (`bottom: 14%`).
- **Dimensions**: `width: clamp(200px, 22vw, 310px); aspect-ratio: 16 / 10`.
- **Styling**: `border-radius: 16px`, `border: 1.5px solid #FFD23F`, `overflow: hidden`, subtle vignette overlay `rgba(6, 14, 64, 0.35)`.
- **Internal Overlay**: Centered mono stack: `PLAY` (`10px`, bold, tracking `0.14em`) over `00:03:18` (`11px`, tabular-nums) in `#FFD23F`. Clicking immediately expands into the Fullscreen Video Stage!

### 5.3 Inline-Photo Manifesto Paragraph (`<InlineMediaFlow />`)
- **Anatomy**: A single dense uppercase paragraph where `<span>` text chunks interleave with `<button class="inline-thumb">` media pills.
- **Inline Thumbnail Specs**:
  - `display: inline-flex; vertical-align: middle; width: clamp(64px, 7.5vw, 124px); height: clamp(42px, 4.8vw, 76px); border-radius: 12px; margin: 0 0.22em; overflow: hidden; border: 1.5px solid #172B1C`.
  - Hovering an inline thumbnail plays a 4-second silent loop or audio preview of that featured artist/album; clicking opens the review!
- **Bottom 3-Column Strip (`01 | 02 | 03`)**:
  - Separated by vertical `border-left: 1px dashed rgba(23, 43, 28, 0.45)`.
  - Each column shows bold condensed index (`01`, `02`, `03`) + 2–3 lines of uppercase micro-copy explaining Raga's core pillars (*01: Unfiltered Album Criticism*, *02: Live Video Sessions*, *03: Community Listening Clubs*).

### 5.4 Overlapping Staggered Photo Collage (`<CollageShowcase />`)
- **Placement**: Horizontally spans edge-to-edge (overflowing `24px` past container margins on desktop) across `Khadi #F5EFE4`.
- **Stagger Rules**: 6 vertical portrait cards (`aspect-ratio: 3 / 4`, `border-radius: 16px`, `margin-left: -18px` overlap).
- **Vertical Offsets**: Alternating `translateY` offsets (`[-12px, +26px, -24px, +16px, -6px, +22px]`) + subtle angle variance (`-1.5deg` to `+1.5deg` optional on hover).
- **Corner Companion Header**: Top-left/center displays **3 glowing 5-point stars (`★ ★ ★`)** in `#EC2678` beside 4 lines of indented uppercase micro-copy.
- **Bottom Action Row**: Giant left-aligned `#172B1C` condensed headline (`UNITING KINDRED EARS AND / AIDING YOUR SEARCH FOR SOUND`) + right-aligned `#FFD23F` pill button (`EXPLORE ALL REVIEWS ->`) paired with 2 tiny overlapping `48×48px` square review thumbnails.

### 5.5 Viewfinder Video Carousel & HUD (`<VideoStage />`)
- **Stage Canvas**: Full-bleed `100vw`, `min-height: 88vh`, deep Chakra Navy `#060E40` with blurred ambient video frame (`filter: blur(28px) brightness(0.42) scale(1.1)`).
- **4 Corner `+` Crosshairs**: Pinned `24px` from all 4 stage corners (`+` in `#FFD23F`, `16px` monospace, `pointer-events: none`).
- **Active Reticle Card (`┌ ┐ └ ┘`)**:
  - Track holds 5+ `16:10` rounded cards (`border-radius: 16px`).
  - Inactive side cards: `transform: scale(0.88); opacity: 0.42; filter: saturate(0.6)`.
  - Active center card: `transform: scale(1.0); opacity: 1; border: 1.5px solid #FFD23F`.
  - **Detached 4-Corner L-Brackets**: Positioned `-10px` outside the center card's 4 corners (`width: 18px; height: 18px; border-color: #FFD23F; border-width: 2px; border-radius: 4px`), remaining stationary while cards slide beneath them!
  - Inside active card: centered `PLAY / 00:04:12` + tiny Raga/City tag.

### 5.6 Dashed Timeline & 2-Column Split Grids
- **Events Horizon Timeline**:
  - Full-width `border-top: 1px dashed rgba(255, 210, 63, 0.55)` bisecting the section vertically.
  - **2 Overlapping Rounded Thumbnails** (`72×72px`, `border-radius: 14px`) sit directly *on* the dashed line (`transform: translateY(-50%)`).
  - Below: 3 equal columns separated by `1px dashed` vertical dividers: `01 — 14 FEB./26 | MUMBAI, IN | CHAKRA ROOFTOP SESSION`, `02 — 01 MAR./26 | BENGALURU, IN | VINYL LISTENING CLUB`, `03 — 22 MAR./26 | LONDON, UK | DIASPORA RAGA NIGHT`.
- **2-Column Dashed Split (`TOP 10 TRACKS / VIDEO PICKS` — modeled on `SOME FUFU / STUFF TO PLAY`)**:
  - Full-bleed `#FFD23F` (or `#F5EFE4`) container bisected vertically (`50% | 50%`) and horizontally below headers by `1px dashed` lines, creating a crisp editorial broadsheet quadrant layout!
- **GPS Floating Pill (`LAST SESSION 19°04'33.9"N 72°52'39.7"E`)**:
  - Bottom-left floating pill (`background: #FFD23F; color: #172B1C; border-radius: 18px; padding: 14px 22px`), overlapped at top-right by an inset `68×68px` rounded-square venue thumbnail with `1.5px` matching border.
- **Crosshair Portrait Frame (`CH.01_GET ACQUAINTED`)**:
  - Full-bleed horizontal and vertical `1px dashed` lines intersecting precisely at the center of a featured artist portrait card (`z-index: 1` lines, `z-index: 2` card).

---

## 6. Complete Animation & Motion Choreography Spec

Built with **Lenis** (buttery inertia scroll) + **GSAP / Motion (Framer Motion)** + **Web Animations / View Transitions API**. Every curve respects `prefers-reduced-motion`.

| # | Animation Name | Trigger | Exact Motion Choreography & Timing |
| :--- | :--- | :--- | :--- |
| **1** | **Kinetic Bloom Headline Reveal** | Hero Page Load (`t = 0.1s`) | Headline lines start at `filter: blur(22px); opacity: 0; letter-spacing: 0.08em; text-shadow: 0 0 60px #FFD23F`. Over `900ms` (`cubic-bezier(0.16, 1, 0.3, 1)`), Line 1 snaps sharp (`blur(0px)`), staggered `140ms` ahead of Line 2 (replicating the exact mid-transition frame visible in Video 1). |
| **2** | **Inline Photo Glyph Pop-In** | Scroll Intersection (`threshold: 0.25`) | Manifesto text fades up uniformly; the 3 inline photo pills pop from `scale(0.4) rotate(-4deg)` to `scale(1) rotate(0deg)` with `450ms` spring overshoot (`stiffness: 320, damping: 22`) and `90ms` stagger. |
| **3** | **Collage Differential Parallax** | Continuous Scroll (`useScroll`) | Each of the 6 overlapping collage cards moves at a distinct scroll velocity (`y: -25px -> +25px` alternating by index). Hovering any card smoothly elevates its `z-index`, scales `1.04`, and plays an optional 3-second track snippet! |
| **4** | **Reticle Lock-On Carousel Slide** | Next/Prev Click, Drag, or Arrow Keys | Track slides horizontally (`550ms`, `cubic-bezier(0.22, 1, 0.36, 1)`). **Crucial detail**: The 4 `┌ ┐ └ ┘` L-brackets briefly expand outward by `+8px` (`180ms`) during slide motion, then snap tight (`-8px`) around the newly centered card (`220ms`), while the blurred stage background + top category headline cross-fade (`400ms`). |
| **5** | **FLIP Fullscreen Video Zoom** | Click Active Reticle Card or Hero Inset Card | Uses **Layout FLIP** (`layoutId` or `getBoundingClientRect()`): the rounded card smoothly morphs from its exact viewport coordinates to `100vw × 100vh` (`border-radius: 16px -> 0px`, `520ms`, `cubic-bezier(0.19, 1, 0.22, 1)`). At `t + 260ms`, HUD overlays fade in: top-left `BACK` circle, top-center stacked city/year index, bottom-center `PAUSE 00:03:22` scrubber, and 4 corner `+` markers stay locked. Clicking `BACK` reverses the FLIP identically. |
| **6** | **Gradient Bridge Cross-Melt** | Scroll into Events Horizon | The bridge/venue photograph translates slowly (`scale(1.06 -> 1.0)`) while a soft vertical gradient mask expands downward, melting the photographic bottom edge seamlessly into solid `#138808` (India Green) or `#EC2678` (Rani Pulse). |
| **7** | **Star Cluster Twinkle & Scatter** | Hover / Scroll | The 3-star section icons (`★ ★ ★`) pulse sequentially in `text-shadow` bloom (`1.8s` loop). On the `ANY PLACE` / Genre Poster, the ~10 floating pastel stars drift gently (`±6px` vertical float + `±4deg` rotation) on mouse-move parallax! |
| **8** | **Dashed Timeline Scrub** | Scroll through Events | A subtle glowing Kesari dot travels along the horizontal `1px dashed` timeline proportional to scroll progress, snapping briefly at `01`, `02`, `03`. |
| **9** | **Live Audio Dashed Visualizer** | Audio Playing | In the docked bottom mini-player and beside active Top 10 rows, 12 vertical `1px dashed` equalizer bars animate in real time driven by Web Audio API `AnalyserNode` frequency bins. |

---

## 7. Page-by-Page Architecture: Landing Cover to Deep Archives

### 7.1 Landing Cover (`/`) — The Editorial Rollercoaster
Follows an unbroken high-contrast color-surface rhythm so the eye never fatigues:
1. **Hero (`Chakra Navy / Sepia Concert Footage + Saffron-Rani Top Bloom`)**: Featured video documentary / issue cover + staggered kinetic headline + `PLAY 00:03:18` inset card.
2. **Manifesto (`Haldi Glow #FFD23F` + `Deep Mehndi #172B1C` ink)**: Inline artist/vinyl photos embedded in headline + `01 | 02 | 03` dashed feature strip.
3. **Album Reviews & Essays Collage (`Khadi #F5EFE4`)**: `★ ★ ★` header + 6 overlapping review/artist covers + `UNITING KINDRED EARS` + `EXPLORE ALL REVIEWS ->` + 3 Hero Review Cards with Raga `9.2` score circles.
4. **Raga Video Vault Stage (`Chakra Navy #060E40`)**: Interactive `STAND-UP`-style carousel cycling across **`LIVE SESSIONS`**, **`CRATE DIGS`**, **`STUDIO BREAKDOWNS`**, and **`FESTIVAL DOCS`** with full FLIP zoom player.
5. **The Official Raga Top 10 Split (`Haldi Glow #FFD23F` + `1px dashed` 2-Column Broadsheet)**: Left column = **Top 10 Tracks of the Week** (instant play buttons + rank delta `▲ +3`); Right column = **Top 10 Albums & Essential Videos**, transitioning directly into an interactive **`ANY PLACE / EVERY SOUND`** star-scattered genre/scene radar!
6. **Listening Clubs & Gigs Horizon (`India Green #138808` / `Rani Pulse #EC2678`)**: `★ ★ ★` `GATHERING MOMENTUM` + dashed horizontal timeline + `01 / 02 / 03` city events + duotone `I'LL BE THERE` RSVP card + floating GPS-coordinate `LAST EVENT` pill.
7. **Footer (`Khadi #F5EFE4`)**: 4-column index + monumental glowing **`RAGA`** wordmark (`Kesari` to `Rani` gradient).

### 7.2 Dedicated Core Routes
- **`/reviews` & `/reviews/[slug]`** — Album, EP & Single Reviews + Longform Essays.
- **`/videos` & `/videos/[slug]`** — Full Video Documentary Hub, *Chakra Sessions*, and Live Performances.
- **`/top-10` & `/top-10/[issue]`** — Weekly/Monthly/All-Time Top 10 Lists + Reader Voting + "Make Your Top 10" Poster Exporter.
- **`/clubs` & `/events`** — City Listening Rooms, Gig Calendar, GPS Venue Map, & RSVP (`I'LL BE THERE`).
- **`/crate`** — Listener's saved reviews, tracks, video timestamps, and custom playlists.
- **`/submit`** — Independent Artist & Label Pitch Portal (EPKs, demo links, session submissions).

---

## 8. The Universe-Best Music Magazine Feature Matrix

To make **Raga Magazine** genuinely superior to every existing music publication on earth, implement these 7 killer systems:

### 8.1 Persistent Sonic Spine (Audio Never Stops)
- **Global Bottom Micro-Dock (`48px` tall, `Khadi` or `Chakra Navy` floating pill bar)**: Audio streams cleanly as you navigate from a review to the Top 10 page to an event RSVP.
- **Hover-to-Preview Micro-Interaction**: Hovering any album art or holding `Shift + Click` on a Top 10 row softly fades in a 30-second lossless/AAC preview with a glowing hairline progress ring around the thumbnail.
- **Full-Width Dashed Waveform Scrubber**: Replaces generic range sliders with a tactile `1px dashed` reactive frequency bar.

### 8.2 Interactive Longform Reviews ("Sonic Journalism")
- **Inline Sonic Footnotes (The Genius × NYT Upgrade)**: Highlighted phrases in an essay (e.g., *"the tabla polyrhythm flips at 02:14"* or *"that distorted fuzz bass tone"*) play the **exact 6-second timestamped audio/stem clip inline** without leaving your reading position!
- **Dual View Toggle (`Zine Mode` vs `Deep Read Mode`)**: Switch from dramatic condensed editorial layouts to a distraction-free serif Khadi reading sheet (`65ch` measure) with reading-time clock and table of contents.
- **Raga Meter & Split Critic Verdict**:
  - Score `0.0–10.0` (e.g., `9.4` in a glowing Kesari/Rani circle badge; `8.5+` earns the **"RAGA ESSENTIAL"** stamp).
  - **Polarizing Release Split**: Displays two editors' opposing 2-sentence takes side-by-side (`01 — PRO` | `02 — COUNTER`) when critics disagree!
- **Deep Album Metadata Strip**: Label, Release Date, Producer Credits (clickable to see other works reviewed on Raga), BPM range, Dominant *Rasa* (Mood), Best *Prahar* (Time to Listen), and "If You Like This, Spin Next" 3-node graph.

### 8.3 Cinema-Grade Video Vault & Session Player
- **Seamless FLIP Stage** directly honoring Video 2 (`STAND-UP` / `SURFING`).
- **Timestamped Setlist & Gear Drawer**: While a live concert or studio session plays, a sleek slide-out drawer displays:
  - Clickable song chapters (`00:00 Intro`, `04:12 Track 2`, `11:40 Encore`)
  - **Instrument & Synth ID**: Exact mics, ragas/tunings, pedals, or DAW chains visible in the session
  - **Picture-in-Picture Floating Player**: Pop the video into a draggable corner card while reading the artist's accompanying written interview below!

### 8.4 The Dynamic Top 10 Engine (Charts + Canon + Community)
- **4 Core Chart Views**:
  1. **Raga Editorial Top 10** (Weekly Tracks & Monthly Albums curated by critics)
  2. **The People's Top 10** (Verified 1-vote-per-user weekly community countdown)
  3. **Top 10 Music Videos & Live Clips** (Direct play into the Video Stage)
  4. **Canon Top 10 Lists** (Curated thematic deep-dives: *"Top 10 Indian Psychedelic Records 1968–2026"*, *"Top 10 Rainy-Night Ambient LPs"*, *"Top 10 Debuts of the Decade"*)
- **One-Click "Play Top 10 Countdown"**: Auto-plays `#10 -> #1` with 2-sentence editor liner notes displayed as dynamic subtitles!
- **Time-Machine Slider**: Scrub across past weekly issues (`ISSUE 01` through current) to see movement (`▲ +4`, `▼ -2`, `★ NEW`, `—`).
- **"Create & Export Your Top 10" Poster Studio**: Listeners rank their own 10 tracks/albums and generate a **downloadable 1080×1920 PNG poster** styled automatically in the Raga Tiranga aesthetic (complete with `★ ★ ★`, dashed borders, and `RAGA.MAG` watermark) ready to share on Instagram/X!

### 8.5 *Prahar* (Time-of-Day) & *Rasa* (Mood) Discovery Engine
- **Optional Atmospheric Theme Shift (`PRAHAR` Selector in `...` Menu)**:
  - **Morning (`Pratah`)**: Crisp Khadi White + Fresh India Green highlights (acoustic, morning ragas, ambient, folk).
  - **Daylight (`Madhyahna`)**: High-energy Haldi Glow + Kesari Saffron (upbeat indie, funk, pop, hip-hop).
  - **Dusk (`Sandhya`)**: Saffron-to-Rani gradient warmth (jazz, soul, neo-classical, downtempo).
  - **Midnight (`Nishitha`)**: Deep Chakra Navy `#060E40` dark mode with luminous Haldi/Pista highlights (electronic, techno, bass, late-night experimental).
- Clicking "Auto-Sync to Local Clock" automatically shifts Raga's featured reading shelf & suggested audio stream to match the listener's real-world hour!

### 8.6 Community "Kindred Spirits" & Listening Clubs
- **Club Chapters (`01 / 02 / 03`)**: City-specific listening sessions and album swap meets with GPS coordinates (`LAST EVENT 19°04'33.9"N`), visual event flyers (modeled on the `EXPO + INK` duotone mobile poster), and one-click **`I'LL BE THERE`** RSVP badges showing live attendee count.
- **Listener "Crates" & Profiles**: Curate public lists of reviews + tracks + video moments, earn collector badges (*First 100 Listeners*, *10 Reviews Read*, *Club Host*), and leave thoughtful timestamped comments (`02:41 — This sax solo!` instead of toxic spam).

### 8.7 Editorial Backstage & Creator Tools
- **Keyboard-First Power Navigation**: `/` opens the `...` Command Palette (instant search across artists, ragas, genres, reviews, BPM, cities); `Space` toggles audio; `J / K` steps through Top 10 ranks or review paragraphs.
- **Artist & Indie Label Submission Desk**: Structured form for unsigned artists to submit SoundCloud/Bandcamp/YouTube live clips, press photos, and tour dates straight into the editors' queue.

---

## 9. Technical Stack, Media Pipeline & Performance Standards

| Layer | Implemented Stack | Why It Fits Raga Magazine |
| :--- | :--- | :--- |
| **Framework** | **Astro (Blog Content Collections + `<ClientRouter />`)** | Pure Markdown/MDX publishing without WordPress (`src/content/*`), ultra-fast static/SSR rendering, and persistent Global Audio Spine across page transitions via `transition:persist`. |
| **Interactive Islands** | **React 19 (`@astrojs/react`) + Motion (`motion/react`)** | Powers the FLIP video-to-fullscreen stage, interactive Top 10 charts & Poster Exporter, persistent audio dock, and `...` Command Drawer with zero bloat on static reading sheets. |
| **Styling** | **Tailwind CSS v4 + CSS Custom Properties** | Effortless `Prahar` theme-token switching (`[data-prahar="midnight"]`), fluid `clamp()` typography, and razor-sharp `1px dashed` grid utilities. |
| **Video & Audio Engine** | **HTML5 Video / Canvas Generative Film + Web Audio API** | Supports MP4/HLS/YouTube video embeds plus real-time Web Audio FFT dashed frequency bars and instant track previews. |
| **Content Layer** | **Astro Content Collections (MDX + Zod Schemas)** | Typed local publishing for `reviews`, `videos`, `top10`, and `events` — zero WordPress, clean Git-based editorial workflow. |
| **Poster Exporter** | **HTML5 Canvas (`1080×1920`)** | Generates downloadable shareable Raga Top 10 Instagram Story PNGs directly in the browser. |

### Accessibility & Performance Guardrails
- **`prefers-reduced-motion`**: Automatically disables Gaussian blur entrances, floating star drifts, and scroll parallax while preserving snappy opacity fades.
- **Contrast Enforcement**: Every text-on-color combination enforced against WCAG AA (especially pairing `#172B1C` ink on `#FFD23F`/`#FF6B1A`, and `#FFD23F`/`#F5EFE4` on `#060E40`/`#138808`).
- **Video & Audio Hygiene**: Hero background loops default to muted `playsInline`; clicking `PLAY 00:03:18` unmutes cleanly and auto-pauses the docked Top-10 audio strip so two streams never clash.
- **Subtitles & Transcripts**: Every video in the Video Stage supports toggleable captions and full written interview transcripts below the player.

---

## 10. Implementation Checklist & Build Phases

### Phase 1: Design System Foundation & Landing Zine Shell
- Configure `--raga-*` Tiranga + Harmonized CSS variables, `Prahar` themes, and Google Fonts (`Big Shoulders Display` / `Anton` + `Plus Jakarta Sans` + `JetBrains Mono`).
- Build core primitives: `<TopNav />` with radial bloom + `...` Command Drawer, `<StarCluster />` (`★ ★ ★`), `<CornerReticle />` (`┌ ┐ └ ┘`), `<DashedDivider />`, and `<GPSBadge />`.
- Assemble the complete Landing Cover (`/`) with Hero + Inline-Photo Manifesto + Overlapping Collage + Video Carousel FLIP Stage + `TOP 10` Dashed Split + Events Horizon + Monumental Footer.

### Phase 2: Editorial Engine, Top 10 Charts & Audio Spine
- Implement persistent `<AudioSpinePlayer />` with Web Audio dashed visualizer & single-stream audio arbitration.
- Build `/reviews/[slug]` with `Zine / Deep Read` toggle, `<SonicFootnote />` inline audio cues, and `<RagaScoreCard />`.
- Build `/top-10` with Critics vs Community toggle, Rank Delta arrows, Continuous Countdown playback, Time-Machine issue archive, and Canvas PNG Poster Generator.

### Phase 3: Video Vault, Listening Clubs & Community Layer
- Connect HLS video streaming into `/videos` with chapter markers, gear drawer, and Picture-in-Picture interview mode.
- Launch `/clubs` & `/events` with interactive `EXPO + INK`-style duotone flyers, GPS coordinate cards, and live `I'LL BE THERE` RSVPs backed by Supabase.
- Add Listener Crates, `/submit` artist pitch portal, and `Prahar` time-of-day auto-sync.
