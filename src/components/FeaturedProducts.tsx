import ModernProductCard from "./ModernProductCard";
import { useProducts } from "@/hooks/useStrapi";
import { transformStrapiProduct } from "@/hooks/useStrapi";
import { products as localProducts } from "@/data/products";

const FeaturedProducts = () => {
  const { products: strapiProducts, loading, error } = useProducts({ 
    isFeatured: true,
    pageSize: 6 
  });
  
  // Transform Strapi products to match our existing interface
  let featuredProducts = strapiProducts
    .map(transformStrapiProduct)
    .filter(Boolean); // Remove any null products

  // Fallback to local data if no Strapi products or error
  if (featuredProducts.length === 0 && !loading) {
    featuredProducts = localProducts.slice(0, 6);
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="heading-luxury mb-4 font-luxury">
            Featured Fragrances
          </h2>
          <p className="text-luxury max-w-2xl mx-auto">
            Discover our handpicked selection of bestselling perfumes, 
            each one chosen for its exceptional quality and distinctive character.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ModernProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-16 animate-bounce-in" style={{ animationDelay: '0.8s' }}>
          <button className="btn-luxury shimmer">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;