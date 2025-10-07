import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Filter, Sparkles, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProducts } from "@/hooks/useStrapi";
import { transformStrapiProduct } from "@/hooks/useStrapi";
import ModernProductCard from "@/components/ModernProductCard";

const Collections = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  // Fetch all products from Strapi
  const { products: allProducts, loading, error } = useProducts({
    pageSize: 100
  });

  // Transform and filter products
  let filteredProducts = allProducts
    .map(transformStrapiProduct)
    .filter(Boolean);

  // Apply filters
  filteredProducts = filteredProducts.filter(product => {
    const matchesSearch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
      (product as any).category?.toLowerCase().trim() === selectedCategory;
    
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand;
    
    const matchesPrice = selectedPrice === "all" || 
      (selectedPrice === "under-100" && product.price < 100) ||
      (selectedPrice === "100-200" && product.price >= 100 && product.price <= 200) ||
      (selectedPrice === "200-300" && product.price > 200 && product.price <= 300) ||
      (selectedPrice === "over-300" && product.price > 300);

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  // Apply sorting
  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
    default:
      // Featured - keep original order
      break;
  }

  // Get unique categories and brands
  const categories = ["all", ...Array.from(new Set(
    allProducts.map(p => (p.attributes || p).category?.toLowerCase().trim()).filter(Boolean)
  ))];
  const brands = ["all", ...Array.from(new Set(filteredProducts.map(p => p.brand)))];

  // Collection categories
  const collections = [
    {
      id: "for-her",
      title: "For Her",
      description: "Elegant and sophisticated fragrances designed for the modern woman",
      image: "https://images.unsplash.com/photo-1586775100054-b8c711511ae8?w=600&h=400&fit=crop",
      count: filteredProducts.filter(p => (p as any).category?.toLowerCase().trim() === "for-her").length,
      gradient: "from-luxury-rose-gold to-luxury-champagne",
      link: "/for-her",
    },
    {
      id: "for-him",
      title: "For Him", 
      description: "Bold and distinctive scents that embody masculine elegance",
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&h=400&fit=crop",
      count: filteredProducts.filter(p => (p as any).category?.toLowerCase().trim() === "for-him").length,
      gradient: "from-luxury-charcoal to-luxury-midnight",
      link: "/for-him",
    },
    {
      id: "unisex",
      title: "Unisex",
      description: "Timeless fragrances that transcend traditional boundaries",
      image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=600&h=400&fit=crop",
      count: filteredProducts.filter(p => (p as any).category?.toLowerCase().trim() === "unisex").length,
      gradient: "from-luxury-gold to-luxury-champagne",
      link: "/collections?category=unisex",
    },
    {
      id: "new-arrivals",
      title: "New Arrivals",
      description: "Latest additions to our curated collection",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
      count: filteredProducts.filter(p => p.isNew).length,
      gradient: "from-luxury-midnight to-luxury-rose-gold",
      link: "/collections?filter=new",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-luxury-rose-gold/10 via-background to-luxury-champagne/10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="heading-luxury mb-4 font-luxury">
              Our Collections
            </h1>
            <p className="text-luxury max-w-2xl mx-auto">
              Discover our carefully curated fragrance collections, each designed to capture 
              different moods, moments, and personalities.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="glass-card p-6 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="lg:col-span-2">
                  <Input
                    type="text"
                    placeholder="Search fragrances..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                  <SelectTrigger>
                    <SelectValue placeholder="Brand" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Brands</SelectItem>
                    {brands.map((brand) => (
                      <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                  <SelectTrigger>
                    <SelectValue placeholder="Price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="under-100">Under $100</SelectItem>
                    <SelectItem value="100-200">$100 - $200</SelectItem>
                    <SelectItem value="200-300">$200 - $300</SelectItem>
                    <SelectItem value="over-300">Over $300</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Collection Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {collections.map((collection) => (
              <Link
                key={collection.id}
                to={collection.link}
                className="group relative overflow-hidden rounded-3xl h-96 cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-luxury block"
              >
                {/* Background Image */}
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} opacity-60 group-hover:opacity-70 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-modern font-medium uppercase tracking-wider mb-2 opacity-90">
                      {collection.count} fragrances
                    </p>
                    <h3 className="text-3xl font-luxury font-medium mb-3">
                      {collection.title}
                    </h3>
                    <p className="text-lg font-modern leading-relaxed mb-6 opacity-90">
                      {collection.description}
                    </p>
                    
                    <div className="flex items-center text-sm font-medium uppercase tracking-wide group-hover:text-luxury-champagne transition-colors duration-300">
                      <span>Explore Collection</span>
                      <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Products Grid */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-luxury font-medium text-accent">
                All Fragrances ({filteredProducts.length})
              </h2>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {[...Array(8)].map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-gray-200 rounded-2xl h-96"></div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-red-500 mb-4">Failed to load products: {error}</p>
                <p className="text-muted-foreground">Please check your Strapi connection.</p>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ModernProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Heart className="h-16 w-16 text-luxury-rose-gold/50 mx-auto mb-4" />
                <h3 className="text-xl font-luxury font-medium text-accent mb-2">
                  No fragrances found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to discover more options.
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setSelectedBrand("all");
                    setSelectedPrice("all");
                    setSortBy("featured");
                  }}
                  className="btn-luxury"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collections;


