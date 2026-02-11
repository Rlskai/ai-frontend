# Visimate Landing Page — Build Instructions

> **Purpose:** Step-by-step deterministic instructions for an AI agent to build a landing page for **Visimate** (a video automation service) that mirrors the Linear.app dark aesthetic.
> **Target project:** `/Users/Ryan/Projects/frontend-workflow-lab`
> **Stack:** Next.js 16, React 19, Tailwind CSS v4, TypeScript 5, Geist font (already loaded in layout.tsx)
> **Convention:** `[AGENT]` = agent executes. `[FILE]` = file to create/edit. `[VERIFY]` = agent must confirm output.

---

## Reference Design Analysis (Linear.app Hero)

### Extracted Design Tokens

```
BACKGROUND
  Page background:          #08090a (near-black with slight blue undertone)
  Nav background:           transparent (over page bg)
  Card/orb glow area:       radial gradient from #1a1a2e center → transparent

TYPOGRAPHY
  Nav links:                14px, font-weight 400, color #8a8f98 (muted gray), hover → #ffffff
  Eyebrow text:             14px, font-weight 400, color #8a8f98, letter-spacing 0.02em
  Hero heading:             64px, font-weight 600, color #f1f1f1, letter-spacing -0.03em, line-height 1.1
  Hero paragraph:           18px, font-weight 400, color #8a8f98, line-height 1.7, max-width 540px
  CTA button text:          14px, font-weight 500, color #ffffff

COLORS
  Primary accent:           #7c5cfc (purple/violet — we adapt to #6d5aed for Visimate brand)
  Muted text:               #8a8f98
  Border subtle:            #1e2028
  Button bg:                #1e2028 with 1px border #2e3039
  Button hover bg:          #282a36
  Glow/orb highlight:       #7c5cfc at 30% opacity

SPACING (8px grid)
  Nav height:               64px (h-16)
  Nav horizontal padding:   32px (px-8)
  Hero section top padding: 120px from nav bottom
  Hero text gap:            24px between eyebrow → heading → paragraph → CTA
  CTA button padding:       12px 24px (py-3 px-6)
  Page max-width:           1200px (max-w-[1200px])

EFFECTS
  Orb:                      ~280px sphere, radial gradient, subtle purple rim light
  Orb shadow:               0 0 120px 40px rgba(124,92,252,0.15)
  Page vignette:            radial-gradient(ellipse at 50% 0%, transparent 60%, #08090a 100%)
  CTA button:               rounded-full, subtle border, left icon (sparkle ✦)
  Nav "Sign up" button:     rounded-full, bg #6d5aed, px-4 py-1.5
```

### Visual Layout (Top to Bottom)

```
┌─────────────────────────────────────────────────────────┐
│  NAVBAR: Logo | Features Method Customers Changelog ... │ Log in [Sign up]
├─────────────────────────────────────────────────────────┤
│                                                         │
│                    ┌─────────┐                          │
│                    │  3D ORB │  (CSS radial gradient    │
│                    │  SPHERE │   sphere with glow)      │
│                    └─────────┘                          │
│                                                         │
│              Visimate 2025 Release          ← eyebrow   │
│                                                         │
│            Automate your                   ← heading    │
│              video workflow                             │
│                                                         │
│         Transform raw footage into polished ← paragraph │
│         content at scale. Visimate handles              │
│         editing, captions, and publishing               │
│         so your team ships faster.                      │
│                                                         │
│           [✦ Learn more about Visimate]    ← CTA        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Pre-Flight Checks

### Step 0A: Verify Branch

```bash
# [AGENT] Create a new branch for this work
git checkout main
git pull origin main 2>/dev/null || true
git checkout -b feat/visimate-landing-page
# [VERIFY] Agent is on branch feat/visimate-landing-page
```

### Step 0B: Verify Dependencies

```bash
# [AGENT] Check that required deps exist
cat package.json
# [VERIFY] Must have: next, react, react-dom, tailwindcss, @tailwindcss/postcss
# No additional npm packages are needed — everything is built with Tailwind CSS v4 utility classes
```

### Step 0C: Verify Project Structure

```
# [VERIFY] These files must exist before proceeding:
src/app/layout.tsx        ← Root layout with Geist font
src/app/globals.css       ← Tailwind v4 import
src/app/page.tsx          ← Will be replaced
postcss.config.mjs        ← @tailwindcss/postcss plugin
tsconfig.json             ← Path alias @/* → ./src/*
```

---

## Step 1: Replace globals.css

> **[FILE]** `src/app/globals.css`
> **Action:** Replace entire contents

```css
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-border: var(--border);
  --color-accent: var(--accent);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

:root {
  --background: #08090a;
  --foreground: #f1f1f1;
  --muted: #1e2028;
  --muted-foreground: #8a8f98;
  --primary: #6d5aed;
  --primary-foreground: #ffffff;
  --border: #1e2028;
  --accent: #7c5cfc;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Utility: text-balance for headings */
@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
```

### Design Token Rationale

| Token                | Value       | Purpose                                    |
|:---------------------|:------------|:-------------------------------------------|
| `--background`       | `#08090a`   | Near-black page bg matching Linear         |
| `--foreground`       | `#f1f1f1`   | Off-white primary text                     |
| `--muted`            | `#1e2028`   | Subtle surface color (buttons, borders)    |
| `--muted-foreground` | `#8a8f98`   | Secondary/body text gray                   |
| `--primary`          | `#6d5aed`   | Visimate brand purple (adapted from Linear)|
| `--border`           | `#1e2028`   | Subtle dark borders                        |
| `--accent`           | `#7c5cfc`   | Brighter purple for glows and highlights   |

---

## Step 2: Update layout.tsx

> **[FILE]** `src/app/layout.tsx`
> **Action:** Replace entire contents

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Visimate — Automate Your Video Workflow",
  description:
    "Transform raw footage into polished content at scale. Visimate handles editing, captions, and publishing so your team ships faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
```

### Key Changes from Default
- `<html lang="en" className="dark">` — forces dark mode
- Metadata updated for Visimate branding
- Body uses design token classes `bg-background text-foreground`

---

## Step 3: Create the Navbar Component

> **[FILE]** `src/components/navbar.tsx`
> **Action:** Create new file

```tsx
import Link from "next/link";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#method" },
  { label: "Customers", href: "#customers" },
  { label: "Changelog", href: "#changelog" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 sm:px-8">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary-foreground"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold text-foreground">
              Visimate
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-1.5 text-[14px] font-normal text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="hidden text-[14px] font-normal text-muted-foreground transition-colors duration-150 hover:text-foreground sm:block"
          >
            Log in
          </Link>
          <Link
            href="#"
            className="rounded-full bg-primary px-4 py-1.5 text-[13px] font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
```

### Navbar Specifications
- **Height:** 64px (`h-16`)
- **Position:** `fixed top-0` with `z-50`
- **Background:** transparent (content scrolls behind)
- **Max width:** 1200px centered
- **Link style:** 14px, `#8a8f98` → white on hover, 150ms transition
- **Sign up button:** `rounded-full`, `bg-primary`, 13px font
- **Logo:** 32×32 purple rounded square with video camera SVG icon

---

## Step 4: Create the Orb Component

> **[FILE]** `src/components/orb.tsx`
> **Action:** Create new file

This replicates the 3D sphere/orb from the Linear hero using pure CSS gradients.

```tsx
export function Orb() {
  return (
    <div className="relative mx-auto h-[280px] w-[280px]">
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full opacity-40 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, #7c5cfc 0%, transparent 70%)",
        }}
      />

      {/* Main sphere */}
      <div
        className="absolute inset-[20px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 25%, #2a2640 0%, #13111c 40%, #08090a 75%)",
          boxShadow:
            "inset -4px -8px 40px rgba(124,92,252,0.15), inset 2px 2px 20px rgba(255,255,255,0.03)",
        }}
      />

      {/* Rim light (top-right arc) */}
      <div
        className="absolute inset-[20px] rounded-full"
        style={{
          background:
            "linear-gradient(135deg, transparent 40%, rgba(124,92,252,0.25) 55%, transparent 70%)",
        }}
      />

      {/* Specular highlight */}
      <div
        className="absolute left-[30%] top-[15%] h-[45%] w-[50%] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #ffffff 0%, transparent 70%)",
        }}
      />

      {/* Diagonal stripe accents (3 lines across sphere) */}
      <div className="absolute inset-[20px] overflow-hidden rounded-full">
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                -35deg,
                transparent 28%,
                rgba(124,92,252,0.12) 29%,
                rgba(124,92,252,0.12) 30%,
                transparent 31%,
                transparent 42%,
                rgba(124,92,252,0.08) 43%,
                rgba(124,92,252,0.08) 44%,
                transparent 45%,
                transparent 56%,
                rgba(124,92,252,0.05) 57%,
                rgba(124,92,252,0.05) 58%,
                transparent 59%
              )
            `,
          }}
        />
      </div>
    </div>
  );
}
```

### Orb Specifications
- **Container:** 280×280px, centered
- **Glow:** `blur-[80px]`, `opacity-40`, purple radial gradient
- **Sphere body:** Dark radial gradient with light source at 35% 25% (upper-left)
- **Rim light:** 135deg linear gradient, purple at 25% opacity
- **Specular:** Subtle white ellipse at 7% opacity
- **Stripes:** 3 diagonal lines at -35deg matching Linear's orbital rings

---

## Step 5: Create the Hero Section Component

> **[FILE]** `src/components/hero.tsx`
> **Action:** Create new file

```tsx
import { Orb } from "@/components/orb";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16">
      {/* Background vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(124,92,252,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Orb */}
      <div className="relative z-10 mb-12">
        <Orb />
      </div>

      {/* Eyebrow */}
      <p className="relative z-10 mb-6 text-[14px] font-normal tracking-[0.02em] text-muted-foreground">
        Visimate 2025 Release
      </p>

      {/* Heading */}
      <h1 className="relative z-10 mb-6 max-w-[720px] text-center text-[56px] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground text-balance sm:text-[64px]">
        Automate your video workflow
      </h1>

      {/* Paragraph */}
      <p className="relative z-10 mb-10 max-w-[540px] text-center text-[17px] font-normal leading-[1.7] text-muted-foreground">
        Transform raw footage into polished content at scale. Visimate handles
        editing, captions, and publishing so your team ships faster.
      </p>

      {/* CTA Button */}
      <a
        href="#"
        className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#2e3039] bg-muted px-6 py-3 text-[14px] font-medium text-foreground transition-all duration-200 hover:border-[#3e4049] hover:bg-[#282a36]"
      >
        <span className="text-primary">✦</span>
        Learn more about Visimate
      </a>
    </section>
  );
}
```

### Hero Specifications

| Element     | Font Size | Weight | Color              | Spacing              |
|:------------|:----------|:-------|:-------------------|:---------------------|
| Eyebrow     | 14px      | 400    | `--muted-foreground` | `mb-6`, tracking 0.02em |
| Heading     | 64px (sm+), 56px (mobile) | 600 | `--foreground` | `mb-6`, tracking -0.03em, line-height 1.08 |
| Paragraph   | 17px      | 400    | `--muted-foreground` | `mb-10`, line-height 1.7, max-w 540px |
| CTA button  | 14px      | 500    | `--foreground`     | `px-6 py-3`, rounded-full |

- **Background vignette:** Radial gradient, purple at 6% opacity, ellipse centered at 50% 30%
- **CTA border:** `#2e3039` default → `#3e4049` on hover
- **CTA icon:** `✦` character in `--primary` color
- **Section:** `min-h-screen`, centered flex column, `pt-16` to clear fixed navbar

---

## Step 6: Replace page.tsx

> **[FILE]** `src/app/page.tsx`
> **Action:** Replace entire contents

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}
```

### Notes
- Server component (no `"use client"` needed)
- Navbar is fixed, Hero is full viewport height
- Clean composition — each section is its own component

---

## Step 7: Verify Build

```bash
# [AGENT] Run build to catch any TypeScript or import errors
npm run build

# [VERIFY] Exit code must be 0
# [VERIFY] No TypeScript errors
# [VERIFY] No missing module errors
```

---

## Step 8: Visual Verification Checklist

Start the dev server and verify each item:

```bash
npm run dev
# Open http://localhost:3000
```

### Checklist

```
NAVBAR
  [ ] Fixed to top, transparent background
  [ ] Logo: purple square with video icon + "Visimate" text
  [ ] Nav links: muted gray, turn white on hover
  [ ] "Log in" text link on right
  [ ] "Sign up" purple pill button on far right
  [ ] Max-width 1200px, horizontally centered
  [ ] Height exactly 64px

ORB
  [ ] Centered horizontally
  [ ] ~280px diameter dark sphere
  [ ] Purple outer glow (blurred, ~40% opacity)
  [ ] Subtle rim light on bottom-right edge
  [ ] 3 diagonal stripe accents across sphere face
  [ ] Specular highlight on upper-left quadrant

HERO TEXT
  [ ] "Visimate 2025 Release" — 14px, gray, centered
  [ ] "Automate your video workflow" — 64px on desktop, 56px mobile
  [ ] Heading has tight letter-spacing (-0.03em), balanced text wrap
  [ ] Paragraph is 17px, gray, max-width 540px, centered
  [ ] 24px vertical gaps between text elements

CTA BUTTON
  [ ] Rounded pill shape
  [ ] Dark background (#1e2028) with subtle border (#2e3039)
  [ ] Purple sparkle icon (✦) on left
  [ ] Hover: slightly lighter bg, brighter border
  [ ] 200ms transition

OVERALL
  [ ] Background is near-black (#08090a)
  [ ] Subtle purple radial vignette behind orb area
  [ ] No horizontal scroll at any viewport width
  [ ] Content vertically centered in viewport
  [ ] Geist font rendering correctly (check letter shapes)
```

---

## Step 9: Commit

```bash
# [AGENT] Stage and commit
git add src/app/globals.css src/app/layout.tsx src/app/page.tsx src/components/navbar.tsx src/components/orb.tsx src/components/hero.tsx
git status
# [VERIFY] Only the 6 files above are staged

git commit -m "feat(landing): add Visimate hero landing page with Linear-style dark aesthetic"
# [VERIFY] Commit succeeds
```

---

## File Manifest

| File | Action | Lines | Purpose |
|:-----|:-------|:------|:--------|
| `src/app/globals.css` | Replace | ~45 | Design tokens, Tailwind v4 theme |
| `src/app/layout.tsx` | Replace | ~35 | Metadata, dark mode, font setup |
| `src/app/page.tsx` | Replace | ~12 | Page composition |
| `src/components/navbar.tsx` | Create | ~75 | Fixed transparent navbar |
| `src/components/orb.tsx` | Create | ~70 | CSS-only 3D sphere with glow |
| `src/components/hero.tsx` | Create | ~55 | Hero section with text + CTA |

**Total new/modified files:** 6
**External dependencies added:** 0
**npm install required:** No
