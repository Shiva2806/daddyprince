import { X, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  // --- THE NEW CHECKOUT LOGIC ---
  const handleCheckout = () => {
    // 1. Your Store Domain
    const domain = "bw0nsd-id.myshopify.com";

    // 2. Build the "Permalink" String
    // It looks like: variant_id:quantity,variant_id:quantity
    const lineItems = items.map((item) => {
      // Safety Check: Ensure we only have the Numeric ID (remove "gid://..." if present)
      const cleanId = String(item.id).split('/').pop(); 
      return `${cleanId}:${item.quantity}`;
    }).join(',');

    // 3. Redirect to Shopify Secure Checkout
    if (lineItems) {
        window.location.href = `https://${domain}/cart/${lineItems}`;
    }
  };
  // -----------------------------

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[90] bg-background/60 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md z-[95] bg-parchment animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border/30">
          <h2 className="font-display text-xl text-card-foreground">Your Collection</h2>
          <button
            onClick={closeCart}
            className="text-card-foreground/60 hover:text-card-foreground transition-colors"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col h-[calc(100%-80px)]">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="font-body text-card-foreground/60 text-center">
                Your collection is empty.<br />
                <span className="text-sm">Begin your heritage journey.</span>
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-6 border-b border-border/20"
                  >
                    {/* Image */}
                    <div className="w-20 h-20 bg-parchment-dark flex-shrink-0 artifact-frame">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-sm text-card-foreground truncate">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-gold mt-1">
                        {formatPrice(item.price)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center border border-border/40 text-card-foreground/60 hover:text-card-foreground hover:border-primary transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-body text-sm text-card-foreground w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center border border-border/40 text-card-foreground/60 hover:text-card-foreground hover:border-primary transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-card-foreground/40 hover:text-destructive transition-colors self-start"
                      aria-label="Remove item"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-border/30 bg-parchment-dark/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-display text-lg text-card-foreground">Total</span>
                  <span className="font-display text-xl text-gold">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <Button
                  variant="heritage"
                  size="lg"
                  className="w-full"
                  onClick={handleCheckout} // <--- ATTACHED THE FUNCTION HERE
                >
                  Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}