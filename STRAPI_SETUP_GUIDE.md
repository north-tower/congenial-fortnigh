# 🚀 Strapi CMS Setup Guide for Essence Royale

## 📋 Complete Step-by-Step Procedure

### ✅ **Step 1: Strapi Installation (COMPLETED)**
- Strapi is installed and running at `http://localhost:1337`
- Admin panel accessible at `http://localhost:1337/admin`
- Admin account created successfully

### 🔧 **Step 2: Configure Content Types in Strapi Admin**

#### **A. Create Product Content Type**
1. **Go to Content-Type Builder** (left sidebar in Strapi admin)
2. **Click "Create new collection type"**
3. **Name it "Product"**
4. **Add these fields:**

```
Fields for Product:
├── name (Text - Short text) - Required
├── slug (UID - Attached to name) - Required
├── brand (Text - Short text) - Required
├── price (Number - Decimal) - Required
├── originalPrice (Number - Decimal) - Optional
├── description (Rich text) - Required
├── shortDescription (Text - Long text) - Required
├── image (Media - Single media) - Required
├── gallery (Media - Multiple media) - Optional
├── rating (Number - Decimal) - Default: 0
├── reviewCount (Number - Integer) - Default: 0
├── notes (JSON - JSON) - Required
├── sizes (JSON - JSON) - Optional
├── isNew (Boolean) - Default: false
├── isBestseller (Boolean) - Default: false
├── isFeatured (Boolean) - Default: false
├── category (Enumeration) - Options: "for-her", "for-him", "unisex"
├── fragranceFamily (Enumeration) - Options: "floral", "oriental", "woody", "fresh", "gourmand", "spicy"
├── stock (Number - Integer) - Default: 0
├── sku (Text - Short text) - Required
├── seoTitle (Text - Short text) - Optional
├── seoDescription (Text - Long text) - Optional
└── publishedAt (DateTime) - Auto-generated
```

#### **B. Create Category Content Type**
1. **Create new collection type "Category"**
2. **Add these fields:**

```
Fields for Category:
├── name (Text - Short text) - Required
├── slug (UID - Attached to name) - Required
├── description (Rich text) - Required
├── image (Media - Single media) - Optional
├── icon (Text - Short text) - Optional
├── parentCategory (Relation - Many to one - Category) - Optional
├── products (Relation - One to many - Product) - Optional
├── isActive (Boolean) - Default: true
├── sortOrder (Number - Integer) - Default: 0
├── seoTitle (Text - Short text) - Optional
└── seoDescription (Text - Long text) - Optional
```

#### **C. Create Brand Content Type**
1. **Create new collection type "Brand"**
2. **Add these fields:**

```
Fields for Brand:
├── name (Text - Short text) - Required
├── slug (UID - Attached to name) - Required
├── description (Rich text) - Required
├── logo (Media - Single media) - Optional
├── website (Text - Short text) - Optional
├── country (Text - Short text) - Optional
├── founded (Number - Integer) - Optional
├── products (Relation - One to many - Product) - Optional
├── isActive (Boolean) - Default: true
├── seoTitle (Text - Short text) - Optional
└── seoDescription (Text - Long text) - Optional
```

#### **D. Create Order Content Type**
1. **Create new collection type "Order"**
2. **Add these fields:**

```
Fields for Order:
├── orderNumber (Text - Short text) - Required
├── customerEmail (Email) - Required
├── customerName (Text - Short text) - Required
├── shippingAddress (JSON - JSON) - Required
├── billingAddress (JSON - JSON) - Required
├── items (JSON - JSON) - Required
├── subtotal (Number - Decimal) - Required
├── shipping (Number - Decimal) - Required
├── tax (Number - Decimal) - Required
├── total (Number - Decimal) - Required
├── status (Enumeration) - Options: "pending", "processing", "shipped", "delivered", "cancelled"
├── paymentStatus (Enumeration) - Options: "pending", "paid", "failed", "refunded"
├── paymentMethod (Text - Short text) - Required
├── trackingNumber (Text - Short text) - Optional
├── notes (Text - Long text) - Optional
└── orderDate (DateTime) - Auto-generated
```

### 🔐 **Step 3: Configure API Permissions**

1. **Go to Settings → Users & Permissions Plugin → Roles**
2. **Click on "Public" role**
3. **Enable these permissions:**

```
Public Role Permissions:
├── Product: find, findOne
├── Category: find, findOne
├── Brand: find, findOne
└── Order: create (for order submission)
```

4. **Click on "Authenticated" role**
5. **Enable all permissions for authenticated users**

### 📝 **Step 4: Add Sample Data**

#### **A. Create Brands**
1. **Go to Content Manager → Brand**
2. **Create these brands:**

```json
Brand 1:
- name: "Essence Royale"
- slug: "essence-royale"
- description: "Premium luxury fragrances crafted with the finest ingredients"
- country: "France"
- founded: 2020

Brand 2:
- name: "Luxury Scents"
- slug: "luxury-scents"
- description: "Exclusive collection of sophisticated fragrances"
- country: "Italy"
- founded: 2018

Brand 3:
- name: "Oriental Scents"
- slug: "oriental-scents"
- description: "Exotic fragrances inspired by ancient traditions"
- country: "UAE"
- founded: 2019
```

#### **B. Create Categories**
1. **Go to Content Manager → Category**
2. **Create these categories:**

```json
Category 1:
- name: "For Her"
- slug: "for-her"
- description: "Elegant and feminine fragrances"
- icon: "🌸"
- sortOrder: 1

Category 2:
- name: "For Him"
- slug: "for-him"
- description: "Sophisticated masculine fragrances"
- icon: "🌲"
- sortOrder: 2

Category 3:
- name: "Unisex"
- slug: "unisex"
- description: "Versatile fragrances for everyone"
- icon: "✨"
- sortOrder: 3
```

#### **C. Create Products**
1. **Go to Content Manager → Product**
2. **Create products using your existing data from `src/data/products.ts`**
3. **Make sure to:**
   - Upload product images
   - Set proper categories
   - Mark some as featured
   - Add proper fragrance families
   - Set realistic stock numbers

### 🔧 **Step 5: Environment Configuration**

1. **Create `.env` file in your React project root:**
```env
VITE_STRAPI_URL=http://localhost:1337
```

2. **For production, update to your Strapi domain:**
```env
VITE_STRAPI_URL=https://your-strapi-domain.com
```

### 🚀 **Step 6: Test the Integration**

1. **Start your React development server:**
```bash
npm run dev
```

2. **Verify the integration:**
   - Check if products load from Strapi
   - Test the search functionality
   - Verify cart functionality still works
   - Test the For Her/For Him pages

### 📱 **Step 7: Production Deployment**

#### **A. Deploy Strapi**
1. **Choose a hosting provider** (Railway, Heroku, DigitalOcean, etc.)
2. **Set up a PostgreSQL database**
3. **Configure environment variables**
4. **Deploy your Strapi instance**

#### **B. Update React App**
1. **Update the Strapi URL** in your environment variables
2. **Deploy your React app** (Vercel, Netlify, etc.)

### 🛠 **Step 8: Advanced Features (Optional)**

#### **A. Install Additional Plugins**
```bash
# In your Strapi project directory
npm install @strapi/plugin-upload
npm install @strapi/plugin-users-permissions
npm install @strapi/plugin-i18n
npm install @strapi/plugin-email
```

#### **B. Configure Email Notifications**
1. **Set up email provider** (SendGrid, Mailgun, etc.)
2. **Configure order confirmation emails**
3. **Set up admin notifications**

#### **C. Add Search Functionality**
1. **Install Strapi search plugin**
2. **Configure full-text search**
3. **Add search filters**

### 🔍 **Troubleshooting**

#### **Common Issues:**
1. **CORS Errors**: Configure CORS in Strapi settings
2. **Image Upload Issues**: Check file upload permissions
3. **API Connection**: Verify Strapi URL and API permissions
4. **Data Not Loading**: Check if content is published in Strapi

#### **Useful Commands:**
```bash
# Start Strapi development server
npm run develop

# Build Strapi for production
npm run build

# Start Strapi production server
npm run start

# Reset Strapi database
npm run strapi clean
```

### 📚 **Next Steps**

1. **Content Management**: Start adding your actual product data
2. **SEO Optimization**: Configure meta tags and structured data
3. **Performance**: Implement caching and optimization
4. **Analytics**: Add tracking and analytics
5. **Testing**: Set up automated testing

### 🎯 **Benefits of This Setup**

- ✅ **Content Management**: Easy product updates without code changes
- ✅ **SEO Friendly**: Dynamic meta tags and structured data
- ✅ **Scalable**: Handle large product catalogs
- ✅ **Multi-user**: Multiple content editors
- ✅ **API First**: Easy integration with other systems
- ✅ **Media Management**: Built-in image and file handling
- ✅ **User Permissions**: Granular access control

Your Essence Royale website is now powered by a professional headless CMS! 🎉

