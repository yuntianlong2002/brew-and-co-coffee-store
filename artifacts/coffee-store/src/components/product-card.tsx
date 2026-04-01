import { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Globe2, Weight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const roastColor = {
    light: "bg-[#d4b595] text-[#4a3525]",
    medium: "bg-[#8b5a2b] text-[#f5ebd9]",
    dark: "bg-[#3e2723] text-[#d4b595]",
  }[product.roastLevel] || "bg-muted text-muted-foreground";

  return (
    <div className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-square w-full bg-muted overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#5c4033] to-[#3e2723] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
            <div className="font-serif text-white/30 text-4xl italic font-bold">B</div>
          </div>
        )}
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge variant="outline" className={`border-none uppercase tracking-widest text-[10px] font-bold ${roastColor}`}>
            {product.roastLevel} Roast
          </Badge>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2 gap-4">
          <h3 className="font-serif text-2xl font-medium leading-tight text-foreground line-clamp-2">
            {product.name}
          </h3>
          <span className="font-medium text-lg whitespace-nowrap text-primary">
            ${product.price.toFixed(2)}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 font-medium tracking-wide">
          <span className="flex items-center gap-1.5 uppercase">
            <Globe2 className="w-3.5 h-3.5" />
            {product.origin}
          </span>
          <span className="flex items-center gap-1.5 uppercase">
            <Weight className="w-3.5 h-3.5" />
            {product.weightGrams}g
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 line-clamp-3 leading-relaxed flex-1">
          {product.description}
        </p>
        
        <Button 
          onClick={() => addToCart(product)}
          className="w-full font-serif text-base h-12 bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors group-hover:shadow-md group-hover:shadow-primary/10"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
