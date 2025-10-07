# LUXE SCENTS BY MERCY

A premium luxury fragrance e-commerce website showcasing exclusive artisanal perfumes by Mercy. Built with modern web technologies and integrated with Strapi CMS for content management.

## 🌟 Features

### **E-commerce Functionality**
- **Product Catalog**: Browse luxury fragrances with detailed product pages
- **Shopping Cart**: Full cart functionality with persistent storage
- **Checkout Process**: Multi-step checkout with order management
- **Product Filtering**: Advanced filtering by category, brand, price, and notes
- **Search Functionality**: Real-time product search
- **Responsive Design**: Mobile-first design for all devices

### **Content Management**
- **Strapi CMS Integration**: Headless CMS for managing all content
- **Dynamic Product Data**: Products, categories, and brands managed via CMS
- **Hero Carousel**: Dynamic hero section with slides and stats
- **Order Management**: Orders posted directly to Strapi
- **Media Management**: Image galleries and product photos

### **SEO & Performance**
- **Advanced SEO**: Meta tags, structured data, and social media optimization
- **Dynamic Meta Tags**: Page-specific SEO for all routes
- **Sitemap Generation**: XML sitemap for search engines
- **Performance Optimized**: Fast loading with modern build tools

### **User Experience**
- **Luxury Design**: Premium aesthetic with glass morphism effects
- **Smooth Animations**: Elegant transitions and micro-interactions
- **Accessibility**: WCAG compliant design patterns
- **Toast Notifications**: User feedback for actions
- **Loading States**: Skeleton loaders and progress indicators

## 🚀 Tech Stack

### **Frontend**
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Modern component library
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **React Helmet Async** - SEO management

### **Backend & CMS**
- **Strapi** - Headless CMS for content management
- **REST API** - Custom API endpoints
- **Media Management** - Image upload and optimization
- **User Management** - Authentication and permissions

### **Development Tools**
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking
- **Vite** - Development and build tooling

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Strapi CMS instance

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/lux-scents-by-mercy.git
   cd lux-scents-by-mercy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your Strapi configuration:
   ```env
   VITE_STRAPI_URL=https://your-strapi-instance.com
   VITE_STRAPI_TOKEN=your-api-token
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Site footer
│   ├── Hero.tsx        # Hero carousel
│   └── SEO.tsx         # SEO component
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   ├── ProductDetail.tsx # Product detail page
│   ├── ForHer.tsx      # Women's fragrances
│   ├── ForHim.tsx      # Men's fragrances
│   ├── Collections.tsx # Collections page
│   ├── About.tsx       # About page
│   ├── Contact.tsx     # Contact page
│   └── Checkout.tsx    # Checkout process
├── hooks/              # Custom React hooks
│   ├── useStrapi.ts    # Strapi API hooks
│   ├── useHero.ts      # Hero data hooks
│   └── use-toast.ts    # Toast notifications
├── contexts/           # React contexts
│   └── CartContext.tsx # Shopping cart state
├── lib/                # Utility libraries
│   ├── api.ts          # Strapi API client
│   └── richText.ts     # Rich text rendering
└── data/               # Static data
    └── products.ts     # Fallback product data
```

## 🎨 Design System

### **Color Palette**
- **Primary**: Luxury Rose Gold (`#B8860B`)
- **Secondary**: Luxury Gold (`#FFD700`)
- **Accent**: Deep Charcoal (`#2C2C2C`)
- **Background**: Cream (`#FDFDFD`)

### **Typography**
- **Headings**: Cormorant Garamond (luxury serif)
- **Body**: Inter (modern sans-serif)

### **Components**
- **Glass Cards**: Frosted glass effect with backdrop blur
- **Gradient Buttons**: Gold gradient with shimmer effects
- **Floating Elements**: Subtle animations and hover effects

## 📱 Pages & Routes

- **Home** (`/`) - Hero carousel, featured products, collections
- **For Her** (`/for-her`) - Women's fragrance collection
- **For Him** (`/for-him`) - Men's fragrance collection
- **Collections** (`/collections`) - Fragrance collections overview
- **Product Detail** (`/product/:id`) - Individual product pages
- **About** (`/about`) - Brand story and values
- **Contact** (`/contact`) - Contact form and information
- **Checkout** (`/checkout`) - Multi-step checkout process

## 🔧 Configuration

### **Strapi Setup**
1. Create content types for Products, Categories, Brands, Orders
2. Configure API permissions for Public and Authenticated roles
3. Set up media upload for product images and galleries
4. Configure webhooks for real-time updates

### **SEO Configuration**
- Meta tags are managed through the SEO component
- Structured data for products and organization
- Sitemap generation for search engines
- Robots.txt configuration

## 🚀 Deployment

### **Vercel (Recommended)**
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

### **Netlify**
1. Connect repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### **Manual Deployment**
1. Build the project: `npm run build`
2. Upload `dist` folder to your web server
3. Configure server for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 About

**LUXE SCENTS BY MERCY** is a premium luxury fragrance brand founded by Mercy in 2020. We specialize in creating exclusive, artisanal perfumes that tell unique stories and evoke powerful emotions.

### **Contact**
- **Email**: hello@luxescentsbymercy.com
- **Phone**: +1 (555) 123-4567
- **Studio**: 123 Luxury Lane, Fragrance District, New York, NY 10001

---

Built with ❤️ by the LUXE SCENTS BY MERCY team
