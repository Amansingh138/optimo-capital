# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Optimo Capital
**Category:** Fintech / Lending
**Style:** Clean, Minimal, Trustworthy

---

## Global Rules

### Color Palette

| Role | Hex | Tailwind | Usage |
|------|-----|----------|-------|
| Primary | `#2563EB` | `blue-600` | Primary Buttons, Links, Highlights |
| Primary Hover | `#1D4ED8` | `blue-700` | Hover states |
| Secondary | `#F1F5F9` | `slate-100` | Secondary Buttons, Backgrounds |
| Accent | `#0F172A` | `slate-900` | Headlines, Strong UI elements |
| Background | `#FFFFFF` | `white` | Main page background |
| Surface | `#F8FAFC` | `slate-50` | Section backgrounds, Cards |
| Text Main | `#1E293B` | `slate-800` | Body text |
| Text Muted | `#64748B` | `slate-500` | Subtitles, captions |
| Success | `#10B981` | `emerald-500`| Trust signals, success states |

**Color Notes:** Trustworthy Blue, Clean White/Slate visuals. No "Gold" unless for subtle premium accents (optional).

### Typography

- **Font Family:** 'Inter', sans-serif
- **Headings:** Bold/Semibold, tight tracking (-0.02em)
- **Body:** Regular/Medium, relaxed line-height (1.6)
- **Google Fonts:** [Inter](https://fonts.google.com/specimen/Inter)

### Spacing & Radius

- **Border Radius:** `12px` (Primary), `8px` (Small elements), `24px` (Large containers)
- **Spacing:** Generous whitespace. Sections should have `py-20` (80px) or `py-24` (96px).

### Shadows

- **Card Shadow:** `0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)` (Tailwind `shadow-md`)
- **Hover Shadow:** `0 10px 15px -3px rgba(0, 0, 0, 0.05)` (Tailwind `shadow-xl`)

---

## Component Specs

### Buttons

- **Primary:** Blue background (`bg-blue-600`), White text, Rounded-lg, `px-6 py-3`. Hover: `bg-blue-700`.
- **Secondary:** Slate-100 background (`bg-slate-100`), Slate-900 text. Hover: `bg-slate-200`.
- **Outline:** Border-2, `border-slate-200`.

### Cards

- **Style:** Clean white surface, subtle border `border-slate-100`, shadow-sm.
- **Interaction:** Lift on hover (`-translate-y-1`), shadow increase.

### Animation Guidelines (Micro-interactions)

- **Duration:** 300ms
- **Easing:** `ease-out`
- **Types:**
  - Fade In Up (for sections)
  - Scaling (for buttons/cards)
  - Counter (for numbers)
  - **Do NOT use:** Excessive motion, bouncy effects, liquid morphing.

---

## Pre-Delivery Checklist

- [ ] Font is Inter
- [ ] Primary Color is Blue (#2563EB)
- [ ] No Lorem Ipsum (use real fintech copy)
- [ ] Mobile Responsive (Stack columns on <768px)
- [ ] Icons are Lucide React (standard strokes)
