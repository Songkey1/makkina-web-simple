# Design Pattern Research: ReactBits.dev & ThemeForest SaaS Templates

## 1. REACTBITS.DEV - Dark Theme Component Library

### Color Scheme (Dark Theme)
- **Background**: `#060010` (Deep purple-black)
- **Text Primary**: `#FFFFFF` (White)
- **Accent Colors**: Vibrant purples, blues, and neon gradients
- **Theme Color Meta**: `#060010`

### Typography Stack
- **Primary Font**: Bricolage Grotesque (12-96px, weights 200-800)
- **Secondary Font**: Figtree (300-900 weights, italic support)
- **Code Font**: Google Sans Code (300-800 weights)
- **Display Font**: Press Start 2P (retro/playful elements)
- **Handwriting**: Gochi Hand (accent text)

### Design Characteristics
- **Aesthetic**: Modern, animated, interactive component showcase
- **Animation Focus**: Smooth transitions, interactive demos
- **Component Library**: Open-source React components
- **Target**: Developers building stunning UIs

### Key Design Patterns Observed
1. **Dark Mode First**: Deep background with high contrast text
2. **Gradient Overlays**: Neon/vibrant color gradients
3. **Interactive Components**: Hover states, animations
4. **Minimal Navigation**: Clean, uncluttered header
5. **Component Showcase**: Grid-based component display

---

## 2. THEMEFOREST.NET - Premium SaaS/Dashboard Templates

### Color Scheme (Light Theme)
- **Background**: `#FFFFFF` (White)
- **Text Primary**: `#333333` (Dark gray)
- **Theme Color**: `#333333`
- **Accent**: Blues, greens for CTAs
- **Secondary**: Light grays for borders/dividers

### Typography Stack
- **System Fonts**: Modern sans-serif stack
- **Hierarchy**: Clear weight differentiation
- **Responsive**: Scales across breakpoints

### Premium SaaS Template Patterns

#### Hero Section Design
- **Layout**: Full-width hero with background image/gradient
- **CTA Placement**: Center-aligned, prominent buttons
- **Typography**: Large headlines (48-72px), supporting copy
- **Visual Elements**: 
  - Dashboard mockups/screenshots
  - Gradient overlays
  - Animated elements
  - Trust badges/social proof

#### Dashboard Card Layouts
- **Card Structure**:
  - Rounded corners (8-12px border-radius)
  - Subtle shadows: `0 2px 8px rgba(0,0,0,0.1)`
  - Padding: 16-24px
  - Border: 1px solid `#E5E7EB` (light gray)

- **Card Variants**:
  - Stat cards (number + label + trend)
  - Chart cards (with embedded charts)
  - Action cards (with buttons)
  - Profile cards (avatar + info)

#### Pricing Card Design
- **Structure**:
  - Header: Plan name + price
  - Features list: Checkmarks + feature text
  - CTA button: Full-width or centered
  - Highlight: "Popular" badge on recommended tier

- **Styling**:
  - Border: 2px solid for highlighted tier
  - Background: Subtle gradient or solid
  - Spacing: 24px padding, 16px between items
  - Typography: Bold plan names, regular features

#### Authentication Page Layouts
- **Form Structure**:
  - Centered layout (max-width: 400-500px)
  - Input fields: Full-width, 40-48px height
  - Labels: Above inputs, 12-14px
  - Spacing: 16px between fields
  - Button: Full-width, 48px height

- **Visual Elements**:
  - Logo at top
  - Illustration/graphic on side (desktop)
  - Social login buttons
  - "Forgot password" / "Sign up" links
  - Error states with red text

#### Wizard/Stepper UI Patterns
- **Step Indicator**:
  - Horizontal line with numbered circles
  - Active step: Filled circle + bold text
  - Completed step: Checkmark icon
  - Inactive step: Light gray

- **Step Content**:
  - Form fields or content area
  - Progress bar (optional)
  - Navigation buttons: "Back" + "Next"
  - Step counter: "Step 2 of 5"

- **Styling**:
  - Step circle: 40px diameter
  - Active color: Brand color (blue/green)
  - Spacing: 24px between steps
  - Line height: 2-4px

---

## 3. DESIGN TOKENS FOR SERVICEGOD MVP

### Color Palette
```
Primary: #3B82F6 (Blue)
Secondary: #8B5CF6 (Purple)
Success: #10B981 (Green)
Warning: #F59E0B (Amber)
Error: #EF4444 (Red)
Background: #FFFFFF (Light) / #0F172A (Dark)
Surface: #F9FAFB (Light) / #1E293B (Dark)
Text Primary: #1F2937 (Light) / #F1F5F9 (Dark)
Text Secondary: #6B7280 (Light) / #CBD5E1 (Dark)
Border: #E5E7EB (Light) / #334155 (Dark)
```

### Typography Scale
```
H1: 48px, weight 700, line-height 1.2
H2: 36px, weight 700, line-height 1.3
H3: 28px, weight 600, line-height 1.4
H4: 24px, weight 600, line-height 1.4
Body: 16px, weight 400, line-height 1.5
Small: 14px, weight 400, line-height 1.5
Tiny: 12px, weight 500, line-height 1.4
```

### Spacing Scale (8px base)
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
```

### Border Radius
```
sm: 4px
md: 8px
lg: 12px
xl: 16px
full: 9999px
```

### Shadows
```
sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

### Animation Tokens
```
Duration:
  fast: 150ms
  base: 200ms
  slow: 300ms
  slower: 500ms

Easing:
  ease-in: cubic-bezier(0.4, 0, 1, 1)
  ease-out: cubic-bezier(0, 0, 0.2, 1)
  ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
```

---

## 4. COMPONENT PATTERNS FOR SERVICEGOD

### Wizard/Stepper Component
```tsx
// Step indicator with progress
<div className="flex items-center justify-between">
  {steps.map((step, idx) => (
    <div key={idx} className="flex flex-col items-center">
      <div className={`
        w-10 h-10 rounded-full flex items-center justify-center
        ${idx < currentStep ? 'bg-green-500' : 
          idx === currentStep ? 'bg-blue-500' : 'bg-gray-200'}
      `}>
        {idx < currentStep ? '✓' : idx + 1}
      </div>
      <span className="text-sm mt-2">{step.label}</span>
    </div>
  ))}
</div>
```

### Card Component
```tsx
<div className="
  bg-white dark:bg-slate-900
  rounded-lg border border-gray-200 dark:border-slate-700
  shadow-md hover:shadow-lg
  p-6 transition-shadow duration-200
">
  {/* Content */}
</div>
```

### Button Variants
```tsx
// Primary
<button className="
  bg-blue-500 hover:bg-blue-600
  text-white font-medium
  px-6 py-2.5 rounded-lg
  transition-colors duration-200
">

// Secondary
<button className="
  bg-gray-100 hover:bg-gray-200
  text-gray-900 font-medium
  px-6 py-2.5 rounded-lg
  transition-colors duration-200
">

// Ghost
<button className="
  text-blue-500 hover:bg-blue-50
  font-medium px-6 py-2.5 rounded-lg
  transition-colors duration-200
">
```

### Input Field
```tsx
<input className="
  w-full px-4 py-2.5
  border border-gray-300 dark:border-slate-600
  rounded-lg
  focus:outline-none focus:ring-2 focus:ring-blue-500
  dark:bg-slate-800 dark:text-white
  transition-all duration-200
" />
```

### Pricing Card
```tsx
<div className="
  border-2 border-gray-200
  rounded-lg p-8
  hover:border-blue-500 hover:shadow-lg
  transition-all duration-300
">
  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
  <div className="text-3xl font-bold mb-6">
    ${plan.price}<span className="text-sm">/mo</span>
  </div>
  <ul className="space-y-3 mb-8">
    {plan.features.map(f => (
      <li key={f} className="flex items-center">
        <span className="text-green-500 mr-3">✓</span>
        {f}
      </li>
    ))}
  </ul>
  <button className="w-full py-2.5 rounded-lg font-medium">
    Get Started
  </button>
</div>
```

---

## 5. ANIMATION PATTERNS

### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
animation: fadeIn 300ms ease-out;
```

### Slide Up
```css
@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}
animation: slideUp 300ms ease-out;
```

### Hover Scale
```css
transition: transform 200ms ease-out;
&:hover {
  transform: scale(1.05);
}
```

### Gradient Animation
```css
background: linear-gradient(
  90deg,
  #3B82F6 0%,
  #8B5CF6 50%,
  #3B82F6 100%
);
background-size: 200% 200%;
animation: gradient 3s ease infinite;

@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

---

## 6. LAYOUT PATTERNS

### Hero Section
```tsx
<section className="
  min-h-screen flex items-center justify-center
  bg-gradient-to-br from-blue-50 to-indigo-100
  px-4 py-20
">
  <div className="max-w-4xl text-center">
    <h1 className="text-5xl md:text-6xl font-bold mb-6">
      Headline
    </h1>
    <p className="text-xl text-gray-600 mb-8">
      Subheading
    </p>
    <div className="flex gap-4 justify-center">
      <button>Primary CTA</button>
      <button>Secondary CTA</button>
    </div>
  </div>
</section>
```

### Dashboard Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Cards */}
</div>
```

### Form Layout
```tsx
<form className="max-w-md mx-auto space-y-6">
  <div>
    <label className="block text-sm font-medium mb-2">
      Field Label
    </label>
    <input className="w-full" />
  </div>
  <button className="w-full">Submit</button>
</form>
```

---

## 7. NAVIGATION PATTERNS

### Horizontal Stepper (for Wizard)
- Active step: Bold, colored circle
- Completed: Checkmark icon
- Inactive: Light gray
- Connector line between steps
- Mobile: Vertical or collapsed view

### Breadcrumb
```tsx
<nav className="flex items-center space-x-2 text-sm">
  <a href="/">Home</a>
  <span>/</span>
  <a href="/products">Products</a>
  <span>/</span>
  <span className="text-gray-500">Current Page</span>
</nav>
```

---

## 8. RESPONSIVE BREAKPOINTS
```
Mobile: 320px - 640px
Tablet: 641px - 1024px
Desktop: 1025px+
```

---

## 9. ACCESSIBILITY CONSIDERATIONS
- Focus states: 2px ring with 2px offset
- Color contrast: WCAG AA minimum (4.5:1 for text)
- Button height: Minimum 44px for touch targets
- Form labels: Always associated with inputs
- Error messages: Clear, descriptive text
- Loading states: Spinners or skeleton screens

---

## 10. DARK MODE IMPLEMENTATION
- Use CSS custom properties for theme switching
- Maintain contrast ratios in both modes
- Smooth transitions between themes (200-300ms)
- Respect `prefers-color-scheme` media query
- Store preference in localStorage

