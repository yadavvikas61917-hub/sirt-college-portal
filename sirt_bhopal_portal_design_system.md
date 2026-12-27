---
name: "SIRT Bhopal Campus Portal"
description: "Mobile-first academic and placement portal design system anchored in SIRT Bhopal's heritage maroon and academic gold."
---

## Overview

The **SIRT Bhopal Campus Portal** design system brings together students, faculty, department HODs, and the Placement Cell in a unified, mobile-first academic workspace. Inspired by the official Sagar Institute of Research & Technology (SIRT) crest, the visual language pairs authoritative **Heritage Maroon** with **Academic Gold** on warm, legible ivory surfaces.

- **Brand Personality:** Trustworthy, structured, responsive, and campus-native.
- **Target Audience:** Engineering students (CSE, CSIT, AIML, AIDS, CSBS, Cyber Security, EC/ECE, ME, CE, EX), faculty, department HODs, and placement officers on mobile devices.
- **Design Style:** Modern institutional mobile UI with generous 16px card radii, crisp hairline borders, soft tonal layering, and high-contrast status indicators.

## Colors

The palette derives from the SIRT Bhopal crest: deep maroon (`#690008` / `#8B1A1A`) for primary institutional actions, warm gold (`#765B00` / `#FFDF94`) for academic distinction and highlights, and warm parchment-ivory surfaces (`#FFF8F6` / `#FFFFFF`) that reduce glare on mobile screens.

- **Primary:** Deep SIRT Maroon for primary CTAs, active tabs, and institutional headers.
- **Gold & Secondary:** Academic Gold for department badges, honors, and placement shortlist highlights.
- **Semantic Status:** Dedicated `success`, `warning`, and `error` tokens for teacher approval ("Allow"), placement eligibility checks, and document bin actions.

```yaml
colors:
  light:
    primary: "#690008"
    on-primary: "#FFFFFF"
    primary-container: "#8B1A1A"
    on-primary-container: "#FF9A91"
    secondary: "#805600"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDC267"
    on-secondary-container: "#754E00"
    tertiary: "#003450"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#004C71"
    on-tertiary-container: "#86BCE7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#201A18"
    surface: "#FFF8F6"
    surface-dim: "#E4D7D4"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FEF1ED"
    surface-container: "#F8EBE7"
    surface-container-high: "#F2E5E1"
    surface-container-highest: "#EDE0DC"
    on-surface: "#201A18"
    surface-variant: "#FDDBD7"
    on-surface-variant: "#58413F"
    outline: "#8C716E"
    outline-variant: "#E0BFBC"
    inverse-surface: "#362F2C"
    inverse-on-surface: "#FBEEEA"
    inverse-primary: "#FFB3AC"
    gold: "#765B00"
    on-gold: "#FFFFFF"
    gold-container: "#FFDF94"
    on-gold-container: "#251A00"
    success: "#0B6D36"
    on-success: "#FFFFFF"
    success-container: "#9EF6B0"
    on-success-container: "#00210B"
    warning: "#9B4500"
    on-warning: "#FFFFFF"
    warning-container: "#FFDBCA"
    on-warning-container: "#331200"
  dark:
    primary: "#FFB3AC"
    on-primary: "#680007"
    primary-container: "#8B1A1A"
    on-primary-container: "#FF9A91"
    secondary: "#F7BC62"
    on-secondary: "#442C00"
    secondary-container: "#875A00"
    on-secondary-container: "#FFDBA9"
    tertiary: "#96CCF8"
    on-tertiary: "#00344F"
    tertiary-container: "#004C71"
    on-tertiary-container: "#86BCE7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#181210"
    on-background: "#EDE0DC"
    surface: "#181210"
    surface-dim: "#181210"
    surface-bright: "#3F3835"
    surface-container-lowest: "#120D0B"
    surface-container-low: "#201A18"
    surface-container: "#241E1C"
    surface-container-high: "#2F2926"
    surface-container-highest: "#3A3331"
    on-surface: "#EDE0DC"
    surface-variant: "#58413F"
    on-surface-variant: "#E0BFBC"
    outline: "#A78A87"
    outline-variant: "#58413F"
    inverse-surface: "#EDE0DC"
    inverse-on-surface: "#362F2C"
    inverse-primary: "#AC322E"
    gold: "#EEC148"
    on-gold: "#3E2E00"
    gold-container: "#594400"
    on-gold-container: "#FFDF94"
    success: "#82D996"
    on-success: "#003918"
    success-container: "#005226"
    on-success-container: "#9EF6B0"
    warning: "#FFB68E"
    on-warning: "#532200"
    warning-container: "#763300"
    on-warning-container: "#FFDBCA"
```

## Typography

**Wix Madefor Display** brings crisp geometric clarity to mobile headers and section titles, while **Instrument Sans** handles form inputs, document lists, and notices with high legibility. **Source Code Pro** is reserved for branch codes, teacher IDs, enrollment numbers, CGPA values, and file sizes.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Designed exclusively for **mobile viewports (390px)** with a single-column fluid grid, `16px` horizontal page padding, and `12px`–`16px` card gutters. Touch targets maintain a minimum `44px` height for effortless one-handed use.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-lowest` cards) paired with subtle `1px` `outline-variant` borders and soft ambient shadows on floating bottom navigation and modal sheets.

## Shapes

Generous `16px` card corners and `12px` input/button corners create an approachable, modern mobile feel, while `full` pills highlight branch, section, and eligibility badges.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions snap cleanly within `120ms` for tab switches, eligibility checks, and document actions, with smooth `220ms` ease-out transitions for bottom sheets and role drawers.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, supportive, and campus-practical (e.g., *"Waiting for HOD Approval"*, *"Eligible for TCS Digital"*).
- **Capitalisation:** Title Case for screen headers and company/department names; Sentence case for notices, eligibility reasons, and feedback prompts.
- **Button Labels:** Action-oriented verbs (*"Allow Teacher"*, *"Upload Certificate"*, *"Check Eligibility & Apply"*, *"Message Student"*).
- **Numbers & Codes:** Tabular monospace for CGPA (`8.42`), branch codes (`SIRT-CSE-24`), file sizes (`1.4 MB`), and dates (`27 Dec 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
