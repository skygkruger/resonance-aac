# RESONANCE
## Complete Product Specification & Build Guide

**Product:** RESONANCE — Sensory-First AAC Communication App  
**Version:** 1.0 Specification  
**Status:** BUILD-READY  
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

# PART 1: PRODUCT VISION

## 1.1 The Problem

Augmentative and Alternative Communication (AAC) apps are critical for millions of people with complex communication needs. Yet the current landscape is broken:

| Problem | Impact |
|---------|--------|
| **High Cost** | Proloquo2Go: $249.99. Families can't afford it. |
| **High Abandonment** | AAC abandonment rates are high due to poor device fit, stigma, and user engagement failures |
| **Sensory Afterthought** | No app treats sensory feedback as primary; autistic users are overwhelmed or understimulated |
| **iOS Lock-in** | Major apps (Proloquo2Go, TouchChat, TD Snap) are iOS-only |
| **Adults Left Behind** | Many adults 43+ never received AAC services; young adults age out without owned devices |
| **No AI Integration** | Current apps don't leverage AI for prediction, personalization, or voice cloning |

## 1.2 The Solution

RESONANCE is a **sensory-first, AI-enhanced AAC app** that:

1. **Treats sensory feedback as a primary feature** — adjustable haptics, visual effects, and audio profiles
2. **Uses AI for genuine intelligence** — predictive text, voice cloning, emotion-aware suggestions
3. **Is radically accessible** — switch scanning, eye gaze, motor planning modes, offline-first
4. **Is genuinely affordable** — free core tier, paid tiers that don't paywall communication
5. **Is cross-platform from day one** — iOS, Android, and web
6. **Is ethically built** — no tracking, no dark patterns, 15% to disability-focused sanctuaries

## 1.3 Why VERIDIAN?

This isn't just another tool. This is the **flagship VERIDIAN product** — the one that matters most.

**Your credentials:**
- Parent of a 6-year-old AAC user on the autism spectrum
- 2 years as a Direct Support Professional for people with autism
- Technical capability to build it
- VERIDIAN ethos to build it right

**The differentiator:** No one else is building AAC with this combination of lived experience, technical skill, and ethical commitment.

---

# PART 2: USER PERSONAS & STORIES

## 2.1 Primary Personas

### Persona 1: The Child User (Your Stepson)
**Name:** Micah, 6 years old  
**Condition:** Autism spectrum, limited verbal communication  
**Current AAC:** Uses an existing AAC system  
**Needs:**
- Simple, predictable interface
- Satisfying sensory feedback that encourages use
- Visual symbols that make sense to him
- Consistent button placement (motor planning)
- Fun without being patronizing

### Persona 2: The Adult Non-Speaker
**Name:** Jordan, 28 years old  
**Condition:** Autism, non-speaking, types slowly  
**Current AAC:** Text-based app, dissatisfied  
**Needs:**
- Voice that sounds like them (not robotic)
- Fast communication for real-time conversation
- Emotion expression ("I'm overwhelmed right now")
- Professional vocabulary for work contexts
- No infantilizing symbols

### Persona 3: The Late-Diagnosed Adult
**Name:** Taylor, 45 years old  
**Condition:** Autism, intermittent speech loss under stress  
**Current AAC:** None (just learned AAC exists for part-time users)  
**Needs:**
- Part-time AAC for high-stress situations
- Quick phrases for medical appointments
- Dignity-preserving interface
- No learning curve during crisis

### Persona 4: The Parent/Caregiver
**Name:** Alex (you)  
**Role:** Parent of AAC user, DSP professional  
**Needs:**
- Easy vocabulary customization
- Progress tracking (optional)
- Export for therapists
- Multi-device sync
- Affordable

### Persona 5: The SLP/Therapist
**Name:** Dr. Reyes  
**Role:** Speech-Language Pathologist  
**Needs:**
- Professional-grade data tracking
- Board builder with Open Board Format export
- Multi-client management
- Evidence-based vocabulary organization

## 2.2 User Stories

### Core Communication
```
US-001: As a non-speaking person, I want to tap symbols to build sentences 
        so I can communicate my needs quickly.
        
US-002: As a non-speaking person, I want the app to speak my sentences aloud 
        so others can hear what I'm saying.
        
US-003: As a part-time AAC user, I want quick-access phrases for common situations 
        so I can communicate when speech fails me.
        
US-004: As an AAC user, I want my vocabulary to be organized logically 
        so I can find words without hunting.
```

### Sensory Feedback
```
US-010: As an autistic user, I want to feel a satisfying haptic pulse when I tap 
        so communication feels rewarding.
        
US-011: As a sensory-seeking user, I want to customize vibration patterns 
        so feedback matches my preferences.
        
US-012: As a sensory-avoiding user, I want to turn off all haptics and sounds 
        so the app doesn't overwhelm me.
        
US-013: As a user, I want visual feedback (glows, ripples) that confirms my taps 
        so I know the app registered my input.
        
US-014: As a user, I want sensory presets (Calm, Engaged, Silent) 
        so I can quickly switch modes.
```

### Voice & Personalization
```
US-020: As an adult user, I want a voice that sounds like an adult 
        so I'm not infantilized.
        
US-021: As a user, I want to clone my own voice (or a voice I choose) 
        so my AAC sounds like ME.
        
US-022: As a user, I want to adjust voice speed, pitch, and emotion 
        so I can express how I feel, not just what I say.
        
US-023: As a user with a distinctive accent, I want my voice clone to match 
        so my identity is preserved.
```

### AI & Prediction
```
US-030: As a user, I want the app to predict my next word 
        so I can communicate faster.
        
US-031: As a user, I want predictions based on MY patterns 
        (not generic patterns) so suggestions are actually useful.
        
US-032: As a user in distress, I want the app to suggest emotional vocabulary 
        when my usage patterns indicate stress.
        
US-033: As a user, I want context-aware suggestions 
        (time of day, location, recent history) so I can say what I need faster.
```

### Accessibility
```
US-040: As a user with limited motor control, I want switch scanning 
        so I can use the app without touch.
        
US-041: As a user with limited motor control, I want eye gaze compatibility 
        so I can select buttons by looking.
        
US-042: As a user, I want consistent button placement 
        so my motor memory can take over.
        
US-043: As a user with low vision, I want high-contrast mode and large touch targets 
        so I can see and hit buttons.
        
US-044: As a user, I want the app to work offline 
        so I never lose my voice due to connectivity.
```

### Caregiver/Professional
```
US-050: As a parent, I want to customize my child's vocabulary remotely 
        so I can add new words without taking their device.
        
US-051: As a therapist, I want usage analytics (opt-in) 
        so I can track progress over time.
        
US-052: As a caregiver, I want to export communication logs 
        so I can share with the care team.
        
US-053: As a professional, I want to import/export boards in Open Board Format 
        so clients can switch apps without losing their vocabulary.
```

---

# PART 3: FEATURE SPECIFICATION

## 3.1 Feature Matrix

| Feature | Free Tier | Plus ($4.99/mo) | Voice ($9.99/mo) | Lifetime ($149) |
|---------|-----------|-----------------|------------------|-----------------|
| **Core Communication** | ✓ | ✓ | ✓ | ✓ |
| Symbol vocabulary (5,000+) | ✓ | ✓ | ✓ | ✓ |
| Text-to-speech (standard voices) | ✓ | ✓ | ✓ | ✓ |
| Offline support | ✓ | ✓ | ✓ | ✓ |
| Basic sensory feedback | ✓ | ✓ | ✓ | ✓ |
| **Sensory Customization** | Basic | Full | Full | Full |
| Custom haptic patterns | — | ✓ | ✓ | ✓ |
| Visual effect library | — | ✓ | ✓ | ✓ |
| Sensory presets | — | ✓ | ✓ | ✓ |
| **AI Features** | — | ✓ | ✓ | ✓ |
| Predictive text | — | ✓ | ✓ | ✓ |
| Context-aware suggestions | — | ✓ | ✓ | ✓ |
| Emotion detection | — | ✓ | ✓ | ✓ |
| **Voice Cloning** | — | — | ✓ | ✓ |
| Custom voice from samples | — | — | ✓ | ✓ |
| Emotion-tagged speech | — | — | ✓ | ✓ |
| **Professional Features** | — | — | ✓ | ✓ |
| Multi-device sync | — | ✓ | ✓ | ✓ |
| Usage analytics | — | ✓ | ✓ | ✓ |
| OBF import/export | ✓ | ✓ | ✓ | ✓ |
| Caregiver dashboard | — | ✓ | ✓ | ✓ |

**The Free Tier Commitment:**
> Core communication functionality is always free. A user can communicate effectively without ever paying.

## 3.2 Detailed Feature Specifications

### 3.2.1 Core Communication Engine

**Symbol Boards**
- Grid-based layout (customizable: 2x2 to 12x12)
- Folder hierarchy for vocabulary organization
- Core word vocabulary + topic-specific boards
- Symbol sets: ARASAAC (free, CC BY-NC-SA), OpenSymbols API integration
- Custom images: camera capture, photo library, web search
- Text labels on all symbols

**Sentence Building**
- Message bar at top showing current sentence
- Tap-to-add symbols
- Word order: Subject-Verb-Object (default) with customization
- Quick-clear button
- History of recent sentences

**Speech Output**
- Default: Web Speech API (free, built-in)
- Upgrade: ElevenLabs API (premium voices, voice cloning)
- Adjustable rate, pitch, volume
- Speak-on-completion vs. speak-as-you-go modes

### 3.2.2 Sensory Feedback System (THE DIFFERENTIATOR)

This is the feature that makes RESONANCE unique. No other AAC app treats sensory feedback as primary.

**Haptic Feedback**
```typescript
interface HapticProfile {
  id: string;
  name: string;
  onTap: HapticPattern;
  onSpeak: HapticPattern;
  onSuccess: HapticPattern;
  onError: HapticPattern;
}

interface HapticPattern {
  type: 'impact' | 'notification' | 'selection' | 'custom';
  intensity: 'light' | 'medium' | 'heavy' | number; // 0-100 for custom
  duration?: number; // ms, for custom patterns
  pattern?: number[]; // [vibrate, pause, vibrate, pause, ...]
}

// Preset Profiles
const HAPTIC_PRESETS: HapticProfile[] = [
  {
    id: 'calm',
    name: 'Calm',
    onTap: { type: 'selection', intensity: 'light' },
    onSpeak: { type: 'notification', intensity: 'light' },
    onSuccess: { type: 'impact', intensity: 'light' },
    onError: { type: 'notification', intensity: 'medium' }
  },
  {
    id: 'engaged',
    name: 'Engaged',
    onTap: { type: 'impact', intensity: 'medium' },
    onSpeak: { type: 'notification', intensity: 'medium' },
    onSuccess: { type: 'custom', pattern: [50, 30, 100] },
    onError: { type: 'notification', intensity: 'heavy' }
  },
  {
    id: 'sensory-seeking',
    name: 'Sensory Seeking',
    onTap: { type: 'impact', intensity: 'heavy' },
    onSpeak: { type: 'custom', pattern: [100, 50, 100, 50, 150] },
    onSuccess: { type: 'custom', pattern: [50, 25, 50, 25, 50, 25, 150] },
    onError: { type: 'custom', pattern: [200, 100, 200] }
  },
  {
    id: 'silent',
    name: 'Silent',
    onTap: { type: 'selection', intensity: 0 },
    onSpeak: { type: 'selection', intensity: 0 },
    onSuccess: { type: 'selection', intensity: 0 },
    onError: { type: 'selection', intensity: 0 }
  }
];
```

**Visual Feedback**
```typescript
interface VisualProfile {
  id: string;
  name: string;
  onTap: VisualEffect;
  buttonHighlight: HighlightStyle;
  transitions: TransitionStyle;
}

interface VisualEffect {
  type: 'glow' | 'ripple' | 'pulse' | 'bounce' | 'none';
  color?: string; // defaults to accent color
  duration?: number; // ms
  intensity?: number; // 0-100
}

interface HighlightStyle {
  type: 'border' | 'fill' | 'glow' | 'scale';
  color: string;
}

// Preset Profiles
const VISUAL_PRESETS: VisualProfile[] = [
  {
    id: 'subtle',
    name: 'Subtle',
    onTap: { type: 'glow', duration: 150, intensity: 30 },
    buttonHighlight: { type: 'border', color: 'accent' },
    transitions: { duration: 200, easing: 'ease-out' }
  },
  {
    id: 'playful',
    name: 'Playful',
    onTap: { type: 'bounce', duration: 200 },
    buttonHighlight: { type: 'scale', color: 'accent' },
    transitions: { duration: 300, easing: 'spring' }
  },
  {
    id: 'minimal',
    name: 'Minimal',
    onTap: { type: 'none' },
    buttonHighlight: { type: 'border', color: 'muted' },
    transitions: { duration: 100, easing: 'linear' }
  }
];
```

**Audio Feedback**
```typescript
interface AudioProfile {
  id: string;
  name: string;
  onTap: AudioCue | null;
  onSpeak: AudioCue | null;
  onNavigate: AudioCue | null;
}

interface AudioCue {
  type: 'click' | 'chime' | 'pop' | 'whoosh' | 'custom';
  volume: number; // 0-100
  file?: string; // for custom sounds
}

const AUDIO_PRESETS: AudioProfile[] = [
  { id: 'clicks', name: 'Soft Clicks', onTap: { type: 'click', volume: 30 }, ... },
  { id: 'chimes', name: 'Gentle Chimes', onTap: { type: 'chime', volume: 40 }, ... },
  { id: 'silent', name: 'Silent', onTap: null, onSpeak: null, onNavigate: null }
];
```

**Combined Sensory Presets (Quick Switch)**
```typescript
const SENSORY_MODES = {
  calm: {
    haptic: 'calm',
    visual: 'subtle',
    audio: 'silent',
    description: 'Minimal feedback for low-sensory needs'
  },
  engaged: {
    haptic: 'engaged',
    visual: 'playful',
    audio: 'clicks',
    description: 'Satisfying feedback for motivated communication'
  },
  sensory_seeking: {
    haptic: 'sensory-seeking',
    visual: 'playful',
    audio: 'chimes',
    description: 'Maximum feedback for sensory-seeking users'
  },
  focus: {
    haptic: 'calm',
    visual: 'minimal',
    audio: 'silent',
    description: 'Distraction-free for high-focus tasks'
  }
};
```

### 3.2.3 Voice System

**Standard TTS (Free Tier)**
- Web Speech API (built into browsers/devices)
- Device-native voices
- Adjustable rate, pitch, volume
- Sufficient for basic communication

**Premium Voices (Plus Tier)**
- ElevenLabs standard voices
- Natural-sounding, multiple accents
- Emotion tags for expressive speech
- Multilingual support

**Voice Cloning (Voice Tier)**
- ElevenLabs Instant Voice Clone
- Requirements: 30+ seconds of clear audio
- User records samples in-app or uploads files
- Voice is stored securely, never shared
- Consent verification required

```typescript
interface VoiceConfig {
  type: 'native' | 'elevenlabs-standard' | 'elevenlabs-cloned';
  voiceId?: string;
  settings: {
    stability: number; // 0-1
    similarity_boost: number; // 0-1
    style?: number; // 0-1
    use_speaker_boost?: boolean;
  };
  emotion?: 'neutral' | 'happy' | 'sad' | 'angry' | 'fearful' | 'surprised';
}
```

### 3.2.4 AI Prediction Engine

**Architecture**
- Local-first: Basic prediction runs on-device (no internet required)
- Cloud-enhanced: Advanced prediction via Claude API (opt-in)
- Privacy: User patterns never leave device unless explicitly synced

**Prediction Types**
```typescript
interface PredictionEngine {
  // Next word based on current sentence
  predictNextWord(sentence: Symbol[]): Symbol[];
  
  // Full phrase suggestions based on context
  predictPhrase(context: PredictionContext): Phrase[];
  
  // Emotion-aware suggestions
  detectEmotionalState(recentUsage: UsagePattern[]): EmotionalState;
  suggestEmotionalVocabulary(state: EmotionalState): Symbol[];
}

interface PredictionContext {
  currentSentence: Symbol[];
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  dayOfWeek: string;
  location?: 'home' | 'school' | 'work' | 'medical' | 'other';
  recentHistory: Sentence[]; // last 10 sentences
  userPatterns: UserPatternModel; // learned from usage
}

interface EmotionalState {
  detected: 'neutral' | 'stressed' | 'happy' | 'frustrated' | 'tired';
  confidence: number;
  indicators: string[]; // what triggered detection
}
```

**Privacy Commitment**
```
┌─────────────────────────────────────────────────────────────────┐
│  YOUR DATA, YOUR CONTROL                                        │
│                                                                 │
│  [/] Prediction models are trained on YOUR patterns only        │
│  [/] All learning happens on YOUR device                        │
│  [/] Cloud sync is opt-in and encrypted                         │
│  [/] We cannot read your communications                         │
│  [/] You can export or delete all data anytime                  │
│                                                                 │
│  Communication is intimate. We treat it that way.               │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2.5 Accessibility Features

**Switch Scanning**
- Automatic scanning with customizable timing
- Row-column scanning pattern
- Single-switch and two-switch modes
- iOS Switch Control and Android Switch Access integration
- Auditory cues for scanning position

**Eye Gaze**
- Compatible with Tobii, Eyetech, and other eye trackers
- Dwell-to-select with adjustable timing
- Gaze path visualization (optional)
- Calibration wizard

**Motor Planning Support**
- Consistent button placement (grid positions don't change)
- Motor plan builder: assign consistent paths to common phrases
- "Always in same place" mode for core vocabulary
- Large touch targets (minimum 44x44pt, configurable to 88x88pt)

**Visual Accessibility**
- High contrast mode (WCAG AAA compliant)
- Color blind safe palettes
- Adjustable text size (50% to 200%)
- Screen reader support (VoiceOver, TalkBack)
- Reduced motion mode

**Cognitive Accessibility**
- Simple mode: minimal options, clear actions
- Consistent navigation patterns
- Clear visual hierarchy
- Optional: limit visible choices to reduce overwhelm

### 3.2.6 Data & Sync

**Offline-First Architecture**
```
Local Device (IndexedDB / SQLite)
       │
       ├── Vocabulary boards (always local)
       ├── Custom images (always local)
       ├── User patterns (always local)
       ├── Settings (always local)
       │
       └── [OPT-IN] Sync to cloud
              │
              ├── Supabase (encrypted)
              ├── Multi-device sync
              └── Caregiver access
```

**What Syncs (if enabled)**
- Vocabulary customizations
- Settings and preferences
- Usage analytics (aggregated, not raw communications)
- Voice profiles (not raw audio)

**What NEVER Syncs**
- Raw communication logs (what you said)
- Personal photos without explicit export
- Location data
- Biometric data

### 3.2.7 Open Board Format Support

RESONANCE fully supports the Open Board Format (OBF) standard for interoperability.

**Import**
- .obf single board files
- .obz board packages
- Automatic symbol matching to installed libraries
- Graceful fallback for missing symbols

**Export**
- Full vocabulary export to .obz
- Individual board export to .obf
- Include custom images (optional)
- Preserve all metadata

```typescript
interface OBFBoard {
  format: 'open-board-0.1';
  id: string;
  locale: string;
  name: string;
  description_html?: string;
  buttons: OBFButton[];
  grid: OBFGrid;
  images?: OBFImage[];
  sounds?: OBFSound[];
}

interface OBFButton {
  id: string;
  label: string;
  vocalization?: string;
  image_id?: string;
  sound_id?: string;
  action?: '+' | ':' | string; // speak, clear, or custom
  load_board?: { id: string };
}
```

---

# PART 4: TECHNICAL ARCHITECTURE

## 4.1 Technology Stack

### Frontend
| Component | Technology | Rationale |
|-----------|------------|-----------|
| Framework | React Native + Expo | Cross-platform (iOS, Android), single codebase |
| Web | Progressive Web App | Fallback for unsupported devices, accessibility |
| State | Zustand | Simple, fast, works with React Native |
| Storage | expo-sqlite + IndexedDB | Offline-first, local data |
| Haptics | expo-haptics | Cross-platform haptic feedback |
| Audio | expo-av | Sound playback |
| TTS | expo-speech + ElevenLabs API | Fallback + premium voices |

### Backend
| Component | Technology | Rationale |
|-----------|------------|-----------|
| Auth | Supabase Auth | Simple, generous free tier |
| Database | Supabase Postgres | Sync, user data |
| Storage | Supabase Storage | Images, voice samples |
| Realtime | Supabase Realtime | Multi-device sync |
| Payments | Stripe | Subscriptions, one-time purchases |
| AI | Claude API (Anthropic) | Prediction, context understanding |
| Voice | ElevenLabs API | Premium TTS, voice cloning |

### Symbols
| Source | License | Symbols | Notes |
|--------|---------|---------|-------|
| ARASAAC | CC BY-NC-SA | 13,000+ | Primary symbol set |
| Mulberry | CC BY-SA | 3,000+ | Adult-focused |
| OpenSymbols API | Various | 60,000+ | Search fallback |
| Custom | User-owned | Unlimited | Photos, drawings |

## 4.2 System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           RESONANCE ARCHITECTURE                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                         CLIENT LAYER                             │   │
│  │                                                                   │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │   │
│  │  │   iOS App   │  │ Android App │  │   Web PWA   │              │   │
│  │  │  (Expo)     │  │  (Expo)     │  │  (React)    │              │   │
│  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │   │
│  │         │                │                │                      │   │
│  │         └────────────────┼────────────────┘                      │   │
│  │                          │                                        │   │
│  │  ┌───────────────────────┴───────────────────────┐               │   │
│  │  │              SHARED REACT NATIVE CORE          │               │   │
│  │  │                                                │               │   │
│  │  │  ┌──────────┐ ┌──────────┐ ┌──────────┐       │               │   │
│  │  │  │ Communi- │ │ Sensory  │ │   AI     │       │               │   │
│  │  │  │ cation   │ │ Feedback │ │ Engine   │       │               │   │
│  │  │  │ Engine   │ │ System   │ │          │       │               │   │
│  │  │  └──────────┘ └──────────┘ └──────────┘       │               │   │
│  │  │                                                │               │   │
│  │  │  ┌──────────┐ ┌──────────┐ ┌──────────┐       │               │   │
│  │  │  │  Voice   │ │  Access- │ │   Sync   │       │               │   │
│  │  │  │  System  │ │  ibility │ │  Manager │       │               │   │
│  │  │  └──────────┘ └──────────┘ └──────────┘       │               │   │
│  │  └────────────────────────────────────────────────┘               │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                    │                                     │
│                                    │                                     │
│  ┌─────────────────────────────────┼─────────────────────────────────┐  │
│  │                         SERVICE LAYER                              │  │
│  │                                                                    │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │  │
│  │  │   Supabase   │  │  ElevenLabs  │  │   Claude     │             │  │
│  │  │              │  │              │  │   API        │             │  │
│  │  │  - Auth      │  │  - TTS       │  │              │             │  │
│  │  │  - Database  │  │  - Cloning   │  │  - Predict   │             │  │
│  │  │  - Storage   │  │  - Voices    │  │  - Context   │             │  │
│  │  │  - Realtime  │  │              │  │              │             │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘             │  │
│  │                                                                    │  │
│  │  ┌──────────────┐  ┌──────────────┐                               │  │
│  │  │    Stripe    │  │  OpenSymbols │                               │  │
│  │  │              │  │    API       │                               │  │
│  │  │  - Payments  │  │              │                               │  │
│  │  │  - Subs      │  │  - Symbol    │                               │  │
│  │  └──────────────┘  │    Search    │                               │  │
│  │                    └──────────────┘                               │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 4.3 Data Models

### Core Entities

```typescript
// User
interface User {
  id: string;
  email?: string;
  created_at: Date;
  tier: 'free' | 'plus' | 'voice' | 'lifetime';
  settings: UserSettings;
  voice_profile?: VoiceProfile;
}

// Vocabulary Board
interface Board {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  grid: GridConfig;
  buttons: Button[];
  parent_id?: string; // for folders
  is_core: boolean; // system-provided vs custom
  created_at: Date;
  updated_at: Date;
}

interface GridConfig {
  rows: number;
  columns: number;
  gap: number;
}

interface Button {
  id: string;
  board_id: string;
  position: { row: number; col: number };
  label: string;
  vocalization?: string; // what to speak (if different from label)
  symbol_id?: string;
  custom_image_uri?: string;
  background_color?: string;
  action: ButtonAction;
}

type ButtonAction = 
  | { type: 'speak' }
  | { type: 'navigate'; board_id: string }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'modifier'; value: string }; // +ed, +ing, etc.

// Symbol (from library)
interface Symbol {
  id: string;
  library: 'arasaac' | 'mulberry' | 'opensymbols' | 'custom';
  name: string;
  image_uri: string;
  tags: string[];
  locale: string;
}

// User Settings
interface UserSettings {
  // Display
  theme: 'light' | 'dark' | 'high-contrast';
  grid_size: { rows: number; cols: number };
  button_shape: 'square' | 'rounded' | 'circle';
  show_labels: boolean;
  label_position: 'above' | 'below' | 'hidden';
  
  // Sensory
  haptic_profile: string;
  visual_profile: string;
  audio_profile: string;
  sensory_mode: string;
  
  // Voice
  voice_type: 'native' | 'elevenlabs' | 'cloned';
  voice_id?: string;
  voice_rate: number;
  voice_pitch: number;
  
  // Accessibility
  switch_scanning: boolean;
  scan_speed: number;
  dwell_time: number;
  large_targets: boolean;
  reduced_motion: boolean;
  
  // Privacy
  sync_enabled: boolean;
  analytics_enabled: boolean;
  share_with_caregivers: string[]; // user IDs
}

// Voice Profile (for cloning)
interface VoiceProfile {
  id: string;
  user_id: string;
  elevenlabs_voice_id?: string;
  samples: VoiceSample[];
  status: 'collecting' | 'processing' | 'ready' | 'error';
  created_at: Date;
}

interface VoiceSample {
  id: string;
  audio_uri: string;
  duration_seconds: number;
  transcript?: string;
  uploaded_at: Date;
}
```

## 4.4 API Integration Details

### 4.4.1 ElevenLabs Integration

**Pricing Analysis (as of January 2026)**
| Plan | Cost | Credits | Characters | Cost/1K chars |
|------|------|---------|------------|---------------|
| Starter | $5/mo | 30,000 | ~60,000 | ~$0.08 |
| Creator | $22/mo | 100,000 | ~200,000 | ~$0.11 |
| Pro | $99/mo | 500,000 | ~1,000,000 | ~$0.10 |

**RESONANCE Strategy:**
- Free tier: Native device TTS only (zero cost)
- Plus tier: ElevenLabs standard voices (budgeted usage)
- Voice tier: ElevenLabs voice cloning + standard voices

**Usage Estimation:**
- Average AAC sentence: ~50 characters
- Active user: ~100 sentences/day = 5,000 chars/day = 150,000 chars/month
- At Creator plan rates: ~$16.50/user/month cost

**Cost Optimization:**
- Cache frequently used phrases (speak locally after first generation)
- Offer "download voice pack" for offline use
- Use native TTS for drafts, ElevenLabs for final speech

```typescript
// ElevenLabs API Integration
const ELEVENLABS_BASE = 'https://api.elevenlabs.io/v1';

interface ElevenLabsConfig {
  apiKey: string;
  voiceId: string;
  modelId: 'eleven_multilingual_v2' | 'eleven_turbo_v2_5';
}

async function textToSpeech(
  text: string, 
  config: ElevenLabsConfig
): Promise<ArrayBuffer> {
  const response = await fetch(
    `${ELEVENLABS_BASE}/text-to-speech/${config.voiceId}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': config.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: config.modelId,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.5,
          use_speaker_boost: true
        }
      })
    }
  );
  return response.arrayBuffer();
}

async function cloneVoice(
  name: string,
  samples: File[],
  apiKey: string
): Promise<string> {
  const formData = new FormData();
  formData.append('name', name);
  samples.forEach(sample => formData.append('files', sample));
  
  const response = await fetch(
    `${ELEVENLABS_BASE}/voices/add`,
    {
      method: 'POST',
      headers: { 'xi-api-key': apiKey },
      body: formData
    }
  );
  
  const { voice_id } = await response.json();
  return voice_id;
}
```

### 4.4.2 Haptic Feedback Integration

**Library:** `expo-haptics` (React Native / Expo)

```typescript
import * as Haptics from 'expo-haptics';

// Standard haptic patterns
async function triggerHaptic(pattern: HapticPattern): Promise<void> {
  if (pattern.intensity === 0) return;
  
  switch (pattern.type) {
    case 'impact':
      await Haptics.impactAsync(
        pattern.intensity === 'light' ? Haptics.ImpactFeedbackStyle.Light :
        pattern.intensity === 'medium' ? Haptics.ImpactFeedbackStyle.Medium :
        Haptics.ImpactFeedbackStyle.Heavy
      );
      break;
      
    case 'notification':
      await Haptics.notificationAsync(
        pattern.intensity === 'light' ? Haptics.NotificationFeedbackType.Success :
        pattern.intensity === 'medium' ? Haptics.NotificationFeedbackType.Warning :
        Haptics.NotificationFeedbackType.Error
      );
      break;
      
    case 'selection':
      await Haptics.selectionAsync();
      break;
      
    case 'custom':
      // Custom patterns using vibration API
      await playCustomPattern(pattern.pattern, pattern.duration);
      break;
  }
}

// For custom patterns, use react-native-haptic-patterns
import { HapticPatterns } from 'react-native-haptic-patterns';

async function playCustomPattern(
  pattern: number[], 
  duration: number
): Promise<void> {
  const events = pattern.map((value, index) => ({
    startTime: pattern.slice(0, index).reduce((a, b) => a + b, 0),
    endTime: pattern.slice(0, index + 1).reduce((a, b) => a + b, 0),
    isPause: index % 2 === 1 // odd indices are pauses
  }));
  
  await HapticPatterns.playRecordedPattern(events);
}
```

**Platform Notes:**
- iOS: Full Core Haptics support via Taptic Engine
- Android: Vibration API with less granularity
- Web: Web Vibration API (limited support)

### 4.4.3 OpenSymbols API Integration

```typescript
const OPENSYMBOLS_BASE = 'https://www.opensymbols.org/api/v1';

interface SymbolSearchResult {
  id: string;
  name: string;
  image_url: string;
  license: string;
  library: string;
}

async function searchSymbols(
  query: string,
  locale: string = 'en'
): Promise<SymbolSearchResult[]> {
  const response = await fetch(
    `${OPENSYMBOLS_BASE}/symbols/search?q=${encodeURIComponent(query)}&locale=${locale}`
  );
  return response.json();
}

async function getSymbol(id: string): Promise<SymbolSearchResult> {
  const response = await fetch(`${OPENSYMBOLS_BASE}/symbols/${id}`);
  return response.json();
}
```

### 4.4.4 Supabase Configuration

```typescript
// supabase/config.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schema (supabase/migrations/001_initial.sql)
/*
-- Users (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  tier TEXT DEFAULT 'free',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Boards
CREATE TABLE boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  grid JSONB NOT NULL,
  parent_id UUID REFERENCES boards(id),
  is_core BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Buttons
CREATE TABLE buttons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  board_id UUID REFERENCES boards(id) ON DELETE CASCADE,
  position JSONB NOT NULL,
  label TEXT NOT NULL,
  vocalization TEXT,
  symbol_id TEXT,
  custom_image_uri TEXT,
  background_color TEXT,
  action JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Voice profiles
CREATE TABLE voice_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  elevenlabs_voice_id TEXT,
  status TEXT DEFAULT 'collecting',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Voice samples
CREATE TABLE voice_samples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES voice_profiles(id) ON DELETE CASCADE,
  audio_uri TEXT NOT NULL,
  duration_seconds FLOAT NOT NULL,
  transcript TEXT,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE buttons ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_samples ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- ... (similar policies for all tables)
*/
```

---

# PART 5: VERIDIAN DESIGN SYSTEM

## 5.1 RESONANCE Brand Identity

### Primary Color: Lavender
**Hex:** `#c4a7e7`  
**Rationale:** Calming, associated with accessibility, distinct from other VERIDIAN tools

### Color Palette
```css
:root {
  /* Base - Purple-tinted dark tones */
  --color-bg: #16141a;
  --color-bg-light: #1f1c25;
  --color-bg-card: #1a1720;
  
  /* Text */
  --color-text: #e8e3db;
  --color-muted: #7a7267;
  
  /* Primary Accent - Lavender */
  --color-primary: #c4a7e7;
  --color-primary-light: #d4bff0;
  --color-primary-dark: #a48ac7;
  
  /* Secondary Accent - Soft Mint (for success states) */
  --color-secondary: #a8d8b9;
  
  /* Functional */
  --color-mint: #a8d8b9;
  --color-coral: #eb6f92;
  
  /* Borders */
  --color-border: #3d3847;
  --color-border-light: #2d2935;
}
```

### ASCII Logo
```
╦═╗╔═╗╔═╗╔═╗╔╗╔╔═╗╔╗╔╔═╗╔═╗
╠╦╝║╣ ╚═╗║ ║║║║╠═╣║║║║  ║╣ 
╩╚═╚═╝╚═╝╚═╝╝╚╝╩ ╩╝╚╝╚═╝╚═╝
```

### Mobile Fallback
```
RESONANCE
// COMMUNICATION WITHOUT BARRIERS
```

### Taglines
- Primary: "Communication Without Barriers"
- Technical: "Sensory-First AAC"
- Emotional: "Your Voice, Your Way"
- Mission: "15% to Sanctuaries"

## 5.2 UI Components (AAC-Specific)

### Symbol Button
```tsx
interface SymbolButtonProps {
  symbol: Symbol;
  label: string;
  size: 'small' | 'medium' | 'large';
  showLabel: boolean;
  labelPosition: 'above' | 'below';
  hapticProfile: HapticProfile;
  visualProfile: VisualProfile;
  onPress: () => void;
}

const SymbolButton: React.FC<SymbolButtonProps> = ({
  symbol,
  label,
  size,
  showLabel,
  labelPosition,
  hapticProfile,
  visualProfile,
  onPress
}) => {
  const handlePress = async () => {
    // Trigger haptic
    await triggerHaptic(hapticProfile.onTap);
    
    // Trigger visual
    triggerVisual(visualProfile.onTap);
    
    // Call handler
    onPress();
  };
  
  const sizeMap = {
    small: { button: 60, image: 40, text: 10 },
    medium: { button: 80, image: 56, text: 12 },
    large: { button: 100, image: 72, text: 14 }
  };
  
  const s = sizeMap[size];
  
  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.button,
        { width: s.button, height: s.button }
      ]}
      accessibilityLabel={label}
      accessibilityRole="button"
    >
      {showLabel && labelPosition === 'above' && (
        <Text style={[styles.label, { fontSize: s.text }]}>{label}</Text>
      )}
      
      <Image 
        source={{ uri: symbol.image_uri }}
        style={{ width: s.image, height: s.image }}
      />
      
      {showLabel && labelPosition === 'below' && (
        <Text style={[styles.label, { fontSize: s.text }]}>{label}</Text>
      )}
    </Pressable>
  );
};
```

### Message Bar
```tsx
const MessageBar: React.FC<{
  symbols: Symbol[];
  onSpeak: () => void;
  onClear: () => void;
  onBackspace: () => void;
}> = ({ symbols, onSpeak, onClear, onBackspace }) => {
  return (
    <View style={styles.messageBar}>
      <ScrollView 
        horizontal 
        style={styles.symbolRow}
        accessibilityLabel="Current message"
      >
        {symbols.map((symbol, index) => (
          <View key={index} style={styles.messageSymbol}>
            <Image source={{ uri: symbol.image_uri }} style={styles.smallSymbol} />
            <Text style={styles.symbolLabel}>{symbol.name}</Text>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.actions}>
        <TouchableOpacity onPress={onBackspace} accessibilityLabel="Delete last">
          <Text style={styles.actionButton}>[←]</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onClear} accessibilityLabel="Clear all">
          <Text style={styles.actionButton}>[X]</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onSpeak} accessibilityLabel="Speak message">
          <Text style={[styles.actionButton, styles.speakButton]}>[▶ SPEAK]</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
```

### Sensory Mode Switcher
```tsx
const SensoryModeSwitcher: React.FC = () => {
  const [mode, setMode] = useSensoryMode();
  
  const modes = [
    { id: 'calm', icon: '◯', label: 'Calm' },
    { id: 'engaged', icon: '◉', label: 'Engaged' },
    { id: 'sensory_seeking', icon: '✦', label: 'Sensory' },
    { id: 'focus', icon: '▪', label: 'Focus' }
  ];
  
  return (
    <View style={styles.modeSwitcher}>
      <Text style={styles.switcherLabel}>// SENSORY MODE</Text>
      <View style={styles.modeButtons}>
        {modes.map(m => (
          <TouchableOpacity
            key={m.id}
            onPress={() => setMode(m.id)}
            style={[
              styles.modeButton,
              mode === m.id && styles.modeButtonActive
            ]}
            accessibilityLabel={`${m.label} mode`}
            accessibilityState={{ selected: mode === m.id }}
          >
            <Text style={styles.modeIcon}>{m.icon}</Text>
            <Text style={styles.modeLabel}>{m.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
```

## 5.3 VERIDIAN Ethos Integration

### Solidarity Footer
```tsx
const SolidarityFooter: React.FC = () => (
  <View style={styles.solidarityFooter}>
    <View style={styles.solidarityBox}>
      <Text style={styles.solidarityTitle}>BUILDING SOMETHING BIGGER</Text>
      <Text style={styles.solidarityText}>
        15% of revenue from RESONANCE funds VERIDIAN SANCTUARIES
        — free emotional safety tools for anyone who needs them.
      </Text>
      <Text style={styles.solidarityText}>
        Your subscription helps keep grief tools free. Forever.
      </Text>
      <TouchableOpacity>
        <Text style={styles.solidarityLink}>[>] LEARN ABOUT SANCTUARIES</Text>
      </TouchableOpacity>
    </View>
  </View>
);
```

### Checkout Notice
```tsx
const CheckoutNotice: React.FC<{ tier: string; price: string }> = ({ tier, price }) => (
  <View style={styles.checkoutNotice}>
    <Text style={styles.checkoutTitle}>WHAT YOUR SUBSCRIPTION SUPPORTS</Text>
    <View style={styles.checkoutItems}>
      <Text style={styles.checkoutItem}>[/] Full access to RESONANCE {tier} features</Text>
      <Text style={styles.checkoutItem}>[/] 15% directed to free SANCTUARIES development</Text>
      <Text style={styles.checkoutItem}>[/] A business model that doesn't exploit anyone</Text>
    </View>
    <Text style={styles.checkoutThanks}>Thank you for building with us.</Text>
  </View>
);
```

---

# PART 6: MARKETING & POSITIONING

## 6.1 Core Messaging

### The Elevator Pitch
> RESONANCE is the first AAC app built sensory-first. Customizable haptics, visual feedback, and AI-powered voice cloning — so communication feels as good as it sounds. Free core tier, cross-platform, and 15% of revenue funds free grief tools through VERIDIAN SANCTUARIES.

### For Parents
> Your child deserves an AAC app that understands them. RESONANCE was built by a parent of an AAC user — with customizable sensory feedback that makes communication feel rewarding, not frustrating. And it's affordable: the free tier gives them everything they need to communicate.

### For Adults
> Your voice. Your choice. RESONANCE lets you clone your own voice — or choose one that represents you — so your AAC sounds like *you*, not a robot. Part-time or full-time, stressed or calm, you deserve communication tools that respect your autonomy.

### For Therapists
> Evidence-based AAC with modern technology. RESONANCE supports Open Board Format for easy import/export, provides opt-in analytics for progress tracking, and integrates sensory customization that you can adjust per client. Free for your clients to use at home.

## 6.2 Competitive Positioning

| Feature | Proloquo2Go | TouchChat | CoughDrop | RESONANCE |
|---------|-------------|-----------|-----------|-----------|
| Price | $249.99 | $299.99 | $9/mo or $295 | Free / $4.99 / $9.99 |
| Platforms | iOS only | iOS only | All | All |
| Voice Cloning | No | No | No | **Yes** |
| Sensory Customization | Basic | Basic | Basic | **Primary Feature** |
| AI Prediction | Limited | Limited | No | **Yes** |
| Open Board Format | No | No | Yes | Yes |
| Switch Scanning | Yes | Yes | Yes | Yes |
| Eye Gaze | Limited | Limited | Limited | Yes |
| Offline | Yes | Yes | Yes | Yes |
| Sanctuary Contribution | No | No | No | **15%** |

## 6.3 Launch Strategy

### Phase 1: Soft Launch (Month 1-2)
- Private beta with 50 families from autism/AAC communities
- Collect feedback on sensory profiles
- Iterate on core communication features
- Build testimonials

### Phase 2: Community Launch (Month 3)
- Product Hunt launch
- Reddit: r/autism, r/AAC, r/specialneeds, r/speechpathology
- Twitter/X: autism community, AAC professionals
- Parent forums and Facebook groups

### Phase 3: Professional Launch (Month 4-6)
- ASHA (American Speech-Language-Hearing Association) outreach
- SLP blog partnerships
- Disability advocacy organizations
- School district pilots

### Launch Copy

**Product Hunt Headline:**
> RESONANCE — Sensory-first AAC with voice cloning. Free.

**Product Hunt Tagline:**
> The first AAC app where communication *feels* good. Customizable haptics, AI prediction, and voice cloning — built by a parent, for everyone who needs it.

**Twitter/X Launch Thread:**
```
1/ Introducing RESONANCE — the AAC app I wish existed for my stepson.

Built sensory-first. Voice cloning so your AAC sounds like YOU. 
Free core tier. 15% to sanctuaries.

Here's why I built it 🧵

2/ I'm a parent of a 6-year-old AAC user. I've worked as a DSP for 2 years.

The problem? Existing AAC apps treat sensory feedback as an afterthought.
For autistic users, this is backwards.

3/ RESONANCE flips it.

Customizable haptic patterns.
Visual feedback you control.
Sound profiles (or silence).
Sensory presets for different contexts.

Communication should FEEL rewarding.

4/ And voice cloning.

Your child's AAC doesn't have to sound like a robot.
Clone their voice. Or choose one that fits.
Their words. Their voice.

5/ Free tier = full communication.
We don't paywall speaking.

Plus tier = sensory customization + AI prediction
Voice tier = voice cloning

15% of all revenue → free grief tools (VERIDIAN SANCTUARIES)

6/ Cross-platform from day one.
iOS, Android, Web.
No more iOS lock-in.

Open Board Format support.
Switch scanning.
Eye gaze ready.

7/ This is for:
- Non-speaking kids
- Adults who lose speech under stress
- Part-time AAC users
- Anyone who deserves communication tools that respect them

8/ Try it free. Forever.

resonance.io

Built with love by VERIDIAN SYNTHETICS.
```

## 6.4 Visual Assets

### App Store Screenshots (Descriptions)
1. **Hero:** "Communication Without Barriers" — main board view with vibrant symbols
2. **Sensory:** "Feel Every Word" — sensory mode switcher, haptic visualization
3. **Voice:** "Your Voice, Your Way" — voice cloning interface
4. **Accessibility:** "Built for Everyone" — switch scanning, high contrast mode
5. **Pricing:** "Free Core. Always." — tier comparison

### Logo Variations
- Full: ASCII art (desktop/web)
- Compact: "RESONANCE" text + soundwave icon
- Icon: Stylized "R" with soundwave

---

# PART 7: BUSINESS MODEL & PROJECTIONS

## 7.1 Pricing Structure

| Tier | Price | Target User |
|------|-------|-------------|
| **Free** | $0 | Everyone — core communication |
| **Plus** | $4.99/mo or $49/yr | Power users — sensory + AI |
| **Voice** | $9.99/mo or $99/yr | Premium — voice cloning |
| **Lifetime** | $149 one-time | Long-term users |

### Free Tier Commitment
Per Open Sanctuary Model V4:
> Core functionality is always free. A user can communicate effectively without ever paying.

Free includes:
- Full symbol vocabulary (5,000+ symbols)
- Basic TTS (device voices)
- Offline support
- Basic sensory feedback
- OBF import/export

### Revenue Allocation
```
RESONANCE Revenue
       │
       ├── 15% → VERIDIAN SANCTUARIES
       │         (grief tools, emotional safety)
       │
       └── 85% → Operations
                 ├── ElevenLabs API costs
                 ├── Supabase hosting
                 ├── Development
                 └── Living expenses
```

## 7.2 Cost Analysis

### Per-User Costs (Monthly)
| Cost | Free User | Plus User | Voice User |
|------|-----------|-----------|------------|
| Supabase | ~$0.01 | ~$0.05 | ~$0.10 |
| ElevenLabs | $0 | ~$5 | ~$15 |
| Claude API | $0 | ~$0.50 | ~$0.50 |
| **Total** | ~$0.01 | ~$5.55 | ~$15.60 |

### Margin Analysis
| Tier | Price | Costs | Gross Margin |
|------|-------|-------|--------------|
| Free | $0 | ~$0.01 | -$0.01 |
| Plus | $4.99 | ~$5.55 | -$0.56 |
| Voice | $9.99 | ~$15.60 | -$5.61 |
| Lifetime | $149 | ~$50 (2yr) | +$99 |

**Reality Check:** At current ElevenLabs pricing, the Plus and Voice tiers run negative margin on heavy users. Strategies:
1. **Tiered usage limits** within plans
2. **Aggressive caching** of generated audio
3. **Downloadable voice packs** (generate once, use offline)
4. **Negotiate volume pricing** with ElevenLabs at scale

**Revised Model:**
| Tier | Price | Included Usage | Overage |
|------|-------|----------------|---------|
| Plus | $4.99 | 50,000 chars/mo | $0.10/1K |
| Voice | $9.99 | 100,000 chars/mo | $0.10/1K |
| Lifetime | $149 | 2M chars total | $0.05/1K |

## 7.3 Growth Projections

### Year 1 Conservative Estimate
| Month | Free Users | Paid Users | MRR |
|-------|------------|------------|-----|
| 1 | 100 | 5 | $45 |
| 3 | 500 | 25 | $225 |
| 6 | 2,000 | 100 | $900 |
| 12 | 5,000 | 300 | $2,700 |

### Year 1 Optimistic Estimate
| Month | Free Users | Paid Users | MRR |
|-------|------------|------------|-----|
| 1 | 500 | 25 | $225 |
| 3 | 2,000 | 150 | $1,350 |
| 6 | 10,000 | 600 | $5,400 |
| 12 | 25,000 | 1,500 | $13,500 |

### Sanctuary Contribution (Year 1)
- Conservative: $2,700 × 12 × 15% = **$4,860/year**
- Optimistic: $13,500 × 12 × 15% = **$24,300/year**

---

# PART 8: BUILD PHASES

## Phase 0: Foundation (Week 1-2)
- [ ] Initialize Expo project with TypeScript
- [ ] Set up Supabase project (auth, database, storage)
- [ ] Configure Tailwind (NativeWind) with RESONANCE colors
- [ ] Create base component library
- [ ] Set up navigation structure

## Phase 1: Core Communication (Week 3-4)
- [ ] Symbol board renderer (grid layout)
- [ ] Button component with basic tap handling
- [ ] Message bar (sentence building)
- [ ] Basic TTS integration (Web Speech API)
- [ ] Local storage for boards

## Phase 2: Sensory System (Week 5-6)
- [ ] Haptic feedback integration (expo-haptics)
- [ ] Haptic profile system
- [ ] Visual feedback effects
- [ ] Audio cue system
- [ ] Sensory mode presets
- [ ] Settings UI for sensory customization

## Phase 3: Vocabulary & Symbols (Week 7-8)
- [ ] ARASAAC symbol integration
- [ ] OpenSymbols API integration
- [ ] Symbol search
- [ ] Custom image support
- [ ] Core vocabulary boards (pre-built)
- [ ] Board editor

## Phase 4: Accessibility (Week 9-10)
- [ ] Switch scanning implementation
- [ ] High contrast mode
- [ ] Large touch targets option
- [ ] Screen reader support (VoiceOver, TalkBack)
- [ ] Reduced motion mode
- [ ] Keyboard navigation

## Phase 5: AI & Prediction (Week 11-12)
- [ ] Local prediction model
- [ ] Claude API integration for context
- [ ] Emotion detection from usage patterns
- [ ] Suggestion UI
- [ ] Privacy controls

## Phase 6: Premium Voice (Week 13-14)
- [ ] ElevenLabs TTS integration
- [ ] Voice cloning flow
- [ ] Voice sample recorder
- [ ] Voice management UI
- [ ] Emotion-tagged speech

## Phase 7: Sync & Accounts (Week 15-16)
- [ ] Supabase auth integration
- [ ] Cloud sync for boards
- [ ] Multi-device support
- [ ] Caregiver sharing
- [ ] Export/import (OBF)

## Phase 8: Payments & Polish (Week 17-18)
- [ ] Stripe integration
- [ ] Subscription management
- [ ] Lifetime purchase flow
- [ ] Onboarding flow
- [ ] Tutorial/help system
- [ ] Analytics (opt-in, privacy-preserving)

## Phase 9: Launch Prep (Week 19-20)
- [ ] App Store assets
- [ ] Play Store assets
- [ ] Landing page (resonance.io)
- [ ] Documentation
- [ ] Beta testing
- [ ] Bug fixes

---

# PART 9: FILE STRUCTURE

```
resonance/
├── app/                          # Expo Router app directory
│   ├── (auth)/                   # Auth screens
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/                   # Main app tabs
│   │   ├── index.tsx             # Main communication board
│   │   ├── boards.tsx            # Board management
│   │   ├── voice.tsx             # Voice settings
│   │   └── settings.tsx          # App settings
│   ├── board/[id].tsx            # Individual board view
│   ├── _layout.tsx               # Root layout
│   └── +not-found.tsx
├── components/
│   ├── communication/
│   │   ├── SymbolButton.tsx
│   │   ├── MessageBar.tsx
│   │   ├── BoardGrid.tsx
│   │   └── PredictionBar.tsx
│   ├── sensory/
│   │   ├── HapticProvider.tsx
│   │   ├── VisualEffects.tsx
│   │   ├── AudioCues.tsx
│   │   └── SensoryModeSwitcher.tsx
│   ├── accessibility/
│   │   ├── SwitchScanner.tsx
│   │   └── HighContrastProvider.tsx
│   ├── voice/
│   │   ├── VoiceRecorder.tsx
│   │   └── VoiceSelector.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── ... (VERIDIAN components)
├── lib/
│   ├── supabase.ts               # Supabase client
│   ├── elevenlabs.ts             # ElevenLabs API
│   ├── anthropic.ts              # Claude API
│   ├── haptics.ts                # Haptic utilities
│   ├── tts.ts                    # Text-to-speech wrapper
│   ├── obf.ts                    # Open Board Format parser
│   └── symbols.ts                # Symbol library access
├── hooks/
│   ├── useHaptics.ts
│   ├── useSensoryMode.ts
│   ├── useVoice.ts
│   ├── usePrediction.ts
│   └── useBoard.ts
├── store/
│   ├── index.ts                  # Zustand store
│   ├── boardSlice.ts
│   ├── settingsSlice.ts
│   └── voiceSlice.ts
├── types/
│   ├── board.ts
│   ├── symbol.ts
│   ├── sensory.ts
│   └── voice.ts
├── constants/
│   ├── colors.ts
│   ├── hapticPresets.ts
│   ├── visualPresets.ts
│   └── coreVocabulary.ts
├── assets/
│   ├── symbols/                  # Bundled core symbols
│   ├── sounds/                   # Audio cues
│   └── images/
├── supabase/
│   └── migrations/
│       └── 001_initial.sql
├── app.json
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

# PART 10: APPENDICES

## Appendix A: Open Board Format (OBF) Specification Summary

```json
{
  "format": "open-board-0.1",
  "id": "unique-board-id",
  "locale": "en",
  "name": "My Board",
  "buttons": [
    {
      "id": "button-1",
      "label": "Hello",
      "vocalization": "Hello!",
      "image_id": "img-1",
      "action": "+"
    }
  ],
  "grid": {
    "rows": 3,
    "columns": 4,
    "order": [["button-1", "button-2", ...]]
  },
  "images": [
    {
      "id": "img-1",
      "url": "https://...",
      "content_type": "image/png"
    }
  ]
}
```

## Appendix B: Symbol Library Licenses

| Library | License | Commercial Use | Attribution |
|---------|---------|----------------|-------------|
| ARASAAC | CC BY-NC-SA 3.0 | Non-commercial only | Required |
| Mulberry | CC BY-SA 4.0 | Yes | Required |
| Sclera | CC BY-NC 3.0 | Non-commercial only | Required |
| OpenMoji | CC BY-SA 4.0 | Yes | Required |

**Note:** For commercial (paid tier) users, only Mulberry and OpenMoji symbols should be available, or use custom/user-uploaded symbols.

## Appendix C: Accessibility Standards

RESONANCE targets WCAG 2.1 AA compliance:
- 4.5:1 minimum contrast ratio for text
- 3:1 minimum contrast ratio for UI components
- 44x44pt minimum touch targets
- Focus indicators for all interactive elements
- Screen reader announcements for all actions
- No time limits on interactions
- No content that flashes more than 3 times per second

## Appendix D: Privacy & Data Handling

**Data Classification:**
| Data Type | Storage | Sync | Shared |
|-----------|---------|------|--------|
| Boards/Vocabulary | Local + Cloud (opt-in) | Yes (opt-in) | With caregivers (opt-in) |
| Communication logs | Local only | Never | Never |
| Voice samples | Local + Cloud (required for cloning) | Voice tier only | Never |
| Usage patterns | Local only | Never | Aggregated analytics (opt-in) |
| Personal info | Cloud (auth) | Yes | Never |

**GDPR/CCPA Compliance:**
- Right to access: Export all data in JSON format
- Right to deletion: Delete account removes all cloud data
- Right to portability: OBF export of vocabulary
- Data minimization: Only collect what's needed

---

# DOCUMENT METADATA

```
┌─────────────────────────────────────────────────────────────────┐
│  RESONANCE COMPLETE SPECIFICATION                               │
│  Version: 1.0                                                   │
│  Status: BUILD-READY                                            │
│  Last Updated: January 2026                                     │
│                                                                 │
│  Author: VERIDIAN SYNTHETICS                                    │
│  Contact: sky@veridian.io                                       │
│                                                                 │
│  License: Internal Use Only                                     │
│  Classification: CONFIDENTIAL                                   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  "Communication is a fundamental human right.           │   │
│  │   We don't paywall speaking."                           │   │
│  │                                                         │   │
│  │   — RESONANCE Design Principle                          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

*End of Specification*
