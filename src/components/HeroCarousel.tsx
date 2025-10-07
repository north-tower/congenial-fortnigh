import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroSlide } from '@/lib/api';
import { safeRenderRichText } from '@/lib/richText';

interface HeroCarouselProps {
  slides: HeroSlide[];
  loading?: boolean;
  error?: string | null;
}

const HeroCarousel = ({ slides, loading, error }: HeroCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Use static background image from assets
  const staticBackgroundImage = '/src/assets/hero-perfume.jpg';

  // Auto-advance slides
  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    if (isTransitioning || slides.length <= 1) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const prevSlide = () => {
    if (isTransitioning || slides.length <= 1) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={staticBackgroundImage}
            alt="Loading..."
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/40"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto bg-black/20 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <div className="h-16 bg-white/30 rounded mb-6 animate-pulse"></div>
            <div className="h-8 bg-white/30 rounded mb-8 animate-pulse"></div>
            <div className="h-4 bg-white/30 rounded mb-8 animate-pulse"></div>
            <div className="flex gap-6 justify-center">
              <div className="h-12 w-32 bg-white/30 rounded animate-pulse"></div>
              <div className="h-12 w-32 bg-white/30 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || slides.length === 0) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={staticBackgroundImage}
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/40"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto bg-black/20 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h1 className="heading-hero mb-6 font-luxury drop-shadow-2xl text-white">
              Discover Your
              <span className="block text-primary-glow drop-shadow-lg">Signature Scent</span>
            </h1>
            <p className="text-luxury mb-8 max-w-2xl mx-auto drop-shadow-lg text-white">
              Immerse yourself in our curated collection of premium fragrances.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button className="btn-luxury drop-shadow-lg hover:drop-shadow-xl transition-all duration-300">Explore Collection</Button>
              <Button className="btn-gold drop-shadow-lg hover:drop-shadow-xl transition-all duration-300">Find Your Fragrance</Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentSlideData = slides[currentSlide] || {
    title: "Discover Your",
    subtitle: "Signature Scent",
    description: "Immerse yourself in our curated collection of premium fragrances.",
    primaryButtonText: "Explore Collection",
    primaryButtonLink: "/collections",
    secondaryButtonText: "Find Your Fragrance",
    secondaryButtonLink: "/for-her",
    textColor: "light" as const,
    overlayOpacity: 40
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={staticBackgroundImage}
          alt={currentSlideData.title}
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0"
          style={{ 
            background: `linear-gradient(135deg, rgba(0, 0, 0, ${Math.max(0.3, currentSlideData.overlayOpacity / 100)}) 0%, rgba(0, 0, 0, ${Math.max(0.5, currentSlideData.overlayOpacity / 100 + 0.2)}) 100%)` 
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in bg-black/20 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
          <h1 className={`heading-hero mb-6 font-luxury drop-shadow-2xl ${
            currentSlideData.textColor === 'dark' 
              ? 'text-gray-900' 
              : 'text-white'
          }`}>
            {currentSlideData.title}
            <span className="block text-primary-glow drop-shadow-lg">{currentSlideData.subtitle}</span>
          </h1>
          
          <p className={`text-luxury mb-8 max-w-2xl mx-auto drop-shadow-lg ${
            currentSlideData.textColor === 'dark' 
              ? 'text-gray-700' 
              : 'text-white'
          }`}>
            {safeRenderRichText(currentSlideData.description, 'A captivating fragrance experience awaits you.')}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              className="btn-luxury drop-shadow-lg hover:drop-shadow-xl transition-all duration-300"
              onClick={() => window.location.href = currentSlideData.primaryButtonLink}
            >
              {currentSlideData.primaryButtonText}
            </Button>
            <Button 
              className="btn-gold drop-shadow-lg hover:drop-shadow-xl transition-all duration-300"
              onClick={() => window.location.href = currentSlideData.secondaryButtonLink}
            >
              {currentSlideData.secondaryButtonText}
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            disabled={isTransitioning}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 glass-card w-12 h-12 rounded-full flex items-center justify-center text-white hover:text-luxury-rose-gold transition-colors disabled:opacity-50"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            disabled={isTransitioning}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 glass-card w-12 h-12 rounded-full flex items-center justify-center text-white hover:text-luxury-rose-gold transition-colors disabled:opacity-50"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Slide Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isTransitioning}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-luxury-rose-gold scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              } disabled:opacity-50`}
            />
          ))}
        </div>
      )}

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
