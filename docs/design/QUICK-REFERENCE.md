# Design System Quick Reference for ServiceGod

## Color Palette (Copy-Paste Ready)

### Primary Colors
```
Blue (Primary):     #3B82F6
Blue (Hover):       #2563EB
Blue (Dark):        #1D4ED8
Blue (Light):       #DBEAFE
```

### Semantic Colors
```
Success (Green):    #10B981
Warning (Amber):    #F59E0B
Error (Red):        #EF4444
Secondary (Purple): #8B5CF6
```

### Neutral Colors
```
White:              #FFFFFF
Light Gray:         #F9FAFB
Medium Gray:        #E5E7EB
Dark Gray:          #6B7280
Text Primary:       #1F2937
Text Secondary:     #6B7280
```

### Dark Mode
```
Background:         #0F172A
Surface:            #1E293B
Text Primary:       #F1F5F9
Text Secondary:     #CBD5E1
Border:             #334155
```

---

## Typography

### Font Stack
```
Body:    Inter, system-ui, sans-serif
Display: Bricolage Grotesque
Code:    Google Sans Code
```

### Sizes & Weights
```
H1: 48px, weight 700
H2: 36px, weight 700
H3: 28px, weight 600
H4: 24px, weight 600
Body: 16px, weight 400
Small: 14px, weight 400
Tiny: 12px, weight 500
```

---

## Spacing Scale (8px base)

```
xs:  4px
sm:  8px
md:  16px
lg:  24px
xl:  32px
2xl: 48px
3xl: 64px
```

---

## Border Radius

```
sm: 4px
md: 8px
lg: 12px
xl: 16px
```

---

## Shadows

```
sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

---

## Animation Timings

```
Fast:   150ms
Base:   200ms
Slow:   300ms
Slower: 500ms

Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

---

## Component Dimensions

### Buttons
```
Small:   36px height, 8px vertical padding
Medium:  44px height, 10px vertical padding
Large:   48px height, 12px vertical padding
```

### Input Fields
```
Height:  40-48px
Padding: 10px 16px
Border:  1px solid
Radius:  8px
```

### Cards
```
Padding:      24px
Border:       1px solid
Radius:       12px
Shadow:       md (default), lg (hover)
```

### Stepper
```
Circle:       40px diameter
Spacing:      24px between steps
Line Height:  2-4px
```

### Pricing Cards
```
Padding:      32px 24px
Border:       2px solid
Radius:       12px
Featured:     Scale 1.05 + primary border
```

---

## Responsive Breakpoints

```
Mobile:  320px - 640px
Tablet:  641px - 1024px
Desktop: 1025px+
```

---

## Common Patterns

### Button States
```
Default:  bg-primary text-white
Hover:    bg-primary-hover shadow-md
Active:   scale(0.98)
Disabled: opacity-50 cursor-not-allowed
Focus:    outline-2 outline-primary outline-offset-2
```

### Input States
```
Default:  border-gray-300
Focus:    border-primary ring-2 ring-primary/10
Error:    border-error ring-2 ring-error/10
Success:  border-success ring-2 ring-success/10
Disabled: bg-gray-100 opacity-60
```

### Card States
```
Default:  shadow-sm border-gray-200
Hover:    shadow-md border-primary
Active:   shadow-lg
```

---

## Accessibility Checklist

- [ ] Focus states visible (2px ring)
- [ ] Color contrast ≥ 4.5:1 for text
- [ ] Button height ≥ 44px
- [ ] Form labels associated with inputs
- [ ] Error messages descriptive
- [ ] Loading states visible
- [ ] Keyboard navigation works
- [ ] ARIA labels where needed

---

## Dark Mode Implementation

### CSS Custom Properties
```css
:root {
  --color-bg-primary: #FFFFFF;
  --color-text-primary: #1F2937;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: #0F172A;
    --color-text-primary: #F1F5F9;
  }
}
```

### Tailwind Classes
```
Light: bg-white text-gray-900
Dark:  dark:bg-slate-900 dark:text-slate-100
```

---

## Wizard/Stepper Pattern

### Step States
```
Inactive:  Gray circle, gray text
Active:    Blue circle, blue text, bold
Completed: Green circle with checkmark
```

### Layout
```
Horizontal: Flex with connecting lines
Mobile:     Vertical or collapsed
Progress:   Optional progress bar below
```

### Navigation
```
Back:    Secondary button (left)
Next:    Primary button (right)
Submit:  Primary button (last step)
```

---

## Form Layout

### Spacing
```
Between fields:  24px
Label to input:  8px
Input height:    40-48px
Button width:    Full width or auto
```

### Validation
```
Error text:   12px, color-error
Success text: 12px, color-success
Hint text:    12px, color-text-secondary
```

---

## Hero Section

### Layout
```
Min height:  100vh
Padding:     20px vertical, 16px horizontal
Max width:   1280px
Alignment:   Center
```

### Typography
```
Headline:    48-72px, weight 700
Subheading:  18-24px, weight 400
CTA text:    16px, weight 500
```

---

## Dashboard Grid

### Responsive
```
Mobile:  1 column
Tablet:  2 columns
Desktop: 3-4 columns
Gap:     24px
```

### Card Types
```
Stat:    Number + label + trend
Chart:   Embedded chart
Action:  Buttons + content
Profile: Avatar + info
```

---

## Pricing Cards

### Structure
```
Badge:       Optional "Popular" badge
Name:        20px, weight 600
Price:       48px, weight 700
Period:      14px, secondary text
Features:    List with checkmarks
CTA:         Full-width button
```

### Styling
```
Border:      2px solid
Padding:     32px 24px
Radius:      12px
Featured:    Primary border + shadow + scale
Hover:       Lift effect (translateY -4px)
```

---

## Navigation Patterns

### Header
```
Logo:        Left side
Nav:         Center (desktop) / Hamburger (mobile)
Actions:     Right side (cart, user menu)
Height:      64px
```

### Breadcrumb
```
Separator:   /
Font size:   14px
Current:     Gray text (not clickable)
```

### Stepper
```
Indicator:   Horizontal line with circles
Active:      Filled circle + bold text
Completed:   Checkmark icon
Spacing:     24px between steps
```

---

## Animation Examples

### Fade In
```css
animation: fadeIn 300ms ease-out;
```

### Slide Up
```css
animation: slideUp 300ms ease-out;
/* from: opacity 0, translateY 20px */
/* to: opacity 1, translateY 0 */
```

### Hover Scale
```css
transition: transform 200ms ease-out;
&:hover { transform: scale(1.05); }
```

### Gradient Animation
```css
background: linear-gradient(90deg, #3B82F6, #8B5CF6, #3B82F6);
background-size: 200% 200%;
animation: gradient 3s ease infinite;
```

---

## File Structure

```
docs/design/
├── design-tokens-and-patterns.md    (Comprehensive guide)
├── css-implementation-guide.md      (CSS classes & Tailwind config)
└── QUICK-REFERENCE.md              (This file)
```

---

## Next Steps

1. **Copy Tailwind config** from `css-implementation-guide.md`
2. **Import theme CSS** in your main layout
3. **Use design tokens** in components
4. **Test dark mode** with `prefers-color-scheme`
5. **Validate accessibility** with WCAG checker

---

## Resources

- Tailwind CSS: https://tailwindcss.com
- Color Contrast: https://webaim.org/resources/contrastchecker/
- Accessibility: https://www.w3.org/WAI/WCAG21/quickref/
- Animations: https://developer.mozilla.org/en-US/docs/Web/CSS/animation

