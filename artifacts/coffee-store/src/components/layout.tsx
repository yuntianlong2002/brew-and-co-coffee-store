import { Link } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { ShoppingBag } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const { itemCount, setIsCartOpen } = useCart();

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold italic group-hover:scale-105 transition-transform">
              B
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-primary">Brew & Co.</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Shop Beans
            </Link>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="border-t border-border bg-card py-12 text-card-foreground">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary font-serif font-bold italic text-xs">
                B
              </div>
              <span className="font-serif text-xl font-semibold tracking-tight text-primary">Brew & Co.</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Curating exceptional coffee experiences for home baristas and enthusiasts alike.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">All Coffee</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Single Origin</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Blends</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Roastery</h4>
            <p className="text-muted-foreground text-sm mb-2">123 Coffee Lane</p>
            <p className="text-muted-foreground text-sm mb-4">Portland, OR 97204</p>
            <p className="text-sm text-primary font-medium hover:underline cursor-pointer">hello@brewandco.com</p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border/50 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Brew & Co. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
