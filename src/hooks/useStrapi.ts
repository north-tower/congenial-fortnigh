import { useState, useEffect, useCallback } from 'react';
import strapiAPI, { Product, Category, Brand, StrapiItem } from '@/lib/api';

// Custom hook for fetching products
export const useProducts = (params?: {
  category?: string;
  brand?: string;
  fragranceFamily?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  priceMin?: number;
  priceMax?: number;
  search?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
}) => {
  const [products, setProducts] = useState<StrapiItem<Product>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<any>(null);

  const fetchProducts = useCallback(async (currentParams = params) => {
    try {
      setLoading(true);
      setError(null);
      const response = await strapiAPI.getProducts(currentParams);
      setProducts(response.data || []);
      setPagination(response.meta?.pagination);
    } catch (err) {
      console.error('Error fetching products:', err); // Debug log
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, []); // Remove params dependency

  useEffect(() => {
    fetchProducts(params);
  }, [fetchProducts, params?.category, params?.brand, params?.fragranceFamily, params?.isFeatured, params?.isNew, params?.isBestseller, params?.priceMin, params?.priceMax, params?.search, params?.sort, params?.page, params?.pageSize]);

  return { products, loading, error, pagination, refetch: fetchProducts };
};

// Custom hook for fetching a single product by slug
export const useProduct = (slug: string) => {
  const [product, setProduct] = useState<StrapiItem<Product> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = useCallback(async () => {
    if (!slug) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await strapiAPI.getProduct(slug);
      console.log('=== RAW STRAPI RESPONSE (by slug) ===');
      console.log('Full response:', response);
      console.log('Response data:', response.data);
      if (response.data && response.data[0]) {
        console.log('First product:', response.data[0]);
        console.log('Product attributes:', response.data[0].attributes);
        console.log('Product image field:', response.data[0].image || response.data[0].attributes?.image);
        console.log('Product gallery field:', response.data[0].gallery || response.data[0].attributes?.gallery);
      }
      setProduct(response.data[0] || null);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch product');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  return { product, loading, error, refetch: fetchProduct };
};

// Custom hook for fetching a single product by ID
export const useProductById = (id: string) => {
  const [product, setProduct] = useState<StrapiItem<Product> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = useCallback(async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await strapiAPI.getProductById(parseInt(id));
      console.log('=== RAW STRAPI RESPONSE (by ID) ===');
      console.log('Full response:', response);
      console.log('Response data:', response.data);
      if (response.data && response.data[0]) {
        console.log('Product data:', response.data[0]);
        console.log('Product attributes:', response.data[0].attributes);
        console.log('Product image field:', response.data[0].image || response.data[0].attributes?.image);
        console.log('Product gallery field:', response.data[0].gallery || response.data[0].attributes?.gallery);
      }
      setProduct(response.data[0] || null);
    } catch (err) {
      console.error('Error fetching product by ID:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch product');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  return { product, loading, error, refetch: fetchProduct };
};

// Custom hook for fetching categories
export const useCategories = () => {
  const [categories, setCategories] = useState<StrapiItem<Category>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await strapiAPI.getCategories();
      setCategories(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return { categories, loading, error, refetch: fetchCategories };
};

// Custom hook for fetching brands
export const useBrands = () => {
  const [brands, setBrands] = useState<StrapiItem<Brand>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBrands = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await strapiAPI.getBrands();
      setBrands(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch brands');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  return { brands, loading, error, refetch: fetchBrands };
};

// Custom hook for searching products
export const useSearchProducts = (query: string, filters?: {
  category?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
}) => {
  const [products, setProducts] = useState<StrapiItem<Product>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchProducts = useCallback(async () => {
    if (!query.trim()) {
      setProducts([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await strapiAPI.searchProducts(query, filters);
      setProducts(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  }, [query, filters]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchProducts();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchProducts]);

  return { products, loading, error, searchProducts };
};

// Utility function to transform Strapi product to our existing Product interface
export const transformStrapiProduct = (strapiProduct: any) => {
  // Add safety checks for undefined or null values
  if (!strapiProduct) {
    console.warn('Invalid Strapi product data:', strapiProduct);
    return null;
  }

  // Handle both Strapi v4 and v5 response structures
  // For Strapi v5, data is directly on the object, not in attributes
  const productData = strapiProduct.attributes || strapiProduct;
  
  // Debug logging for image data
  console.log('=== STRAPI PRODUCT DEBUG ===');
  console.log('Full productData:', productData);
  console.log('Product image data:', productData.image, 'Type:', typeof productData.image);
  console.log('Product gallery data:', productData.gallery, 'Type:', typeof productData.gallery);
  console.log('Gallery is array?', Array.isArray(productData.gallery));
  if (productData.gallery) {
    console.log('Gallery length:', productData.gallery.length);
    console.log('Gallery items:', productData.gallery);
  }
  
  // Process gallery images
  const processGalleryImages = (gallery: any) => {
    console.log('Processing gallery:', gallery);
    if (!gallery) {
      console.log('No gallery data found');
      return [];
    }
    
    // Handle array of images
    if (Array.isArray(gallery)) {
      console.log('Gallery is array, processing items:', gallery);
      const processedImages = gallery.map(img => {
        console.log('Processing gallery item:', img);
        const url = strapiAPI.getImageUrl(img);
        console.log('Processed URL:', url);
        return url;
      }).filter(Boolean);
      console.log('Processed gallery images:', processedImages);
      return processedImages;
    }
    
    // Handle single image
    if (typeof gallery === 'string' || (typeof gallery === 'object' && gallery.url)) {
      console.log('Gallery is single image, processing:', gallery);
      const url = strapiAPI.getImageUrl(gallery);
      console.log('Processed single image URL:', url);
      return [url];
    }
    
    console.log('Gallery format not recognized');
    return [];
  };

  const galleryImages = processGalleryImages(productData.gallery);
  const mainImage = strapiAPI.getImageUrl(productData.image);
  
  console.log('Final gallery images:', galleryImages);
  console.log('Main image:', mainImage);
  
  // Combine main image and gallery images
  const allImages = mainImage ? [mainImage, ...galleryImages] : galleryImages;
  console.log('All images combined:', allImages);

  return {
    id: productData.id?.toString() || '0',
    name: productData.Name || 'Unknown Product',
    brand: productData.Brand || 'Unknown Brand',
    price: productData.Price || 0,
    originalPrice: productData.originalPrice || 0,
    image: mainImage,
    images: allImages, // Add images array for gallery
    rating: productData.rating || 0,
    reviewCount: productData.review || 0,
    notes: productData.notes || [],
    isNew: productData.isNew || false,
    isBestseller: productData.isBestseller || false,
  };
};

// Utility function to get image URL
export const getStrapiImageUrl = (imagePath: string) => {
  return strapiAPI.getImageUrl(imagePath);
};

