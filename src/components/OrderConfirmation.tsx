import { CheckCircle, Package, Truck, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface OrderConfirmationProps {
  orderNumber: string;
  items: Array<{
    id: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  shippingInfo: {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  total: number;
}

const OrderConfirmation = ({ orderNumber, items, shippingInfo, total }: OrderConfirmationProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-luxury font-medium text-accent mb-2">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
          </div>

          {/* Order Details */}
          <div className="glass-card p-8 rounded-2xl border border-luxury-rose-gold/20 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-luxury font-medium text-accent">
                Order #{orderNumber}
              </h2>
              <span className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString()}
              </span>
            </div>

            {/* Order Items */}
            <div className="space-y-4 mb-6">
              <h3 className="text-lg font-medium text-accent mb-3">Items Ordered</h3>
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-background/50 rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-accent">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.brand}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-medium text-accent">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t border-luxury-rose-gold/20 pt-4">
              <div className="flex justify-between text-lg font-luxury font-medium">
                <span>Total</span>
                <span className="bg-gradient-to-r from-luxury-rose-gold to-luxury-gold bg-clip-text text-transparent">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="glass-card p-8 rounded-2xl border border-luxury-rose-gold/20 mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <Truck className="h-5 w-5 text-luxury-rose-gold" />
              <h3 className="text-lg font-medium text-accent">Shipping Address</h3>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>{shippingInfo.firstName} {shippingInfo.lastName}</p>
              <p>{shippingInfo.address}</p>
              <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
              <p>{shippingInfo.country}</p>
            </div>
          </div>

          {/* Next Steps */}
          <div className="glass-card p-8 rounded-2xl border border-luxury-rose-gold/20 mb-8">
            <h3 className="text-lg font-medium text-accent mb-4">What's Next?</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-luxury-rose-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-medium text-luxury-rose-gold">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-accent">Order Confirmation Email</h4>
                  <p className="text-sm text-muted-foreground">
                    You'll receive a confirmation email at {shippingInfo.email} within the next few minutes.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-luxury-rose-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-medium text-luxury-rose-gold">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-accent">Order Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    We'll process your order and prepare it for shipment within 1-2 business days.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-luxury-rose-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-medium text-luxury-rose-gold">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-accent">Shipping Notification</h4>
                  <p className="text-sm text-muted-foreground">
                    You'll receive tracking information once your order ships.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={() => navigate("/")} 
              className="btn-luxury flex-1"
            >
              Continue Shopping
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 border-luxury-rose-gold/30 text-luxury-rose-gold hover:bg-luxury-rose-gold/10"
            >
              Download Receipt
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;



