import { useHero } from '@/hooks/useHero';
import HeroCarousel from './HeroCarousel';

const Hero = () => {
  const { slides, stats, loading, error } = useHero();

  return (
    <div className="relative">
      {/* Hero Carousel */}
      <HeroCarousel slides={slides} loading={loading} error={error} />
      
      {/* Stats Section */}
      {stats.length > 0 && (
        <div className="relative z-10 -mt-16 pb-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.id} 
                    className="float glass-card p-6 rounded-2xl"
                    style={{ animationDelay: `${index * 2}s` }}
                  >
                    <div className="text-3xl font-luxury font-medium text-primary mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm font-modern text-muted-foreground uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;