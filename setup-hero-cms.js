// Quick setup script for Hero CMS content types
// Run this in your Strapi project directory

const setupHeroCMS = async () => {
  console.log('🚀 Setting up Hero CMS content types...');
  
  console.log(`
📋 MANUAL STEPS REQUIRED:

1. Go to your Strapi admin panel: http://localhost:1337/admin

2. Create Content Types:

   A. Hero Slide Content Type:
      - Go to Content-Type Builder
      - Create new collection type: "hero-slide"
      - Add these fields:
        * title (Text, Short text)
        * subtitle (Text, Short text) 
        * description (Rich text)
        * primaryButtonText (Text, Short text)
        * primaryButtonLink (Text, Short text)
        * secondaryButtonText (Text, Short text)
        * secondaryButtonLink (Text, Short text)
        * backgroundImage (Media, Single media)
        * isActive (Boolean)
        * order (Number, Integer)
        * textColor (Text, Short text) - Enum: light, dark
        * overlayOpacity (Number, Integer) - Min: 0, Max: 100

   B. Hero Stat Content Type:
      - Create new collection type: "hero-stat"
      - Add these fields:
        * number (Text, Short text)
        * label (Text, Short text)
        * order (Number, Integer)
        * isActive (Boolean)

3. Set Permissions:
   - Go to Settings > Users & Permissions Plugin > Roles > Public
   - Enable "find" and "findOne" for both content types

4. Add Sample Data:
   - Go to Content Manager
   - Create entries for both content types
   - Use the sample data from HERO_CMS_SETUP.md

5. Test the API:
   - Visit: http://localhost:1337/api/hero-slides
   - Visit: http://localhost:1337/api/hero-stats

✅ Once completed, your Hero component will be fully CMS-managed!
  `);
};

setupHeroCMS();
