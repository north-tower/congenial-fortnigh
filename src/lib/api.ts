const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiItem<T> {
  id: number;
  attributes?: T;
  [key: string]: any; // Allow for direct properties
}

export interface Product {
  id: number;
  documentId: string;
  Name: string;
  slug: string | null;
  Brand: string;
  Price: number;
  originalPrice: number;
  description: any; // Rich text content
  rating: number;
  review: number;
  notes: string[];
  sizes: string[];
  isNew: boolean;
  isBestseller: boolean;
  isFeatured: boolean;
  category: string;
  fragranceFamily: string;
  stock: number;
  sku: string;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  published: string;
  image: string | null;
  gallery: string[] | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  isActive: boolean;
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo: string;
  website: string;
  country: string;
  founded: number;
  isActive: boolean;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderData {
  orderNumber: string;
  customerEmail: string;
  customerName: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  billingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: Array<{
    id: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: string;
  statuses: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatuses: 'pending' | 'paid' | 'failed' | 'refunded';
  notes?: string;
}

class StrapiAPI {
  private baseURL: string;

  constructor() {
    this.baseURL = STRAPI_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Products API
  async getProducts(params?: {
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
  }): Promise<StrapiResponse<StrapiItem<Product>[]>> {
    const queryParams = new URLSearchParams();
    
    if (params?.category) queryParams.append('filters[category][$eq]', params.category);
    if (params?.brand) queryParams.append('filters[Brand][$eq]', params.brand);
    if (params?.fragranceFamily) queryParams.append('filters[fragranceFamily][$eq]', params.fragranceFamily);
    if (params?.isFeatured) queryParams.append('filters[isFeatured][$eq]', 'true');
    if (params?.isNew) queryParams.append('filters[isNew][$eq]', 'true');
    if (params?.isBestseller) queryParams.append('filters[isBestseller][$eq]', 'true');
    if (params?.priceMin) queryParams.append('filters[Price][$gte]', params.priceMin.toString());
    if (params?.priceMax) queryParams.append('filters[Price][$lte]', params.priceMax.toString());
    if (params?.search) queryParams.append('filters[$or][0][Name][$containsi]', params.search);
    if (params?.search) queryParams.append('filters[$or][1][Brand][$containsi]', params.search);
    if (params?.sort) queryParams.append('sort', params.sort);
    if (params?.page) queryParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) queryParams.append('pagination[pageSize]', params.pageSize.toString());
    
    queryParams.append('populate', '*');
    
    return this.request<StrapiResponse<StrapiItem<Product>[]>>(`/products?${queryParams}`);
  }

  async getProduct(slug: string): Promise<StrapiResponse<StrapiItem<Product>>> {
    return this.request<StrapiResponse<StrapiItem<Product>>>(`/products?filters[slug][$eq]=${slug}&populate=*`);
  }

  async getProductById(id: number): Promise<StrapiResponse<StrapiItem<Product>[]>> {
    const params = new URLSearchParams();
    params.append('filters[id][$eq]', id.toString());
    params.append('populate', '*');
    return this.request<StrapiResponse<StrapiItem<Product>[]>>(`/products?${params}`);
  }

  // Categories API
  async getCategories(): Promise<StrapiResponse<StrapiItem<Category>[]>> {
    return this.request<StrapiResponse<StrapiItem<Category>[]>>('/categories?populate=*&sort=sortOrder:asc');
  }

  async getCategory(slug: string): Promise<StrapiResponse<StrapiItem<Category>>> {
    return this.request<StrapiResponse<StrapiItem<Category>>>(`/categories?filters[slug][$eq]=${slug}&populate=*`);
  }

  // Brands API
  async getBrands(): Promise<StrapiResponse<StrapiItem<Brand>[]>> {
    return this.request<StrapiResponse<StrapiItem<Brand>[]>>('/brands?populate=*&sort=name:asc');
  }

  async getBrand(slug: string): Promise<StrapiResponse<StrapiItem<Brand>>> {
    return this.request<StrapiResponse<StrapiItem<Brand>>>(`/brands?filters[slug][$eq]=${slug}&populate=*`);
  }

  // Orders API
  async createOrder(orderData: OrderData): Promise<StrapiResponse<StrapiItem<any>>> {
    return this.request<StrapiResponse<StrapiItem<any>>>('/orders', {
      method: 'POST',
      body: JSON.stringify({ data: orderData }),
    });
  }

  // Utility methods
  getImageUrl(imagePath: any): string {
    console.log('getImageUrl called with:', imagePath, 'Type:', typeof imagePath);
    
    if (!imagePath) {
      console.log('No imagePath provided, returning empty string');
      return '';
    }
    
    // Handle Strapi media object
    if (typeof imagePath === 'object' && imagePath.url) {
      console.log('Processing Strapi media object, URL:', imagePath.url);
      return this.getImageUrl(imagePath.url);
    }
    
    // Handle string paths
    if (typeof imagePath === 'string') {
      if (imagePath.startsWith('http')) {
        console.log('URL already complete:', imagePath);
        return imagePath;
      }
      const fullUrl = `${this.baseURL}${imagePath}`;
      console.log('Constructed URL:', fullUrl);
      return fullUrl;
    }
    
    console.log('Unrecognized imagePath format, returning empty string');
    return '';
  }

  // Search API
  async searchProducts(query: string, filters?: {
    category?: string;
    brand?: string;
    priceMin?: number;
    priceMax?: number;
  }): Promise<StrapiResponse<StrapiItem<Product>[]>> {
    const queryParams = new URLSearchParams();
    
    queryParams.append('filters[$or][0][Name][$containsi]', query);
    queryParams.append('filters[$or][1][Brand][$containsi]', query);
    queryParams.append('filters[$or][2][description][$containsi]', query);
    
    if (filters?.category) queryParams.append('filters[category][$eq]', filters.category);
    if (filters?.brand) queryParams.append('filters[Brand][$eq]', filters.brand);
    if (filters?.priceMin) queryParams.append('filters[Price][$gte]', filters.priceMin.toString());
    if (filters?.priceMax) queryParams.append('filters[Price][$lte]', filters.priceMax.toString());
    
    queryParams.append('populate', '*');
    queryParams.append('sort', 'Name:asc');
    
    return this.request<StrapiResponse<StrapiItem<Product>[]>>(`/products?${queryParams}`);
  }
}

// Hero Slide interfaces
export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string | any[]; // Can be string or rich text array
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  isActive: boolean;
  order: number;
  textColor: 'light' | 'dark';
  overlayOpacity: number;
}

export interface HeroStat {
  id: number;
  number: string;
  label: string;
  order: number;
  isActive: boolean;
}

// Get hero slides
export const getHeroSlides = async (): Promise<StrapiResponse<HeroSlide>> => {
  const params = new URLSearchParams();
  params.append('filters[isActive][$eq]', 'true');
  params.append('sort', 'order:asc');
  // No need to populate media since we're using static background
  
  const response = await fetch(`${STRAPI_URL}/api/hero-slides?${params}`);
  if (!response.ok) throw new Error('Failed to fetch hero slides');
  return response.json();
};

// Get hero stats
export const getHeroStats = async (): Promise<StrapiResponse<HeroStat>> => {
  const params = new URLSearchParams();
  params.append('filters[isActive][$eq]', 'true');
  params.append('sort', 'order:asc');
  
  const response = await fetch(`${STRAPI_URL}/api/hero-stats?${params}`);
  if (!response.ok) throw new Error('Failed to fetch hero stats');
  return response.json();
};

export const strapiAPI = new StrapiAPI();
export default strapiAPI;

