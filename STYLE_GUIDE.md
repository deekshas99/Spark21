# Lightning AI - Style Guide

## Color Palette

### Primary Colors
- **Deep Navy**: `hsl(220 25% 6%)` — primary background base
- **Slate Blue**: `hsl(215 30% 12%)` — card backgrounds, surfaces
- **Steel Grey**: `hsl(215 20% 18%)` — borders, dividers

### Accent Colors
- **Blue**: `hsl(215 60% 50%)` — primary accent, interactive elements
- **Blue Bright**: `hsl(215 70% 60%)` — hover states, highlights
- **Orange**: `hsl(25 90% 55%)` — secondary accent, warm highlights, CTAs
- **Orange Muted**: `hsl(25 70% 45%)` — subtle warm elements

### Neutrals
- **White**: `hsl(0 0% 100%)` — primary text
- **White/70**: — body text
- **White/40**: — secondary text, labels
- **White/20**: — tertiary text, placeholders
- **White/10**: — subtle borders
- **White/5**: — faint surfaces

### Forbidden Colors
- NO green (no hsl(120...), no hsl(140...), no green-400, etc.)
- NO yellow (no hsl(40...) for yellow tones, no yellow-400, etc.)

## Backgrounds

### Radial Gradient Backgrounds
All page and section backgrounds use soft radial gradients — atmospheric color bleeds similar to the Renove Studio reference.

```css
/* Hero/Main */
radial-gradient(ellipse 80% 60% at 70% 30%, hsla(215 40% 18% / 0.8), transparent 60%),
radial-gradient(ellipse 60% 50% at 20% 70%, hsla(25 50% 15% / 0.4), transparent 50%),
radial-gradient(ellipse 90% 80% at 50% 50%, hsla(220 25% 8% / 1), hsla(220 20% 4% / 1))

/* Section alternate */
radial-gradient(ellipse 70% 50% at 80% 40%, hsla(215 35% 15% / 0.6), transparent),
radial-gradient(ellipse 50% 40% at 10% 60%, hsla(25 40% 12% / 0.3), transparent),
hsl(220 25% 6%)
```

### Ambient Gradient Orbs (Decorative Elements)
- Large, soft, blurred circles placed behind content
- Blue orb: `radial-gradient(circle, hsla(215 60% 40% / 0.15), transparent 70%)`
- Orange orb: `radial-gradient(circle, hsla(25 80% 40% / 0.1), transparent 70%)`
- Use blur-3xl, w-[400px] h-[400px] or larger
- Positioned with absolute, pointer-events-none

## Typography

### Font Stack
- **Headings**: Space Grotesk (font-grotesk), tight tracking
- **Body**: Inter (font-sans), -0.02em letter-spacing
- **Mono/Labels**: System monospace for tiny labels

### Scale
- Hero: text-7xl to text-9xl, font-grotesk, tracking-tighter
- Section heading: text-5xl to text-7xl, font-grotesk, tracking-tighter
- Card heading: text-xl to text-2xl, font-bold, tracking-tight
- Body: text-base to text-lg, font-light, text-white/60
- Labels: text-[10px] to text-[11px], tracking-widest, uppercase, font-bold

## Buttons

### Primary Button
- Solid white background, black text
- Rounded-full or rounded-xl
- No gradient fills on buttons
- `bg-white text-black hover:bg-white/90`

### Secondary Button
- Outlined, thin border
- `bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/30`

### Accent Button (CTA)
- Solid blue background
- `bg-[hsl(215_60%_50%)] text-white hover:bg-[hsl(215_60%_45%)]`

### NO gradient buttons
- Remove all `btn-gradient` class usage from buttons
- Buttons should be flat, solid, or outlined

## Cards

### Card Style
- Thin border: `border border-white/[0.08]`
- Background: `bg-white/[0.03]` or `bg-[hsl(215_20%_8%/0.4)]`
- Border radius: `rounded-2xl`
- Padding: `p-6`
- Hover: `hover:bg-white/[0.06] hover:border-white/[0.12]`
- NO heavy shadows, NO gradient borders

## Icons

### Pixelated Icons
- Custom pixel-art style SVG icons for key UI elements
- Rendered at fixed sizes (16x16, 24x24 grid)
- `image-rendering: pixelated` for crisp pixel look
- Used in sidebar, section headers, stat cards

## Spacing

### Generous / Editorial
- Section padding: py-24 to py-32
- Between sections: gap-20 to gap-24
- Card internal: p-6 to p-8
- Heading to content: mb-6 to mb-8

## Design Elements

### Decorative
- Ambient radial gradient orbs behind sections
- Thin horizontal rules as dividers (`w-12 h-px bg-white/10`)
- Subtle dot grid pattern (`grid-bg`) at very low opacity
- NO heavy glow effects, NO neon colors
