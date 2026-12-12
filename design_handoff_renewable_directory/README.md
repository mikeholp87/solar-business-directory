# Handoff: The Renewable Directory — Design System

## Overview
The Renewable Directory is the UK's directory of MCS-certified renewable-energy installers (solar PV, battery storage, air-source heat pumps, EV chargers, commercial). This package defines the complete visual system — colour, type, spacing, and the core component library — so it can be implemented in a real Next.js + Tailwind codebase.

## About the Design Files
The files in this bundle are **design references created in HTML** — a single living style-guide (`Renewable Directory Design System.dc.html`) showing the intended look of every token and component. They are **not** production code to copy directly. The task is to **recreate these designs in the target codebase** (Next.js + Tailwind + lucide-react) using its established patterns. Use `tokens/tailwind.theme.ts` and `tokens/globals.css` as the source of truth for values.

## Fidelity
**High-fidelity.** Colours, typography, radii, shadows, and spacing are final. Recreate the UI to match. The only placeholders are the **logo mark** (drop in the supplied SVG) and per-installer **company logos** (user content).

## Design Tokens

### Colour
| Token | Hex | Use |
|---|---|---|
| `brand.green` | `#00A651` | Primary CTAs, active icons, accents |
| `brand.green-hover` | `#008F46` | Primary button hover |
| `brand.green-soft` | `#E6F7EE` | Icon tiles, soft badges |
| `brand.navy` | `#102A43` | Headings, ink, dark sections, secondary button |
| `brand.navy-hover` | `#1B3A5C` | Navy button hover |
| `surface.DEFAULT` | `#F5F7FA` | Page background |
| `surface.alt` | `#EEF2F5` | Chips, tag pills, logo placeholders |
| `white` | `#FFFFFF` | Cards |
| `ink.muted` | `#486581` | Body text |
| `ink.subtle` | `#829AB1` | Captions, meta, icon strokes on light |
| `line` | `#E3E8EF` | Borders / dividers |
| (dark-mode meta on navy) | `#9FB3C8` | Body text on navy |

### Typography — Montserrat (`next/font/google`, weights 400 500 600 700 800)
| Style | Size / Weight | Tailwind |
|---|---|---|
| Display | 48 / 800 / -2% tracking | `text-5xl font-extrabold tracking-tight` |
| Heading 1 | 34 / 800 | `text-4xl font-extrabold` |
| Heading 2 | 24 / 700 | `text-2xl font-bold` |
| Heading 3 | 18 / 700 | `text-lg font-bold` |
| Body | 16 / 400 | `text-base` |
| Small / meta | 13 / 400–600 | `text-sm` |
| Overline | 12 / 700 / uppercase / .1em | `text-xs font-bold uppercase tracking-wider` |

Logo lockup: "THE" 9–13px green 700 · "RENEWABLE" 800 · "DIRECTORY" 700 letter-spacing .15–.2em.

### Radius / Shadow / Spacing
- `radius-card: 16px`, `radius-btn: 10px`, pills `9999px`.
- `shadow-card: 0 2px 10px rgba(16,42,67,.05)`, `shadow-hero: 0 8px 24px rgba(16,42,67,.08)`.
- Spacing: Tailwind default 4px step. Section padding `56px` vertical; card padding `24px`; container `max-w-[1120px]`.

## Icons
Use **lucide-react**. Mapping (2px stroke, `round` caps/joins):
- Solar PV → `Sun` · Battery Storage → `BatteryCharging` · Air-source heat pump → `Fan` · EV Charger → `PlugZap` · Commercial → `Building2`
- Feature strip: `ShieldCheck` (Trusted & Verified), `Users` (Local & Reliable), `FileText` (Compare Quotes), `Star` (Rated & Reviewed), `Leaf` (Cleaner Future)
- UI: `MapPin` (location), `ChevronDown` (dropdowns), `CheckCircle2` (trust ticks), `Star` (ratings)

## Components / Views

### Header / Nav (sticky, white, `shadow-card`)
Logo left · centre nav (Find Installers, Categories, Resources, For Installers — each with `ChevronDown`) · right: "Add Your Business" (outline) + "Sign In" (green solid). Height ~70px, horizontal padding 24px.

### Buttons
- **Primary**: `bg-brand-green text-white font-bold rounded-btn px-6 py-3`, hover `bg-brand-green-hover`.
- **Secondary / outline**: `bg-white border-[1.5px] border-brand-green text-ink rounded-btn`, hover `bg-brand-green-soft`.
- **Navy**: `bg-brand-navy text-white`, hover `bg-brand-navy-hover`.
- **Text**: transparent, `text-ink-muted`, hover `bg-surface`.
- **Disabled**: `bg-[#B8C4D6] text-white cursor-not-allowed`.

### Inputs
48px tall, `border-[1.5px] border-line rounded-btn px-3.5`, leading icon `ink-subtle`. Focus ring `brand-green`. Label 13px 600 above.

### Hero search bar
White pill container `rounded-2xl p-2 shadow-hero`: postcode input (MapPin) · divider · service select (ChevronDown) · green "Search Installers" button. Below: three `CheckCircle2` trust ticks.

### Category card
`bg-white border border-line rounded-card p-6 text-center`. 56px `green-soft` icon tile, 28px green Lucide icon, two-line 15px 700 label. Hover: `border-brand-green` + `0 10px 24px rgba(0,166,81,.12)`.

### Feature strip
`bg-brand-navy rounded-[20px] p-11`, 5-col grid. Each: 34px green Lucide icon · uppercase 14px 700 white title · 13px `#9FB3C8` description.

### Installer listing card
`bg-white border border-line rounded-card p-6 shadow-card`. Row: 64px logo tile (`surface-alt`) · name (18px 800) + optional "Verified" green pill · star rating row (`Star` filled green / `#CBD5E0` empty) + "4.8 · 126 reviews" · `MapPin` location line. Tag pills (`surface-alt`, `ink-muted`, 12px). Footer: green "Request a Quote" + outline "View Profile". **Featured** variant adds a `bg-brand-navy` "Featured" pill top-right.

### Badges / pills
- Trust tick: `CheckCircle2` green + 14px 600 label.
- Status pill: `bg-green-soft text-green-hover` (Verified) / `bg-surface-alt text-ink-muted` (Featured/tags), `text-xs font-bold px-3 py-1 rounded-full`.

### Footer
`bg-brand-navy rounded-[20px] p-11`. 4-col: brand + blurb, Directory, Company, Legal. Divider `rgba(255,255,255,.1)`, bottom row copyright + tagline. Links `#9FB3C8`.

## Interactions & Behavior
- Nav dropdowns open on hover/click (mega-menu of categories/resources).
- Cards: hover lift/shadow as specified; whole card links to installer profile (buttons stop propagation).
- Search: validates a UK postcode, then routes to `/installers?postcode=&service=`.
- Rating stars are read-only display.
- Transitions: `150ms ease` on colour/shadow/border for buttons and cards.

## State Management
Directory listing page needs: `postcode`, `service`, `results[]`, `filters` (category, distance, rating, MCS), `sort`, `page`. Header needs `authState`. Fetch installers from your API; card is a pure presentational component fed one installer object.

## Assets
- **Approved Installer badge**: `assets/logo-badge.jpeg` — circular "MCS Certified / Verified Member" trust seal. Use on installer profiles/cards (40–64px inline, up to 120px hero). Keep fully circular.
- **Logo**: supplied by client as SVG (horizontal, stacked, icon-only, favicon). Placeholders in the mocks mark exact positions/sizes; the badge currently fills the icon slots.
- **Company logos**: user-uploaded per installer.
- **Hero image**: photographic (rooftop solar / heat pump) — client-supplied.
- No icon assets needed — use `lucide-react`.

## Files
- `Renewable Directory Design System.dc.html` — visual style-guide (open in a browser to view all tokens + components).
- `tokens/tailwind.theme.ts` — paste into `tailwind.config.ts` `theme.extend`.
- `tokens/globals.css` — CSS custom properties + font/reset notes.
