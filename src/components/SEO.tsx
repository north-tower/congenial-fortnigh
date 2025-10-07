import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEO = ({ 
  title = "LUXE SCENTS BY MERCY - Premium Luxury Fragrances",
  description = "Discover exclusive luxury fragrances and premium perfumes by Mercy. From rare floral compositions to sophisticated woody notes, find your signature scent in our curated collection of artisanal perfumes.",
  keywords = "luxury perfumes, premium fragrances, artisanal perfumes, exclusive scents, Mercy fragrances, luxury perfume collection, signature scents, floral perfumes, woody fragrances, oriental perfumes",
  image = "/og-image.jpg",
  url = "https://luxescentsbymercy.com",
  type = "website"
}: SEOProps) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="LUXE SCENTS BY MERCY" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="LUXE SCENTS BY MERCY" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@luxescentsbymercy" />
      <meta name="twitter:creator" content="@luxescentsbymercy" />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#B8860B" />
      <meta name="msapplication-TileColor" content="#B8860B" />
      <link rel="canonical" href={url} />
      
      {/* Structured Data */}
              <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "LUXE SCENTS BY MERCY",
          "url": "https://luxescentsbymercy.com",
          "logo": "https://luxescentsbymercy.com/logo.png",
          "description": "Premium luxury fragrances and artisanal perfumes by Mercy",
          "foundingDate": "2020",
          "founder": {
            "@type": "Person",
            "name": "Mercy"
          },
          "sameAs": [
            "https://instagram.com/luxescentsbymercy",
            "https://facebook.com/luxescentsbymercy",
            "https://twitter.com/luxescentsbymercy"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "email": "hello@luxescentsbymercy.com"
          }
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
