---
name: Nourish & Savor
colors:
  surface: '#f9f9f8'
  surface-dim: '#dadad9'
  surface-bright: '#f9f9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f3'
  surface-container: '#eeeeed'
  surface-container-high: '#e8e8e7'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1f0'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#9d4300'
  on-secondary: '#ffffff'
  secondary-container: '#fd761a'
  on-secondary-container: '#5c2400'
  tertiary: '#1b6d24'
  on-tertiary: '#ffffff'
  tertiary-container: '#64b462'
  on-tertiary-container: '#00430d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#a3f69c'
  tertiary-fixed-dim: '#88d982'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005312'
  background: '#f9f9f8'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 24px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-mobile: 0.75rem
  margin: 1rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style
The design system embodies a fresh, welcoming, and vitality-focused culinary identity. Built for health-conscious food lovers, individuals with dietary restrictions (celiac, vegan, vegetarian, allergy-sensitive), and fitness enthusiasts, it evokes clarity, culinary warmth, and culinary optimism. 

The aesthetic is Modern Tactile Minimalist with organic softness. Interfaces rely on expansive white space, airy layouts, and vibrant food photography. Visual weight is maintained through friendly roundedness, subtle warm elevations, and crisp chromatic accents that signify nutritional balance and freshness without clinical sterility.

## Colors
The palette balances wholesome vitality with culinary warmth:
- **Primary (`#10B981`)**: Fresh emerald/sage tone representing vitality, organic wellness, and active interaction states.
- **Secondary (`#F97316`)**: Warm roasted citrus orange driving appetite, primary calls to action, saved states, and culinary alerts.
- **Tertiary (`#2E7D32`)**: Deep leaf green providing grounded structural contrast, high-contrast accessible typography on light backgrounds, and verified badge indicators.
- **Neutral (`#FAFAF9`)**: Soft parchment cream canvas serving as the default non-glare background, accompanied by pure `#FFFFFF` for elevated cards and `#1C1917` for deep high-contrast text.

### Dietary & Health Palette
- **Gluten-Free / Celíaco**: Amber ochre (`#D97706`) with light cream surface (`#FEF3C7`).
- **Vegan**: Forest mint (`#059669`) with tender green surface (`#D1FAE5`).
- **Vegetarian**: Bright pistachio (`#65A30D`) with pale lime surface (`#ECFCCB`).
- **Fitness / High-Protein**: Sunlit coral (`#EA580C`) with warm peach surface (`#FFEDD5`).

## Typography
Plus Jakarta Sans serves as the single typographic voice across all hierarchy tiers. Its geometric clarity combined with friendly, sculpted terminals provides high legibility at arm's length (optimal when cooking in the kitchen) while maintaining a warm culinary feel.

- **Headlines**: Tight letter-spacing with solid weights (`700` and `800`) to anchor recipe names and nutritional highlights.
- **Body**: Generous line-heights (`150%`) ensuring recipe steps, preparation notes, and ingredient proportions are readable during hands-free glanceability.
- **Badges & Meta**: Clear `600` and `700` weights in uppercase or title-case to maintain legibility inside dietary tags.

## Layout & Spacing
A fluid 4-column layout tuned specifically for mobile interfaces, built around an 8pt spatial baseline grid:
- **Canvas Boundaries**: 16px (`1rem`) edge padding preserves comfortable thumb-reach zones without wasting screen width.
- **Horizontal Carousels**: Content ribbons (e.g., diet badges, featured recipes) break edge boundaries with an 16px start offset, allowing trailing cards to reveal 15% of their width to signal swipeability.
- **Spacing Cadence**:
  - `space-xs` (4px): Inner badge padding, micro-icon gaps.
  - `space-sm` (8px): Distance between metadata items, icon-to-label offsets.
  - `space-md` (16px): Standard gap between list items, card inner padding.
  - `space-lg` (24px): Separation between distinct recipe content sections (Ingredients vs Instructions).
  - `space-xl` (32px): Major vertical section breaks across feeds.

## Elevation & Depth
Depth relies on soft natural diffusion, matching the ambient warmth of natural kitchen lighting:

- **Flat Canvas (Level 0)**: `#FAFAF9` neutral tint providing a soothing canvas.
- **Surface Elevation (Level 1)**: Pure `#FFFFFF` cards using subtle warm ambient diffusion (`box-shadow: 0 4px 20px -2px rgba(28, 25, 23, 0.05)`). Borders are avoided or kept to an ultra-soft border of `1px solid rgba(28, 25, 23, 0.04)`.
- **Raised & Interactive (Level 2)**: Active floating controls, search bars, and preview modals (`box-shadow: 0 10px 25px -4px rgba(249, 115, 22, 0.12), 0 4px 10px -2px rgba(16, 185, 129, 0.06)`).
- **Video Overlays & Glass**: Semitransparent dark gradients (`linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%)`) over video previews, paired with backdrop blur (`backdrop-filter: blur(12px)`) on floating action controls and duration tags.

## Shapes
The shape strategy emphasizes tactile warmth and organic friendliness:
- **Base Rounding (`rounded-md`, 8px)**: Nutrition breakdown chips, thumbnail images, and input fields.
- **Intermediate Rounding (`rounded-xl`, 16px)**: Recipe action sheets, nested modules, and inner step indicators.
- **Container Rounding (`rounded-2xl`, 24px)**: Recipe cards, video preview containers, and bottom sheets.
- **Full Pill (`rounded-full`)**: Primary buttons, floating dietary tag filters, and playback pills.

## Components

### 1. Recipe Cards with Video Preview
- **Container**: `rounded-2xl` surface using pure white, with an embedded 16:9 or 4:5 aspect media container at the top.
- **Video Thumbnail**: Displays looping silent preview clips. Includes a top-right bookmark button on a glassmorphic circular chip (`rgba(255, 255, 255, 0.85)` + blur) and bottom-left video duration indicator with a mini play icon.
- **Content Area**: 16px inner padding featuring headline-md recipe title, prep time, difficulty rating, and dietary tags row.

### 2. Dietary Badges & Tags
- **Style**: Compact pill shape (`rounded-full`) with light tonal background and high-contrast text:
  - *Celíaco*: Amber background with deep amber label and wheat-crossed glyph.
  - *Vegano*: Mint background with emerald label and sprout glyph.
  - *Vegetariano*: Pistachio background with lime label and leaf glyph.
  - *Fitness*: Peach background with deep orange label and thunder/flame glyph.
- **State**: Tap-to-filter toggles transition to solid color fills with white text.

### 3. Buttons
- **Primary (CTA)**: Warm orange (`#F97316`) background with white bold text, full pill curvature (`rounded-full`), height 52px for comfortable thumb targeting. Tactile scale-down animation (`transform: scale(0.98)`) on press.
- **Secondary**: Fresh emerald outline (`1.5px solid #10B981`) or soft sage tint (`#ECFDF5`) with emerald text.
- **Icon Actions**: 44x44px circular tap targets with subtle ambient elevation.

### 4. Input Fields & Search
- **Search Bar**: 52px height, full pill or `rounded-xl`, `#FFFFFF` surface with `#FAFAF9` subtle stroke, magnifying glass in `#10B981`, and placeholder in warm neutral muted text.
- **Dietary Multi-select Inputs**: Horizontal scrollable list of toggle chips with smooth spring animations when selected.

### 5. Lists & Ingredients
- **Checkable Ingredients**: Custom circular checkboxes with emerald fill and white checkmark on completion; checked items receive a subtle opacity reduction (`0.5`) and smooth strikethrough animation.
- **Recipe Steps**: Numbered circles in secondary orange accent, linked visually with a faint 2px vertical guide track.