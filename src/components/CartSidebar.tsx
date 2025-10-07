import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const CartSidebar = () => {
  const { state, removeItem, updateQuantity, clearCart, closeCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleQuantityUpdate = async (id: string, newQuantity: number) => {
    setIsUpdating(id);
    try {
      updateQuantity(id, newQuantity);
      toast({
        title: "Cart Updated",
        description: "Item quantity has been updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update item quantity.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(null);
    }
  };

  const handleRemoveItem = (id: string) => {
    removeItem(id);
    toast({
      title: "Item Removed",
      description: "Item has been removed from your cart.",
    });
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: "Cart Cleared",
      description: "Your cart has been cleared successfully.",
    });
  };

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  return (
    <>
      {/* Backdrop */}
      {state.isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-background/95 backdrop-blur-xl border-l border-luxury-rose-gold/20 shadow-2xl z-50 transform transition-transform duration-500 ease-in-out ${
          state.isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-luxury-rose-gold/20">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="h-6 w-6 text-luxury-rose-gold" />
            <h2 className="text-xl font-luxury font-medium text-accent">
              Shopping Cart
            </h2>
            {state.totalItems > 0 && (
              <span className="luxury-badge h-6 w-6 text-xs">
                {state.totalItems}
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={closeCart}
            className="hover:bg-luxury-rose-gold/10 rounded-full"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-luxury-rose-gold/50 mb-4" />
              <h3 className="text-lg font-luxury font-medium text-accent mb-2">
                Your cart is empty
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Discover our premium fragrances and add them to your cart.
              </p>
              <Button
                onClick={closeCart}
                className="btn-luxury"
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={item.id}
                  className="glass-card p-4 rounded-xl border border-luxury-rose-gold/20"
                >
                  <div className="flex items-start space-x-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-sm font-luxury font-medium text-accent truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs font-modern text-muted-foreground uppercase tracking-wide">
                            {item.brand}
                          </p>
                          {item.size && (
                            <p className="text-xs text-muted-foreground">
                              Size: {item.size}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id)}
                          className="h-6 w-6 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-full"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>

                      {/* Price and Quantity */}
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-lg font-luxury font-medium bg-gradient-to-r from-luxury-rose-gold to-luxury-gold bg-clip-text text-transparent">
                          ${item.price}
                        </span>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleQuantityUpdate(item.id, item.quantity - 1)}
                            disabled={isUpdating === item.id}
                            className="h-8 w-8 hover:bg-luxury-rose-gold/10 rounded-full"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          
                          <span className="text-sm font-modern font-medium text-accent min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleQuantityUpdate(item.id, item.quantity + 1)}
                            disabled={isUpdating === item.id}
                            className="h-8 w-8 hover:bg-luxury-rose-gold/10 rounded-full"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-luxury-rose-gold/20 p-6 space-y-4">
            {/* Summary */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-modern text-muted-foreground uppercase tracking-wide">
                Total ({state.totalItems} items)
              </span>
              <span className="text-2xl font-luxury font-medium bg-gradient-to-r from-luxury-rose-gold to-luxury-gold bg-clip-text text-transparent">
                ${state.totalPrice.toFixed(2)}
              </span>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleCheckout}
                className="btn-gold w-full shimmer"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              
              <Button
                variant="outline"
                onClick={handleClearCart}
                className="w-full border-luxury-rose-gold/30 text-luxury-rose-gold hover:bg-luxury-rose-gold/10"
              >
                Clear Cart
              </Button>
            </div>

            {/* Continue Shopping */}
            <Button
              variant="ghost"
              onClick={closeCart}
              className="w-full text-muted-foreground hover:text-accent"
            >
              Continue Shopping
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
