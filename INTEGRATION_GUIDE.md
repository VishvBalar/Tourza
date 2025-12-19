# Premium UI Integration Guide

This guide explains how to integrate the new premium UI components into your Tourza Travel website.

## New Components Created

1. **Hero.jsx** - Premium hero section with beach background
2. **DestinationCard.jsx** - Card component for destination listings
3. **SearchBar.jsx** - Search form with destination/date/guests inputs
4. **Testimonials.jsx** - Testimonial component with avatar and ratings
5. **BlogCard.jsx** - Blog post card component
6. **FooterNew.jsx** - Footer with wave decoration and palm tree
7. **HomeNew.jsx** - Complete home page integrating all components

## Integration Steps

### Step 1: Update App.jsx

Replace the Footer import:
```jsx
// OLD
import Footer from './components/Footer.jsx'

// NEW
import FooterNew from './components/FooterNew.jsx'
```

Update the component usage:
```jsx
// OLD
<Footer />

// NEW
<FooterNew />
```

### Step 2: Update AppRouter.jsx

Replace the Home import:
```jsx
// OLD
import Home from "../pages/Home";

// NEW
import HomeNew from "../pages/HomeNew";
```

Update the route:
```jsx
// OLD
<Route path="/" element={<Home />} />

// NEW
<Route path="/" element={<HomeNew />} />
```

### Step 3: Update Navbar.jsx (Optional Enhanced Version)

The Navbar already has a curved logo transition. For the reference design's top utility bar, add this before the main navbar div:

```jsx
{/* Top utility bar */}
<div className="bg-dark text-light/80 text-xs border-b border-primary/20">
  <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
    <span>Console address</span>
    <div className="flex gap-4">
      <span className="cursor-pointer hover:text-light">Tourr Hair</span>
      <span className="cursor-pointer hover:text-light">Sign in</span>
    </div>
  </div>
</div>
```

### Step 4: Update index.css

Add these global utilities for better styling:

```css
/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

## Component Features

### Hero Component
- Full-width beach background image
- Gradient overlay for text readability
- CTA button with hover effects
- Responsive design
- Optional airplane decoration

### DestinationCard Component
- Interactive wishlist heart icon
- Hover scale animation on images
- Price and duration display
- Link to destination detail page
- Shadow elevations

### SearchBar Component
- Icon-enhanced input fields
- Destination search
- Date picker
- Guest selector dropdown
- Gradient background container
- Responsive grid layout

### FooterNew Component
- SVG wave decoration at top
- Palm tree decoration (hidden on mobile)
- 4-column layout (responsive)
- Social media icons (Facebook, Twitter, Instagram, YouTube)
- Newsletter signup form
- Link sections for navigation

### HomeNew Page
- Complete integration of all components
- Proper section spacing and backgrounds
- Testimonials and Blog in 2-column layout
- Sample data for destinations and blog posts

## Design Features

- **Color Scheme**: Deep teal primary, warm orange accent, clean whites
- **Typography**: Bold headings, readable body text
- **Animations**: Smooth hover effects, scale transforms
- **Responsive**: Mobile-first design, breakpoints at sm/md/lg/xl
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

## Next Steps

1. Replace placeholder images with real destination photos
2. Connect to backend API for dynamic data
3. Add actual blog content
4. Implement search functionality
5. Set up routing for all navigation links

## File Locations

```
src/
├── components/
│   ├── Hero.jsx (NEW)
│   ├── DestinationCard.jsx (NEW)
│   ├── SearchBar.jsx (NEW)
│   ├── Testimonials.jsx (NEW)
│   ├── BlogCard.jsx (NEW)
│   ├── FooterNew.jsx (NEW)
│   └── Navbar.jsx (EXISTING - optionally enhance)
├── pages/
│   └── HomeNew.jsx (NEW)
└── App.jsx (UPDATE)
```

## Preview

Run the development server to see the changes:
```bash
npm run dev
```

Visit http://localhost:5173 to view the premium UI.
