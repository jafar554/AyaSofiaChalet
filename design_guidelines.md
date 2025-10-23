# Aya Sofia Chalet - Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from **Airbnb** and luxury boutique hotel websites. This hospitality-focused design prioritizes visual storytelling, elegance, and immersive imagery to showcase the chalet's unique character and amenities.

## Core Design Principles
- **Visual-First**: Let stunning chalet photography drive the narrative
- **Elegant Simplicity**: Clean layouts that don't compete with imagery
- **Warm Hospitality**: Inviting, luxurious feel that reflects mountain retreat ambiance
- **Easy Navigation**: Intuitive flow from overview to details to contact

## Color Palette

**Light Mode** (Primary):
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 25 20% 15%
- Text Secondary: 25 10% 45%
- Accent: 25 60% 45% (warm terracotta/rust inspired by mountain sunsets)
- Borders: 25 15% 88%

**Dark Mode**:
- Background: 25 15% 8%
- Surface: 25 12% 12%
- Text Primary: 25 5% 95%
- Text Secondary: 25 5% 70%
- Accent: 25 55% 55%
- Borders: 25 10% 20%

## Typography
**Fonts**: Google Fonts
- **Headings**: 'Playfair Display' or 'Cormorant Garamond' (serif, elegant, luxury feel)
- **Body**: 'Inter' or 'DM Sans' (clean, readable sans-serif)

**Scale**:
- Hero Title: text-6xl md:text-7xl lg:text-8xl, font-serif
- Section Headings: text-4xl md:text-5xl, font-serif
- Subheadings: text-2xl md:text-3xl
- Body: text-base md:text-lg, leading-relaxed
- Captions: text-sm

## Layout System
**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-6 md:gap-8
- Content margins: mb-6 to mb-12

**Container Strategy**:
- Full-width for hero and gallery sections
- max-w-7xl for content sections
- max-w-prose for text-heavy content

## Component Library

### Hero Section
- **Full-viewport hero** (min-h-screen) with stunning chalet exterior/landscape image
- Overlaid title "Aya Sofia Chalet" with elegant serif typography
- Subtle dark gradient overlay (from transparent to black 30% opacity at bottom)
- Centered tagline/subtitle describing the chalet's essence
- Smooth scroll indicator at bottom

### Image Gallery
- **Masonry grid layout** (2 columns mobile, 3-4 columns desktop) showcasing:
  - Exterior views in different seasons/times of day
  - Interior shots of living spaces, bedrooms, kitchen
  - Amenities (fireplace, outdoor deck, views)
  - Detail shots (textures, furnishings)
- Lightbox functionality for full-screen viewing
- Elegant transitions and hover effects (subtle zoom)

### Details Sections (Multi-column where appropriate)
- **Amenities Grid**: 2-3 columns with icons, titles, descriptions
  - Icons from Heroicons (outline style)
  - Examples: WiFi, Fireplace, Kitchen, Hot Tub, Mountain Views, Parking
- **Room Details**: Cards or list format with:
  - Bedroom count, bathroom count, capacity
  - Bed configurations
  - Square footage
- **Features Highlight**: Standout amenities in visually distinct cards

### Location Section
- Embedded map (Google Maps iframe or similar)
- Address and proximity to key landmarks
- Nearby activities or attractions
- 2-column layout: map + location details

### Contact Information
- Clean display of phone, email
- Optional inquiry form placeholder
- Operating hours or check-in details if applicable
- Social media links if available

### Footer
- Simplified footer with copyright, chalet name
- Quick navigation links
- Contact recap
- Trust elements (if applicable)

## Visual Treatments
- **Photography style**: Professional, warm-toned images emphasizing natural light and cozy luxury
- **Borders**: Subtle, use sparingly (border-neutral-200 in light mode)
- **Shadows**: Soft, organic (shadow-lg, shadow-xl for cards)
- **Rounded corners**: Moderate (rounded-lg to rounded-xl) for warmth
- **Transitions**: Smooth, sophisticated (duration-300 to duration-500)

## Accessibility & Responsiveness
- Consistent dark mode throughout
- Mobile-first responsive design
- Touch-friendly tap targets (min 44x44px)
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all images

## Images Required
1. **Hero Image**: Stunning exterior shot of Aya Sofia Chalet (preferably during golden hour, showcasing mountain backdrop)
2. **Gallery Images** (8-12 photos): Mix of exterior, interior rooms, amenities, views, details
3. **Optional**: Location/map visual if not using embedded map

**Note**: Hero section features large, immersive imagery as primary visual anchor.