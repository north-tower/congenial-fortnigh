import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import Collections from "@/components/Collections";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <>
      <SEO 
        title="LUXE SCENTS BY MERCY - Premium Luxury Fragrances"
        description="Discover exclusive luxury fragrances and premium perfumes by Mercy. From rare floral compositions to sophisticated woody notes, find your signature scent in our curated collection of artisanal perfumes."
        keywords="luxury perfumes, premium fragrances, artisanal perfumes, exclusive scents, Mercy fragrances, luxury perfume collection, signature scents, floral perfumes, woody fragrances, oriental perfumes"
        url="https://luxescentsbymercy.com"
      />
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <FeaturedProducts />
          <Collections />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
