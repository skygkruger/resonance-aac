# RESONANCE
## Branding, Design System & Marketing Assets

**Product:** RESONANCE — Sensory-First AAC Communication App  
**Version:** 1.0 Branding Guide  
**Status:** FINAL  
**Last Updated:** January 2026  
**Author:** VERIDIAN SYNTHETICS

---

```
╦═╗╔═╗╔═╗╔═╗╔╗╔╔═╗╔╗╔╔═╗╔═╗
╠╦╝║╣ ╚═╗║ ║║║║╠═╣║║║║  ║╣ 
╩╚═╚═╝╚═╝╚═╝╝╚╝╩ ╩╝╚╝╚═╝╚═╝
// COMMUNICATION WITHOUT BARRIERS
```

---

# PART 1: BRAND IDENTITY

## 1.1 Brand Overview

### Name: RESONANCE

**Etymology:** The word "resonance" carries three meanings that align perfectly with this product:

1. **Acoustic resonance** — Sound waves that amplify and carry forward (voice/communication)
2. **Emotional resonance** — Something that deeply connects and feels meaningful (human connection)
3. **Physical resonance** — Vibration patterns that create tactile feedback (sensory-first approach)

The name works because it's:
- One word, memorable
- Evokes sound/voice (TTS, voice cloning)
- Evokes feeling (sensory feedback, emotional expression)
- Professional enough for medical/therapy contexts
- Not infantilizing for adult users

### Alternative Names Considered (Rejected)
| Name | Why Rejected |
|------|--------------|
| Spoke | Too past-tense, sounds like a wheel part |
| Echo | Implies repetition, not original voice |
| Pulse | Too heart-monitor, doesn't evoke voice |
| VoiceAgent | Too robotic, VERIDIAN naming collision |
| SpeakEasy | Prohibition-era speakeasy association |

### Domain
**Primary:** resonance.io  
**Alternatives:** getresonance.app, resonanceaac.com

---

## 1.2 Brand Positioning

### The One-Liner
> "The first AAC app where communication *feels* good."

### The Elevator Pitch (30 seconds)
> RESONANCE is a sensory-first AAC app built by a parent of an AAC user. It's the only communication app with customizable haptic feedback, AI-powered voice cloning, and a free core tier that doesn't paywall speaking. For kids, adults, and everyone who deserves to be heard — on their terms.

### The Full Pitch (60 seconds)
> Most AAC apps treat communication like data entry. Tap a button, hear a robot voice, repeat. They forget that autistic users have sensory processing differences — some need MORE feedback to stay engaged, others need LESS to avoid overwhelm.
>
> RESONANCE flips this. We built sensory feedback as the primary feature. Customizable haptics. Adjustable visual effects. Audio cues you control. When you tap a word, it should FEEL like speaking — not like clicking a spreadsheet cell.
>
> Plus: AI-powered voice cloning so your AAC sounds like YOU. Predictive text that learns YOUR patterns. A free tier that includes everything you need to communicate — because we don't paywall speaking.
>
> I built this because my stepson uses AAC. After two years as a Direct Support Professional, I know what works and what doesn't. RESONANCE is what I wished existed.
>
> 15% of all revenue funds free grief tools through VERIDIAN SANCTUARIES. This is ethical software that proves you don't need dark patterns to build a sustainable business.

### The Mission Statement
> **Communication is a fundamental human right. We don't paywall speaking.**

### The Vision Statement
> A world where everyone has access to advanced, affordable, respectful communication tools — and where the software industry proves that ethics and profitability aren't opposites.

---

## 1.3 Brand Voice

### Personality Traits
| Trait | Description | In Practice |
|-------|-------------|-------------|
| **Warm** | Genuinely caring, not corporate | "We built this for our family too" |
| **Direct** | Clear, no jargon | "Free forever. No tricks." |
| **Respectful** | Treats all users as adults | Never "special needs helpers" — always "communication tools" |
| **Humble** | Doesn't overclaim | "We think this helps" not "revolutionary breakthrough" |
| **Technical** | Knows the domain | Can discuss motor planning, core vocabulary, switch scanning |

### Tone Guidelines

**DO:**
- Use "communication" not "speech" (not everyone speaks)
- Use "AAC user" not "patient" or "client"
- Use "non-speaking" not "non-verbal" (many non-speaking people are highly verbal in text)
- Acknowledge that some users communicate part-time with AAC
- Treat sensory differences as differences, not deficits

**DON'T:**
- Use inspiration porn language ("brave," "overcoming," "despite their disability")
- Assume AAC is only for children
- Assume all users have caregivers/parents making decisions for them
- Use puzzle pieces (associated with problematic autism organizations)
- Promise "cures" or "normalization"

### Sample Copy Transformations

| ❌ Bad | ✓ Good |
|--------|--------|
| "Help your child find their voice" | "Communication tools that grow with you" |
| "For special needs families" | "For anyone who communicates differently" |
| "Despite their challenges" | "With their communication style" |
| "Easy enough for any caregiver" | "Designed with input from AAC users and families" |
| "Unlock your child's potential" | "Tools that respect your autonomy" |

---

## 1.4 Brand Values (Aligned with VERIDIAN Ethos)

### 1. Communication is a Right
- The free tier includes full communication capability
- No feature that blocks basic communication behind a paywall
- This is non-negotiable

### 2. Sensory Experiences Matter
- Treat sensory feedback as primary, not afterthought
- Respect that sensory preferences vary widely
- Give users full control over their sensory environment

### 3. Adults Exist
- Don't design only for children
- Don't assume all users have caregivers
- Respect autonomy and self-determination

### 4. Honest Software
- No dark patterns
- No engagement hacking
- No selling user data
- Clear pricing with no hidden fees
- 15% to SANCTUARIES (transparent allocation)

### 5. Lived Experience
- Built by a parent of an AAC user
- Built by someone with DSP experience
- Designed WITH users, not just FOR users

---

# PART 2: VISUAL IDENTITY

## 2.1 Color System

### Primary Accent: Lavender
**Hex:** `#c4a7e7`

**Rationale:**
- Calming association (good for sensory-sensitive users)
- Associated with accessibility/disability advocacy
- Distinct from existing VERIDIAN tools (no overlap with amber, coral, cyan, mint)
- Gender-neutral
- Works in both light and dark contexts

### Secondary Accent: Soft Rose
**Hex:** `#e8b4b8`

**Rationale:**
- Warm complement to lavender
- Used for highlights, hover states
- Evokes comfort without being childish

### Full Palette

```css
/* ═══════════════════════════════════════════════════════════════
   RESONANCE - RETRO TERMINAL THEME
   Primary Accent: Lavender (#c4a7e7)
   ═══════════════════════════════════════════════════════════════ */

:root {
  /* Base - Purple-tinted dark tones */
  --color-bg: #16141a;
  --color-bg-light: #1f1c25;
  --color-bg-card: #1a1720;
  
  /* Text */
  --color-text: #e8e3db;
  --color-muted: #7a7267;
  
  /* Primary Accent - Lavender */
  --color-lavender: #c4a7e7;
  --color-lavender-light: #d4bff0;
  --color-lavender-dark: #a48ac7;
  
  /* Secondary Accent - Rose */
  --color-rose: #e8b4b8;
  --color-rose-light: #f2cdcd;
  
  /* Functional */
  --color-mint: #a8d8b9;      /* Success, positive, allowed */
  --color-coral: #eb6f92;      /* Error, negative, blocked */
  --color-cream: #f5e6d3;      /* Highlights, emphasis */
  
  /* Borders */
  --color-border: #3d3847;
  --color-border-light: #2d2935;
  
  /* Symbol-specific (for AAC boards) */
  --color-core-word: #c4a7e7;  /* Core vocabulary buttons */
  --color-noun: #7eb8da;       /* Nouns (cyan) */
  --color-verb: #a8d8b9;       /* Verbs (mint) */
  --color-adjective: #d4a76a;  /* Adjectives (amber) */
  --color-social: #e8b4b8;     /* Social phrases (rose) */
  --color-question: #eb6f92;   /* Questions (coral) */
}
```

### Color Usage Guidelines

| Element | Color | Notes |
|---------|-------|-------|
| Logo text | Lavender | Primary brand color |
| Navigation links | Muted → Lavender on hover | Standard VERIDIAN pattern |
| CTA buttons | Lavender fill or border | Primary actions |
| Success states | Mint | Consistent with VERIDIAN |
| Error states | Coral | Consistent with VERIDIAN |
| Core vocabulary | Lavender | Most important words |
| Sentence bar | Bg-light | Elevated surface |
| Symbol buttons | Varies by category | See AAC Color Coding below |

### AAC Color Coding (Industry Standard Adaptation)

RESONANCE uses a color coding system for symbol categories that aligns with common AAC conventions but uses VERIDIAN palette colors:

| Category | Traditional | RESONANCE Color | Hex |
|----------|-------------|-----------------|-----|
| Core words (misc) | White | Lavender-light | `#d4bff0` |
| People/Pronouns | Yellow | Cream | `#f5e6d3` |
| Verbs/Actions | Green | Mint | `#a8d8b9` |
| Descriptors | Blue | Cyan | `#7eb8da` |
| Nouns (things) | Orange | Amber | `#d4a76a` |
| Social phrases | Pink | Rose | `#e8b4b8` |
| Questions | Purple | Lavender | `#c4a7e7` |
| Negation/Stop | Red | Coral | `#eb6f92` |

---

## 2.2 Typography

### Font Stack (VERIDIAN Standard)
```css
font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', monospace;
```

### AAC-Specific Typography

For the AAC app interface (not marketing site), we need additional considerations:

**Symbol Labels:**
- Font: JetBrains Mono
- Size: Configurable (10px to 24px based on user settings)
- Weight: 500 (medium) for readability
- Case: Sentence case (not ALL CAPS for accessibility)

**Message Bar:**
- Font: JetBrains Mono
- Size: 16px minimum (WCAG compliance)
- Spacing: `letter-spacing: 0.02em` for clarity

**Accessibility Override:**
When user enables "Large Text" mode:
- Minimum font size: 18px
- Symbol labels: 14px minimum
- Touch targets: 88x88px minimum

---

## 2.3 Logo System

### Primary Logo (ASCII Art)

```
╦═╗╔═╗╔═╗╔═╗╔╗╔╔═╗╔╗╔╔═╗╔═╗
╠╦╝║╣ ╚═╗║ ║║║║╠═╣║║║║  ║╣ 
╩╚═╚═╝╚═╝╚═╝╝╚╝╩ ╩╝╚╝╚═╝╚═╝
```

**Specifications:**
- Font size: 16px (desktop), hidden on mobile
- Line height: 1.05
- Color: Lavender `#c4a7e7`
- Font family: `Consolas, Monaco, "Courier New", monospace`

### Mobile Fallback

```
RESONANCE
// COMMUNICATION WITHOUT BARRIERS
```

**Specifications:**
- "RESONANCE": `text-3xl font-bold tracking-widest`
- Tagline: `text-xs tracking-widest` in Rose `#e8b4b8`

### Compact Logo (Header)

```
RESONANCE_
```

With blinking cursor animation (VERIDIAN standard).

### Icon/Favicon

A stylized "R" with a soundwave motif:

```
┌─────┐
│ ╦═╗ │  ← Lavender R
│ ╠╦╝~│  ← Rose soundwave
│ ╩╚═ │
└─────┘
```

For actual favicon, use a simplified version:
- 32x32: "R" in lavender on dark purple background
- 16x16: Soundwave only

### Logo Don'ts

❌ Don't stretch or distort  
❌ Don't use colors outside the palette  
❌ Don't add drop shadows or effects  
❌ Don't place on busy backgrounds  
❌ Don't use puzzle piece imagery anywhere near it  

---

## 2.4 Imagery Guidelines

### Photography Style

If using photography (testimonials, marketing):
- **Authentic:** Real AAC users with their permission (never stock photos of "disability")
- **Dignified:** Users as agents, not objects of pity
- **Diverse:** Ages, communication styles, devices
- **Contextual:** Communication happening in real settings (home, school, work)

### Illustration Style

If using illustrations:
- Minimal, line-based
- Consistent with VERIDIAN retro terminal aesthetic
- ASCII-inspired when possible
- Never infantilizing cartoon characters

### Symbol/Icon Style

For UI icons:
- Use ASCII representations where possible: `[>]`, `[X]`, `[/]`, `[?]`
- Fallback to simple line icons (Lucide React library)
- Never use emojis in interface (per VERIDIAN standard)

---

# PART 3: WEBSITE DESIGN

## 3.1 Landing Page Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  RESONANCE_ [DOCS] [PRICING] [GITHUB] [@] [LOGIN]              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ╦═╗╔═╗╔═╗╔═╗╔╗╔╔═╗╔╗╔╔═╗╔═╗                                   │
│  ╠╦╝║╣ ╚═╗║ ║║║║╠═╣║║║║  ║╣                                    │
│  ╩╚═╚═╝╚═╝╚═╝╝╚╝╩ ╩╝╚╝╚═╝╚═╝                                   │
│  // COMMUNICATION WITHOUT BARRIERS                              │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  The first AAC app where communication FEELS good.      │   │
│  │                                                         │   │
│  │  Customizable sensory feedback. AI voice cloning.       │   │
│  │  Free core tier. 15% to sanctuaries.                    │   │
│  │                                                         │   │
│  │  [GET STARTED FREE]  [WATCH DEMO]                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  // WHY RESONANCE                                               │
│                                                                 │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐       │
│  │ [~] FEEL │ │ [♫] HEAR  │ │ [◉] SEE   │ │ [∞] OWN   │       │
│  │           │ │           │ │           │ │           │       │
│  │ Haptic    │ │ Voice     │ │ Visual    │ │ Free      │       │
│  │ feedback  │ │ cloning   │ │ effects   │ │ forever   │       │
│  │ you       │ │ that      │ │ you       │ │           │       │
│  │ control   │ │ sounds    │ │ customize │ │ Core tier │       │
│  │           │ │ like YOU  │ │           │ │ always    │       │
│  └───────────┘ └───────────┘ └───────────┘ └───────────┘       │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  // SENSORY-FIRST DESIGN                                        │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Most AAC apps treat sensory feedback as an             │   │
│  │  afterthought. For autistic users, this is backwards.   │   │
│  │                                                         │   │
│  │  RESONANCE gives you:                                   │   │
│  │                                                         │   │
│  │  [/] Adjustable haptic patterns per button              │   │
│  │  [/] Visual effects: glows, ripples, or nothing         │   │
│  │  [/] Sound profiles: clicks, chimes, silence            │   │
│  │  [/] Sensory presets for different contexts             │   │
│  │                                                         │   │
│  │  Because communication should feel rewarding,           │   │
│  │  not overwhelming.                                      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  // PRICING                                                     │
│                                                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│  │ FREE        │ │ PLUS        │ │ VOICE       │               │
│  │ $0/forever  │ │ $4.99/mo    │ │ $9.99/mo    │               │
│  │             │ │             │ │             │               │
│  │ [/] 5000+   │ │ Everything  │ │ Everything  │               │
│  │    symbols  │ │ in Free +   │ │ in Plus +   │               │
│  │ [/] Basic   │ │             │ │             │               │
│  │    TTS      │ │ [/] Full    │ │ [/] Clone   │               │
│  │ [/] Offline │ │    sensory  │ │    your     │               │
│  │ [/] Basic   │ │ [/] AI      │ │    voice    │               │
│  │    haptics  │ │    predict  │ │ [/] Emotion │               │
│  │             │ │ [/] Sync    │ │    tags     │               │
│  └─────────────┘ └─────────────┘ └─────────────┘               │
│                                                                 │
│  LIFETIME: $149 one-time — everything, forever                  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  // BUILDING SOMETHING BIGGER                                   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  15% of revenue from RESONANCE funds VERIDIAN           │   │
│  │  SANCTUARIES — free emotional safety tools for          │   │
│  │  anyone who needs them.                                 │   │
│  │                                                         │   │
│  │  Your subscription helps keep grief tools free.         │   │
│  │  Forever.                                               │   │
│  │                                                         │   │
│  │  [>] LEARN ABOUT SANCTUARIES                            │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  FOOTER                                                         │
│  © 2026 VERIDIAN SYNTHETICS                                     │
│  [DOCS] [PRICING] [PRIVACY] [TERMS] [GITHUB] [@]               │
│                                                                 │
│  // BUILT WITH CARE. NO DARK PATTERNS. NO DATA SELLING.        │
└─────────────────────────────────────────────────────────────────┘
```

## 3.2 Key Page Copy

### Homepage Hero

```markdown
# The first AAC app where communication *feels* good.

Customizable sensory feedback. AI-powered voice cloning. A free core tier that
doesn't paywall speaking. Built by a parent of an AAC user, for everyone who
communicates differently.

[GET STARTED FREE] [WATCH DEMO]
```

### Why RESONANCE Section

```markdown
// WHY RESONANCE

## Feel every word.

Most AAC apps treat communication like data entry. Tap. Robot voice. Repeat.

They forget that autistic users have sensory processing differences. Some need
MORE feedback to stay engaged. Others need LESS to avoid overwhelm.

RESONANCE treats sensory feedback as the PRIMARY feature — not an afterthought.

┌────────────────────────────────────────────────────────────────┐
│ [~] HAPTIC FEEDBACK                                            │
│                                                                │
│ Customize vibration patterns for every tap. Gentle pulse,     │
│ firm click, or a satisfying pattern sequence. Your body,      │
│ your preferences.                                             │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ [◉] VISUAL EFFECTS                                             │
│                                                                │
│ Choose how buttons respond: subtle glow, playful bounce,      │
│ calming ripple, or nothing at all. See your taps register     │
│ in a way that works for you.                                  │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ [♫] AUDIO CUES                                                 │
│                                                                │
│ Satisfying clicks, gentle chimes, or complete silence.        │
│ Separate from the voice output, so you control what you       │
│ hear.                                                         │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ [≡] SENSORY PRESETS                                            │
│                                                                │
│ Quick-switch between modes: Calm for low-sensory days,        │
│ Engaged for when you want maximum feedback, Silent for        │
│ quiet environments. One tap to change everything.             │
└────────────────────────────────────────────────────────────────┘
```

### Voice Cloning Section

```markdown
// YOUR VOICE, YOUR WAY

## Sound like yourself.

AAC doesn't have to mean robot voices. RESONANCE offers AI voice cloning so
your communication sounds like YOU — or like whoever you want to be.

Record 30 seconds of audio. Our AI does the rest. Your words, spoken in a
voice that represents you.

For children who can vocalize but not speak clearly.
For adults who've lost their voice to illness.
For anyone who deserves better than a generic TTS.

[/] Clone your voice from a short sample
[/] Choose from natural-sounding alternatives
[/] Adjust emotion: happy, sad, neutral, urgent
[/] Your voice profile stays private — we never share it

// Requires Voice tier ($9.99/mo or $99/year)
```

### Accessibility Section

```markdown
// BUILT FOR EVERYONE

## Accessibility isn't an add-on.

RESONANCE supports every way people communicate:

┌───────────────────────────────────────────────────────────────┐
│ SWITCH SCANNING                                               │
│                                                               │
│ Full support for single-switch and two-switch scanning.      │
│ Adjustable timing. Auditory cues for position. Works with    │
│ iOS Switch Control and Android Switch Access.                │
└───────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│ MOTOR PLANNING                                                │
│                                                               │
│ Consistent button placement so muscle memory can take over.  │
│ Core vocabulary stays in the same place. Every time.         │
│ Because motor planning matters.                              │
└───────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│ HIGH CONTRAST + LARGE TARGETS                                 │
│                                                               │
│ WCAG AAA compliant contrast. Touch targets up to 88x88pt.    │
│ Screen reader support. Reduced motion mode. Color blind      │
│ safe palettes.                                               │
└───────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│ OFFLINE FIRST                                                 │
│                                                               │
│ Your vocabulary, your voice, your settings — all stored      │
│ locally. No internet? No problem. You never lose your voice. │
└───────────────────────────────────────────────────────────────┘
```

### The Story Section

```markdown
// WHY I BUILT THIS

## From our family to yours.

I'm a parent of a 6-year-old AAC user. I've worked as a Direct Support
Professional for two years with autistic adults.

I know what works. I know what doesn't. I know what's missing.

Existing apps cost too much. They're locked to iOS. They treat sensory
feedback as optional. They forget that adults use AAC too.

RESONANCE is what I wished existed.

It's built with lived experience. It's priced so families can afford it.
It's designed so sensory needs come first.

15% of everything you pay funds free grief tools through VERIDIAN
SANCTUARIES. Because ethical software isn't a marketing gimmick —
it's how we build everything.

— Sky, VERIDIAN SYNTHETICS

[GET STARTED FREE]
```

---

# PART 4: MARKETING ASSETS

## 4.1 Social Media Copy

### Twitter/X Launch Thread

```
1/ Introducing RESONANCE — the AAC app I wish existed for my stepson.

Built sensory-first. Voice cloning so your AAC sounds like YOU.
Free core tier. 15% to sanctuaries.

Here's why I built it 🧵

---

2/ I'm a parent of a 6-year-old AAC user. I've worked as a DSP for 2 years.

The problem? Existing apps treat sensory feedback as an afterthought.

For autistic users, this is backwards.

---

3/ RESONANCE flips it.

Customizable haptic patterns.
Visual feedback you control.
Sound profiles (or silence).
Sensory presets for different contexts.

Communication should FEEL rewarding.

---

4/ And voice cloning.

Your child's AAC doesn't have to sound like a robot.

Clone their voice. Or choose one that fits.

Their words. Their voice.

---

5/ Free tier = full communication.

We don't paywall speaking.

Plus tier = sensory customization + AI prediction
Voice tier = voice cloning

15% of all revenue → free grief tools (VERIDIAN SANCTUARIES)

---

6/ Cross-platform from day one.

iOS, Android, Web.

No more iOS lock-in.

Open Board Format support.
Switch scanning.
Eye gaze ready.

---

7/ This is for:

- Non-speaking kids
- Adults who lose speech under stress
- Part-time AAC users
- Anyone who deserves communication tools that respect them

---

8/ Try it free. Forever.

resonance.io

Built with love by VERIDIAN SYNTHETICS.
```

### Product Hunt

**Tagline:** The first AAC app where communication *feels* good.

**Description:**
```
RESONANCE is a sensory-first AAC (Augmentative and Alternative Communication) app
built by a parent of an AAC user.

What makes it different:

🎯 SENSORY-FIRST DESIGN
Customizable haptic feedback, visual effects, and audio cues. Communication
should feel rewarding, not overwhelming.

🎤 VOICE CLONING
AI-powered voice cloning so your AAC sounds like YOU — not a robot.

💰 ACTUALLY AFFORDABLE
Free core tier includes full communication. No paywall on speaking.
Plus ($4.99/mo) | Voice ($9.99/mo) | Lifetime ($149)

♿ RADICALLY ACCESSIBLE
Switch scanning, eye gaze compatibility, motor planning modes, offline-first.

🌱 15% TO SANCTUARIES
Every subscription funds free grief tools through VERIDIAN SANCTUARIES.

Built for kids, adults, and everyone who communicates differently.
```

**Maker Comment:**
```
Hey everyone! 👋

I'm Sky, a parent of a 6-year-old who uses AAC. I've also worked as a Direct
Support Professional for two years.

I built RESONANCE because existing AAC apps frustrated me:
- $250+ price tags
- iOS-only lock-in
- Sensory feedback as an afterthought
- No voice cloning options
- Forgetting that adults use AAC too

This is what I wished existed. Sensory-first, actually affordable, and built
with lived experience.

Would love your feedback — especially from other AAC users, parents, and
therapists. What am I missing? What would make this better for you?

And yes, the free tier is real. Core communication, 5000+ symbols, offline
support. Forever free. Because communication is a right.

— Sky
```

### Reddit Posts

**r/autism**
```
Title: Built an AAC app with sensory feedback as the primary feature — looking for feedback

Hey everyone,

I'm a parent of a 6yo AAC user and former DSP. I've been building an AAC app
called RESONANCE that does things differently:

- Sensory-first: customizable haptics, visual effects, sound profiles
- Voice cloning: so your AAC sounds like you, not a robot
- Free core tier: full communication without paying
- Cross-platform: iOS, Android, web

The big idea is that existing apps treat sensory feedback as optional, but for
many of us (I'm autistic too), it's the difference between "using this sucks"
and "using this feels good."

Would love feedback from:
- AAC users (what's missing? what do you hate about current apps?)
- Parents/caregivers (what would make your life easier?)
- SLPs/therapists (what professional features do you need?)

Link in comments. Free forever for core communication.

Not here to spam — genuinely want to build something useful.
```

**r/slp**
```
Title: New AAC app with Open Board Format support — SLP perspective wanted

Hi r/slp,

I'm building an AAC app called RESONANCE with some features I haven't seen
elsewhere:

- Full OBF import/export (so clients can switch apps without losing vocabulary)
- Sensory feedback customization (for clients with sensory processing differences)
- Voice cloning option (for clients who want their AAC to sound like them)
- Free core tier (so families can afford to use it at home)

I'm a parent of an AAC user and former DSP, not an SLP, so I'd love professional
perspective on:

1. What data/analytics do you actually need? (I don't want to build bloatware)
2. What's your biggest frustration with current AAC apps?
3. Would OBF export actually be useful, or is it just a nice idea in theory?

Link in comments. Happy to answer questions about the technical implementation.
```

## 4.2 Email Templates

### Welcome Email (Free Signup)

```
Subject: Welcome to RESONANCE — your voice, your way

Hi [Name],

Welcome to RESONANCE. You now have access to:

[/] 5,000+ communication symbols
[/] Basic text-to-speech voices
[/] Offline support (your vocabulary stays on your device)
[/] Basic sensory feedback

This is the free tier, and it's free forever. We don't paywall speaking.

GETTING STARTED:
1. Open the app and explore the core vocabulary boards
2. Try the sensory settings (Settings → Sensory → Presets)
3. Customize any board by long-pressing a button

WHEN YOU'RE READY FOR MORE:
Plus ($4.99/mo) adds full sensory customization and AI prediction.
Voice ($9.99/mo) adds voice cloning — so your AAC sounds like YOU.

Questions? Reply to this email. I read everything.

— Sky, VERIDIAN SYNTHETICS

P.S. 15% of all paid subscriptions fund free grief tools through VERIDIAN
SANCTUARIES. Learn more: veridian.io/sanctuaries
```

### Upgrade Email (After 7 Days)

```
Subject: Unlock the full sensory experience

Hi [Name],

You've been using RESONANCE for a week. How's it going?

If you've been wondering about the paid features, here's what Plus unlocks:

[/] FULL SENSORY CUSTOMIZATION
Create your own haptic patterns. Adjust visual effects per button.
Design sound profiles that match your preferences.

[/] AI PREDICTION
The app learns YOUR patterns and suggests words you're likely to use.
Communication gets faster over time.

[/] CLOUD SYNC
Use RESONANCE on multiple devices. Your vocabulary follows you.

Plus is $4.99/month or $49/year.

No pressure. The free tier has everything you need to communicate.
But if sensory customization matters to you, Plus makes a difference.

[UPGRADE TO PLUS]

— Sky

P.S. Want your AAC to sound like you? Voice tier ($9.99/mo) includes
AI voice cloning. Record 30 seconds, get a voice that's yours.
```

### Subscription Confirmation

```
Subject: Thank you for supporting RESONANCE (and SANCTUARIES)

Hi [Name],

Your RESONANCE [Tier] subscription is now active.

Here's what that means:

1. You have full access to [feature list].

2. 15% of your subscription funds VERIDIAN SANCTUARIES — free grief
   and emotional safety tools for anyone who needs them.

3. You're supporting a different kind of software company.

We don't say this to make you feel good about a purchase. We say it because
it's true, and because you deserve to know where your money goes.

WHAT'S NEXT:
- Explore sensory presets: Settings → Sensory → Presets
- Set up voice cloning (Voice tier): Settings → Voice → Clone My Voice
- Connect caregiver access: Settings → Sharing → Add Caregiver

Thank you for being part of this.

— Sky, VERIDIAN SYNTHETICS
```

## 4.3 App Store Descriptions

### iOS App Store

**Title:** RESONANCE: Sensory-First AAC

**Subtitle:** Communication that feels good

**Description:**
```
RESONANCE is the first AAC app designed sensory-first. Customizable haptic
feedback, visual effects, and audio cues make communication feel rewarding
— not overwhelming.

FREE FEATURES:
• 5,000+ communication symbols (ARASAAC library)
• Natural-sounding text-to-speech
• Offline support — your voice never disappears
• Basic sensory feedback
• Open Board Format import/export

PLUS ($4.99/mo):
• Full sensory customization — create your own haptic patterns
• AI-powered word prediction
• Cloud sync across devices
• Usage analytics for caregivers/therapists

VOICE ($9.99/mo):
• AI voice cloning — your AAC sounds like YOU
• Emotion-tagged speech
• Premium voice library

ACCESSIBILITY:
• Switch scanning support
• High contrast mode
• Large touch targets (up to 88x88pt)
• VoiceOver compatible
• Reduced motion mode

BUILT BY A PARENT:
I'm a parent of an AAC user and former Direct Support Professional. I built
what I wished existed. 15% of all revenue funds free grief tools.

Questions? Email support@resonance.io
```

**Keywords:** AAC, augmentative communication, autism, speech, sensory, nonverbal, communication aid, assistive technology

### Google Play Store

**Title:** RESONANCE: Sensory-First AAC

**Short Description:** AAC app with customizable haptics, voice cloning, and free core tier

**Full Description:** [Same as iOS, adapted for character limits]

---

# PART 5: LAUNCH CHECKLIST

## 5.1 Pre-Launch (2 weeks before)

- [ ] Domain registered (resonance.io)
- [ ] SSL certificate active
- [ ] Landing page live with email capture
- [ ] App Store developer accounts ready
- [ ] Product Hunt upcoming page created
- [ ] Social media accounts created (@resonance_aac)
- [ ] Press kit prepared (logo, screenshots, founder photo)
- [ ] Beta testers recruited (50 families minimum)

## 5.2 Launch Day

- [ ] App published to App Store
- [ ] App published to Google Play
- [ ] Web app accessible at resonance.io/app
- [ ] Product Hunt post goes live (Tuesday 12:01 AM PT)
- [ ] Twitter thread posted
- [ ] Reddit posts submitted (stagger by 2 hours)
- [ ] Email sent to beta testers announcing launch
- [ ] Hacker News "Show HN" posted

## 5.3 Launch Week

- [ ] Respond to every Product Hunt comment
- [ ] Respond to every Reddit comment
- [ ] Post daily updates on Twitter
- [ ] Reach out to AAC bloggers/reviewers
- [ ] Contact SLP podcasts for interviews
- [ ] Submit to disability tech newsletters
- [ ] Share in autism parent Facebook groups

## 5.4 Post-Launch (First Month)

- [ ] Collect and publish testimonials (with permission)
- [ ] Create case study from beta family
- [ ] Write "How I Built This" blog post
- [ ] Submit to AAC-related conferences
- [ ] Apply for disability tech grants/awards
- [ ] Reach out to school district accessibility coordinators

---

# PART 6: COMPETITIVE DIFFERENTIATION

## 6.1 Head-to-Head Comparison

| Feature | Proloquo2Go | TouchChat | CoughDrop | RESONANCE |
|---------|-------------|-----------|-----------|-----------|
| **Price** | $249.99 | $299.99 | $9/mo | **Free / $4.99 / $9.99** |
| **Platforms** | iOS only | iOS only | All | **All** |
| **Voice Cloning** | ❌ | ❌ | ❌ | **✓** |
| **Custom Haptics** | Basic | Basic | Basic | **Primary Feature** |
| **Visual Feedback** | Minimal | Minimal | Minimal | **Fully Customizable** |
| **AI Prediction** | Limited | Limited | ❌ | **✓ (Claude-powered)** |
| **Open Board Format** | ❌ | ❌ | ✓ | **✓** |
| **Offline Mode** | ✓ | ✓ | Partial | **✓ (Full)** |
| **Switch Scanning** | ✓ | ✓ | ✓ | **✓** |
| **Ethical Model** | Corporate | Corporate | Small team | **15% to Sanctuaries** |

## 6.2 Competitive Messaging

### vs. Proloquo2Go

**Their weakness:** $249.99 one-time, iOS only, no sensory customization, no voice cloning

**Our angle:** "Everything Proloquo2Go does, plus sensory-first design and voice cloning — for a fraction of the price, on every platform."

### vs. TouchChat

**Their weakness:** $299.99, iOS only, aging interface, complex setup

**Our angle:** "Modern AAC that works on any device. Set up in minutes, not hours."

### vs. CoughDrop

**Their weakness:** Subscription model without clear differentiation, limited sensory options, no voice cloning

**Our angle:** "CoughDrop started the open AAC movement. We're taking it further with sensory-first design and AI voice cloning."

---

# DOCUMENT METADATA

```
┌─────────────────────────────────────────────────────────────────┐
│  RESONANCE BRANDING & MARKETING GUIDE                           │
│  Version: 1.0                                                   │
│  Status: FINAL                                                  │
│  Last Updated: January 2026                                     │
│                                                                 │
│  Author: VERIDIAN SYNTHETICS                                    │
│                                                                 │
│  Related Documents:                                             │
│  - RESONANCE_COMPLETE_SPECIFICATION.md (Technical Spec)         │
│  - VERIDIAN_APP_TEMPLATE.md (Design System)                     │
│  - OPEN_SANCTUARY_MODEL_V4_ADDENDUM.md (Ethos)                  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  "Communication is a fundamental human right.           │   │
│  │   We don't paywall speaking."                           │   │
│  │                                                         │   │
│  │   — RESONANCE Brand Principle                           │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

*End of Branding Guide*
