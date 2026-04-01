import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Truck, Lock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Valid email is required"),
  shippingAddress: z.string().min(10, "Full shipping address is required"),
  cardNumber: z.string().regex(/^\d{16}$/, "Must be 16 digits"),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Must be MM/YY"),
  cardCvc: z.string().regex(/^\d{3,4}$/, "Must be 3 or 4 digits"),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { cart, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const createOrder = useCreateOrder();
  
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      shippingAddress: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
    }
  });

  const onSubmit = (data: CheckoutFormValues) => {
    if (cart.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add some items to your cart before checking out.",
        variant: "destructive",
      });
      return;
    }

    createOrder.mutate({
      data: {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        shippingAddress: data.shippingAddress,
        cardNumber: data.cardNumber,
        cardExpiry: data.cardExpiry,
        cardCvc: data.cardCvc,
        items: cart.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        }))
      }
    }, {
      onSuccess: (order) => {
        clearCart();
        setLocation(`/order-confirmation/${order.id}`);
      },
      onError: (error) => {
        toast({
          title: "Checkout failed",
          description: error?.error || "Something went wrong processing your order.",
          variant: "destructive",
        });
      }
    });
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-md text-center">
        <h1 className="font-serif text-3xl font-medium mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">You need some beans before you can checkout.</p>
        <Link href="/">
          <Button size="lg" className="w-full font-serif text-lg">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Shop
      </Link>
      
      <h1 className="font-serif text-4xl font-bold mb-12 text-primary">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form Section */}
        <div className="lg:col-span-7 space-y-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
              
              {/* Shipping Details */}
              <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                  <Truck className="w-5 h-5 text-primary" />
                  <h2 className="font-serif text-2xl font-medium">Shipping Information</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-background/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" type="email" className="bg-background/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="shippingAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/80">Shipping Address</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main St, City, Country, ZIP" className="bg-background/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <h2 className="font-serif text-2xl font-medium">Payment Method</h2>
                  </div>
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
                
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="cardNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/80">Card Number</FormLabel>
                        <FormControl>
                          <Input placeholder="0000 0000 0000 0000" maxLength={16} className="font-mono bg-background/50 h-12 tracking-widest" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="cardExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80">Expiry (MM/YY)</FormLabel>
                          <FormControl>
                            <Input placeholder="MM/YY" maxLength={5} className="font-mono bg-background/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="cardCvc"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80">CVC</FormLabel>
                          <FormControl>
                            <Input placeholder="123" maxLength={4} className="font-mono bg-background/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={createOrder.isPending}
                className="w-full h-16 text-xl font-serif tracking-wide bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:scale-[1.01]"
              >
                {createOrder.isPending ? "Processing Order..." : `Place Order — $${cartTotal.toFixed(2)}`}
              </Button>
            </form>
          </Form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 bg-card/50 border border-border rounded-xl p-8 sticky top-28">
          <h2 className="font-serif text-2xl font-medium mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div key={item.product.id} className="flex gap-4 items-start">
                <div className="w-16 h-16 rounded bg-muted overflow-hidden flex-shrink-0 border border-border">
                  {item.product.imageUrl ? (
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#5c4033] to-[#3e2723]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-medium leading-tight truncate">{item.product.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">Qty: {item.quantity}</p>
                </div>
                <div className="font-medium">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium text-green-600">Free</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxes</span>
              <span className="font-medium">$0.00</span>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex justify-between items-center text-lg font-serif">
            <span>Total</span>
            <span className="text-primary font-bold text-2xl">${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
