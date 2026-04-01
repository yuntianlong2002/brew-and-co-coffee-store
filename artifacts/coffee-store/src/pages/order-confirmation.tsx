import { useRoute } from "wouter";
import { useGetOrder } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Package, MapPin, Coffee } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function OrderConfirmation() {
  const [, params] = useRoute("/order-confirmation/:id");
  const orderId = params?.id ? parseInt(params.id) : 0;

  const { data: order, isLoading, isError } = useGetOrder(orderId, {
    query: {
      enabled: !!orderId,
    }
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-3xl">
        <Skeleton className="h-16 w-16 rounded-full mx-auto mb-8" />
        <Skeleton className="h-12 w-3/4 mx-auto mb-4" />
        <Skeleton className="h-6 w-1/2 mx-auto mb-16" />
        <div className="bg-card border border-border rounded-xl p-8 space-y-6">
          <Skeleton className="h-8 w-1/3 mb-4" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-full mt-8" />
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-md text-center">
        <h1 className="font-serif text-3xl font-medium mb-4">Order not found</h1>
        <p className="text-muted-foreground mb-8">We couldn't find the details for this order.</p>
        <Link href="/">
          <Button size="lg" className="w-full">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6 border-8 border-green-50 shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Thank you, {order.customerName.split(' ')[0]}. Your freshly roasted beans will be on their way soon.
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden mb-8">
        <div className="bg-secondary/30 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-border">
          <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">Order Number</p>
            <p className="font-mono text-xl font-bold">#{order.id.toString().padStart(6, '0')}</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">Date</p>
            <p className="font-medium">{new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 text-primary font-medium mb-4">
                <MapPin className="w-4 h-4" />
                Shipping To
              </div>
              <p className="text-sm leading-relaxed">{order.customerName}<br/>{order.shippingAddress}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-primary font-medium mb-4">
                <Package className="w-4 h-4" />
                Contact Info
              </div>
              <p className="text-sm leading-relaxed">{order.customerEmail}</p>
            </div>
          </div>

          <Separator className="my-8" />

          <h3 className="font-serif text-2xl font-medium mb-6 flex items-center gap-2">
            <Coffee className="w-5 h-5 text-primary" />
            Your Selection
          </h3>
          
          <div className="space-y-4 mb-8">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center bg-background border border-border p-4 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-serif font-medium text-lg">{item.productName}</h4>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity} × ${(item.unitPrice).toFixed(2)}</p>
                </div>
                <div className="font-medium text-lg">
                  ${(item.quantity * item.unitPrice).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-secondary/20 rounded-lg p-6 border border-secondary">
            <div className="flex justify-between items-center text-lg font-medium mb-2">
              <span className="text-muted-foreground">Total Paid</span>
              <span className="font-bold text-2xl text-primary">${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-6">
        <p className="text-muted-foreground bg-primary/5 py-4 px-6 rounded-lg inline-block text-sm">
          A confirmation email has been sent to <span className="font-medium text-foreground">{order.customerEmail}</span>
        </p>
        
        <div>
          <Link href="/">
            <Button size="lg" className="font-serif text-lg h-14 px-8 shadow-md">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
