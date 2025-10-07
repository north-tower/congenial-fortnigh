import { useState, useMemo } from "react";
import { Filter, Sparkles, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ModernProductCard from "@/components/ModernProductCard";
import { useProducts } from "@/hooks/useStrapi";
import { transformStrapiProduct } from "@/hooks/useStrapi";
import { products as localProducts } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const ForHer = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedNotes, setSelectedNotes] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  // Fetch all products from Strapi first to debug
  const { products: allStrapiProducts, loading, error } = useProducts({
    pageSize: 100
  });

  // Filter for women's products client-side
  const strapiProducts = allStrapiProducts.filter(product => {
    const productData = product.attributes || product;
    const category = productData.category?.toLowerCase().trim();
    return category === "for-her" || category === "for-her ";
  });

  // Transform Strapi products
  let filteredProducts = strapiProducts
    .map(transformStrapiProduct)
    .filter(Boolean);

  // Debug logging (remove in production)
  // console.log('ForHer - All Strapi products:', allStrapiProducts);
  // console.log('ForHer - Filtered Strapi products:', strapiProducts);
  // console.log('ForHer - Transformed products:', filteredProducts);
  // console.log('ForHer - Loading:', loading, 'Error:', error);

  // Apply client-side filtering
  filteredProducts = filteredProducts.filter(product => {
    const matchesSearch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand;
    
    const matchesPrice = selectedPrice === "all" || 
      (selectedPrice === "under-100" && product.price < 100) ||
      (selectedPrice === "100-200" && product.price >= 100 && product.price <= 200) ||
      (selectedPrice === "200-300" && product.price > 200 && product.price <= 300) ||
      (selectedPrice === "over-300" && product.price > 300);
    
    const matchesNotes = selectedNotes === "all" || product.notes.includes(selectedNotes);

    return matchesSearch && matchesBrand && matchesPrice && matchesNotes;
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

  // Fallback to local data if no Strapi products
  if (filteredProducts.length === 0 && !loading && !error) {
    const localWomensProducts = localProducts.filter(product => 
      product.name.toLowerCase().includes('rose') ||
      product.name.toLowerCase().includes('orchid') ||
      product.name.toLowerCase().includes('vanilla') ||
      product.name.toLowerCase().includes('jasmine') ||
      product.name.toLowerCase().includes('peony') ||
      product.name.toLowerCase().includes('silk') ||
      product.name.toLowerCase().includes('garden') ||
      product.brand === "Essence Royale"
    );
    filteredProducts = localWomensProducts;
  }

  // Get unique brands from current products
  const brands = ["all", ...Array.from(new Set(filteredProducts.map(p => p.brand)))];
  
  // Get unique notes from current products
  const allNotes = filteredProducts.flatMap(p => p.notes);
  const uniqueNotes = ["all", ...Array.from(new Set(allNotes))];

  return (
    <>
      <SEO 
        title="For Her - LUXE SCENTS BY MERCY | Luxury Women's Fragrances"
        description="Discover our exclusive collection of luxury women's fragrances by Mercy. From romantic florals to sophisticated orientals, find your perfect signature scent in our curated selection."
        keywords="women's fragrances, luxury perfumes for women, floral perfumes, oriental fragrances, Mercy women's perfumes, luxury women's scents"
        url="https://luxescentsbymercy.com/for-her"
      />
      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-luxury-rose-gold/10 via-background to-luxury-champagne/10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="h-8 w-8 text-luxury-rose-gold mr-3" />
              <span className="text-lg font-modern font-medium uppercase tracking-wider text-luxury-rose-gold">
                Women's Collection
              </span>
              <Sparkles className="h-8 w-8 text-luxury-rose-gold ml-3" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-luxury font-light mb-6 leading-none">
              <span className="block text-accent">Fragrances</span>
              <span className="block bg-gradient-to-r from-luxury-rose-gold via-luxury-gold to-luxury-champagne bg-clip-text text-transparent">
                For Her
              </span>
            </h1>
            
            <p className="text-xl text-luxury-pearl max-w-2xl mx-auto leading-relaxed">
              Discover our exquisite collection of feminine fragrances, each crafted to capture 
              the essence of elegance, grace, and timeless beauty.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 border-b border-luxury-rose-gold/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Input
                  placeholder="Search fragrances..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                <Filter className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Brand" />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((brand) => (
                    <SelectItem key={brand} value={brand}>
                      {brand === "all" ? "All Brands" : brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                <SelectTrigger className="w-40">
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

              <Select value={selectedNotes} onValueChange={setSelectedNotes}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Notes" />
                </SelectTrigger>
                <SelectContent>
                  {uniqueNotes.map((note) => (
                    <SelectItem key={note} value={note}>
                      {note === "all" ? "All Notes" : note}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-luxury font-medium text-accent mb-2">
                {filteredProducts.length} Fragrances Found
              </h2>
              <p className="text-muted-foreground">
                Discover your perfect signature scent from our curated collection
              </p>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4 text-luxury-gold fill-current" />
              <span>Premium Quality</span>
            </div>
          </div>

          {/* Products Grid */}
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
                  setSelectedBrand("all");
                  setSelectedPrice("all");
                  setSelectedNotes("all");
                  setSortBy("featured");
                }}
                className="btn-luxury"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-gradient-to-br from-luxury-rose-gold/5 via-transparent to-luxury-champagne/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-luxury font-medium text-accent mb-4">
              Popular Categories
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our most beloved fragrance families, each offering a unique olfactory journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Floral", icon: "🌸", count: 12, description: "Romantic and delicate" },
              { name: "Oriental", icon: "🌙", count: 8, description: "Exotic and sensual" },
              { name: "Fresh", icon: "🌿", count: 6, description: "Light and invigorating" },
              { name: "Gourmand", icon: "🍯", count: 4, description: "Sweet and indulgent" },
            ].map((category, index) => (
              <div
                key={category.name}
                className="glass-card p-6 rounded-2xl border border-luxury-rose-gold/20 text-center hover:scale-105 transition-transform duration-300 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-lg font-luxury font-medium text-accent mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {category.description}
                </p>
                <span className="text-xs font-modern text-luxury-rose-gold uppercase tracking-wide">
                  {category.count} fragrances
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
    </>
  );
};

export default ForHer;

