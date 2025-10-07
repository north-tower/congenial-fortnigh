# Hero Carousel CMS Setup Guide

## 1. Create Hero Slide Content Type in Strapi

### Content Type: `hero-slide`

**Fields:**
- `title` (Text) - Main heading
- `subtitle` (Text) - Subheading or tagline
- `description` (Text, Long text) - Description text (use simple text, not rich text)
- `primaryButtonText` (Text) - Primary CTA button text
- `primaryButtonLink` (Text) - Primary CTA button link
- `secondaryButtonText` (Text) - Secondary CTA button text
- `secondaryButtonLink` (Text) - Secondary CTA button link
- `isActive` (Boolean) - Whether this slide is active
- `order` (Number) - Display order
- `textColor` (Text) - Text color theme (light/dark)
- `overlayOpacity` (Number) - Background overlay opacity (0-100)

**Note:** Background image is now static and managed in the frontend code (`/src/assets/hero-perfume.jpg`).

### Content Type: `hero-stat`

**Fields:**
- `number` (Text) - Statistic number (e.g., "500+")
- `label` (Text) - Statistic label (e.g., "Premium Fragrances")
- `order` (Number) - Display order
- `isActive` (Boolean) - Whether this stat is active

## 2. Sample Data

### Hero Slides:
1. **Slide 1:**
   - title: "Discover Your"
   - subtitle: "Signature Scent"
   - description: "Immerse yourself in our curated collection of premium fragrances. From timeless classics to contemporary masterpieces, find the perfect perfume that captures your essence."
   - primaryButtonText: "Explore Collection"
   - primaryButtonLink: "/collections"
   - secondaryButtonText: "Find Your Fragrance"
   - secondaryButtonLink: "/for-her"
   - isActive: true
   - order: 1
   - textColor: "light"
   - overlayOpacity: 40

2. **Slide 2:**
   - title: "Luxury Redefined"
   - subtitle: "Essence Royale"
   - description: "Experience the pinnacle of luxury with our exclusive collection of rare and exquisite fragrances, crafted by master perfumers."
   - primaryButtonText: "Shop Now"
   - primaryButtonLink: "/shop"
   - secondaryButtonText: "Learn More"
   - secondaryButtonLink: "/about"
   - isActive: true
   - order: 2
   - textColor: "light"
   - overlayOpacity: 50

3. **Slide 3:**
   - title: "New Arrivals"
   - subtitle: "Limited Edition"
   - description: "Be the first to experience our latest collection of limited edition fragrances, available for a limited time only."
   - primaryButtonText: "Shop New"
   - primaryButtonLink: "/new-arrivals"
   - secondaryButtonText: "View All"
   - secondaryButtonLink: "/collections"
   - isActive: true
   - order: 3
   - textColor: "dark"
   - overlayOpacity: 30

### Hero Stats:
1. **Stat 1:**
   - number: "500+"
   - label: "Premium Fragrances"
   - order: 1
   - isActive: true

2. **Stat 2:**
   - number: "50+"
   - label: "Luxury Brands"
   - order: 2
   - isActive: true

3. **Stat 3:**
   - number: "98%"
   - label: "Customer Satisfaction"
   - order: 3
   - isActive: true

## 3. API Endpoints

- `GET /api/hero-slides?filters[isActive][$eq]=true&sort=order:asc`
- `GET /api/hero-stats?filters[isActive][$eq]=true&sort=order:asc`

## 4. Permissions

Make sure to set public read permissions for both content types in Strapi admin panel.
