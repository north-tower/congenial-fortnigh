import { useState, useEffect, useCallback } from 'react';
import { getHeroSlides, getHeroStats, HeroSlide, HeroStat } from '@/lib/api';

// Hook for fetching hero slides
export const useHeroSlides = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSlides = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getHeroSlides();
      // console.log('Hero slides response:', response);
      // console.log('Hero slides data:', response.data);
      setSlides(response.data || []);
    } catch (err) {
      console.error('Error fetching hero slides:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch hero slides');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSlides();
  }, [fetchSlides]);

  return { slides, loading, error, refetch: fetchSlides };
};

// Hook for fetching hero stats
export const useHeroStats = () => {
  const [stats, setStats] = useState<HeroStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getHeroStats();
      setStats(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch hero stats');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
};

// Combined hook for both slides and stats
export const useHero = () => {
  const slides = useHeroSlides();
  const stats = useHeroStats();

  return {
    slides: slides.slides,
    stats: stats.stats,
    loading: slides.loading || stats.loading,
    error: slides.error || stats.error,
    refetch: () => {
      slides.refetch();
      stats.refetch();
    }
  };
};
