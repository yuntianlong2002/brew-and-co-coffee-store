import { useListProducts } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Coffee } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Shop() {
  const { data: products, isLoading, isError } = useListProducts();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-primary text-primary-foreground py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center max-w-3xl">
          <Badge className="mb-6 bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/20 font-sans tracking-widest uppercase text-xs">Fresh Harvest</Badge>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Crafted for the <br/><span className="italic font-light text-secondary">perfect pour.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed font-light">
            Discover our curated selection of single-origin beans and artisanal blends. Roasted to order, delivered to your door.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-3xl font-medium text-foreground flex items-center gap-3">
            <Coffee className="w-8 h-8 text-primary" />
            Our Roasts
          </h2>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            {products?.length || 0} Origins
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <Skeleton className="aspect-square w-full rounded-xl" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-16 w-full mt-2" />
                <Skeleton className="h-12 w-full mt-4 rounded-md" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <Alert variant="destructive" className="max-w-2xl mx-auto my-12">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Failed to load our coffee selection. Please try refreshing the page.
            </AlertDescription>
          </Alert>
        ) : products?.length === 0 ? (
          <div className="text-center py-24 max-w-md mx-auto">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Coffee className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-serif text-2xl font-medium mb-2">Fresh out of beans</h3>
            <p className="text-muted-foreground">Our roasters are working hard on the next batch. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}
