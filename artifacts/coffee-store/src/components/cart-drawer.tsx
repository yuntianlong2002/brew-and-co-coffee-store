import { useCart } from "@/contexts/CartContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "wouter";

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md bg-card text-card-foreground border-l border-border flex flex-col h-full font-sans">
        <SheetHeader className="mb-6">
          <SheetTitle className="font-serif text-2xl text-primary">Your Cart</SheetTitle>
          <SheetDescription className="text-muted-foreground">
            Review your carefully selected beans before checkout.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto pr-4 -mr-4 space-y-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                <span className="text-4xl">☕</span>
              </div>
              <p className="text-lg">Your cart is currently empty.</p>
              <p className="text-sm">Time to discover some fresh roasts.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex gap-4 p-4 rounded-lg bg-background/50 border border-border shadow-sm relative group transition-all hover:border-primary/30">
                <div className="w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                  {item.product.imageUrl ? (
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#5c4033] to-[#3e2723]" />
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-medium text-lg leading-tight">{item.product.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.product.origin} • {item.product.roastLevel} Roast</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-medium">${(item.product.price).toFixed(2)}</span>
                    <div className="flex items-center border border-border rounded-md bg-background">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-l-md"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-r-md"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="absolute top-2 right-2 p-2 text-muted-foreground/50 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="pt-6 mt-auto border-t border-border space-y-4 bg-card">
            <div className="flex items-center justify-between text-lg font-medium">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-sm text-muted-foreground">Shipping and taxes calculated at checkout.</p>
            <Link href="/checkout" onClick={() => setIsCartOpen(false)} className="w-full">
              <Button className="w-full h-14 text-lg font-serif tracking-wide bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
