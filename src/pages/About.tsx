import { Sparkles, Heart, Award, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const About = () => {
  return (
    <>
      <SEO 
        title="About LUXE SCENTS BY MERCY - Our Story & Mission"
        description="Discover the story behind LUXE SCENTS BY MERCY. Learn about Mercy's passion for creating exceptional luxury fragrances and our commitment to crafting unique, artisanal perfumes that tell your story."
        keywords="about LUXE SCENTS BY MERCY, Mercy fragrances, luxury perfume story, artisanal perfumes, fragrance creation, perfume craftsmanship"
        url="https://luxescentsbymercy.com/about"
      />
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative py-20 bg-gradient-to-br from-luxury-rose-gold/5 to-luxury-gold/5">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl font-luxury font-medium text-accent mb-6">
                  Our Story
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  Where passion meets craftsmanship in the art of luxury fragrance creation
                </p>
              </div>
            </div>
          </section>

          {/* Story Section */}
          <section className="py-20">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="animate-slide-in-left">
                    <h2 className="text-4xl font-luxury font-medium text-accent mb-8">
                      The Vision of Mercy
                    </h2>
                    <div className="space-y-6 text-muted-foreground leading-relaxed">
                      <p>
                        Founded in 2020, LUX SCENTS BY MERCY emerged from a deep passion for creating 
                        extraordinary fragrances that transcend the ordinary. Mercy's journey began 
                        with a simple belief: that every person deserves to find their perfect scent 
                        - one that tells their unique story.
                      </p>
                      <p>
                        What started as a personal quest to create the perfect fragrance has evolved 
                        into a luxury brand that celebrates individuality, craftsmanship, and the 
                        art of scent creation. Each fragrance is carefully crafted using the finest 
                        ingredients from around the world, blended with precision and care.
                      </p>
                      <p>
                        Our mission is to create fragrances that not only smell exceptional but also 
                        evoke emotions, memories, and connections. We believe that scent is one of 
                        the most powerful ways to express oneself and leave a lasting impression.
                      </p>
                    </div>
                  </div>
                  
                  <div className="animate-slide-in-right">
                    <div className="glass-card p-8 rounded-3xl">
                      <div className="aspect-square bg-gradient-to-br from-luxury-rose-gold/10 to-luxury-gold/10 rounded-2xl flex items-center justify-center">
                        <Sparkles className="h-24 w-24 text-luxury-rose-gold" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-20 bg-accent/5">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-luxury font-medium text-accent mb-6">
                    Our Values
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    The principles that guide everything we create
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="glass-card p-8 rounded-2xl text-center">
                    <Heart className="h-16 w-16 text-luxury-rose-gold mx-auto mb-6" />
                    <h3 className="text-2xl font-luxury font-medium text-accent mb-4">
                      Passion
                    </h3>
                    <p className="text-muted-foreground">
                      Every fragrance is created with genuine passion and love for the craft. 
                      We pour our hearts into every blend, ensuring each scent tells a story.
                    </p>
                  </div>
                  
                  <div className="glass-card p-8 rounded-2xl text-center">
                    <Award className="h-16 w-16 text-luxury-rose-gold mx-auto mb-6" />
                    <h3 className="text-2xl font-luxury font-medium text-accent mb-4">
                      Excellence
                    </h3>
                    <p className="text-muted-foreground">
                      We never compromise on quality. From sourcing the finest ingredients 
                      to the final formulation, excellence is our standard.
                    </p>
                  </div>
                  
                  <div className="glass-card p-8 rounded-2xl text-center">
                    <Users className="h-16 w-16 text-luxury-rose-gold mx-auto mb-6" />
                    <h3 className="text-2xl font-luxury font-medium text-accent mb-4">
                      Individuality
                    </h3>
                    <p className="text-muted-foreground">
                      We celebrate uniqueness. Each fragrance is designed to help you 
                      express your individual style and personality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section className="py-20">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-luxury font-medium text-accent mb-6">
                    Our Process
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    The journey from inspiration to your perfect fragrance
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="glass-card p-6 rounded-2xl mb-6">
                      <div className="text-3xl font-luxury font-medium text-luxury-rose-gold mb-2">01</div>
                      <h3 className="text-lg font-modern font-medium text-accent">Inspiration</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Every fragrance begins with a moment of inspiration - a memory, 
                      a feeling, or a story that needs to be told.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="glass-card p-6 rounded-2xl mb-6">
                      <div className="text-3xl font-luxury font-medium text-luxury-rose-gold mb-2">02</div>
                      <h3 className="text-lg font-modern font-medium text-accent">Creation</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Mercy carefully selects and blends the finest ingredients, 
                      creating unique compositions that capture the essence of the inspiration.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="glass-card p-6 rounded-2xl mb-6">
                      <div className="text-3xl font-luxury font-medium text-luxury-rose-gold mb-2">03</div>
                      <h3 className="text-lg font-modern font-medium text-accent">Refinement</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Each blend undergoes multiple iterations and refinements until 
                      it reaches the perfect balance and complexity.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="glass-card p-6 rounded-2xl mb-6">
                      <div className="text-3xl font-luxury font-medium text-luxury-rose-gold mb-2">04</div>
                      <h3 className="text-lg font-modern font-medium text-accent">Perfection</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      The final fragrance is bottled with care, ready to become 
                      part of your personal story and leave a lasting impression.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default About;
