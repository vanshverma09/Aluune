import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';
import { CartDrawer } from './CartDrawer';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { name: 'Shop', href: '/shop' },
  { name: 'Ingredients', href: '/ingredients' },
  { name: 'Blog', href: '/blog' },
  { name: 'Rewards', href: '/rewards' },
  { name: 'About', href: '/about' },
  { name: 'Need Help?', href: '/contact' },
];

type HeaderVariant = 'default' | 'overlay';

export function Header({ variant = 'default' }: { variant?: HeaderVariant }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { itemCount, setIsOpen: setCartOpen } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  const headerClassName =
    variant === 'overlay'
      ? 'absolute top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-border/30'
      : 'sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50';

  return (
    <>
      <header className={headerClassName}>
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <span className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
                aluune
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-2 md:gap-4">
              <ThemeToggle />
              <Link
                to="/wishlist"
                className="p-2 hover:bg-muted rounded-full transition-colors relative hidden sm:flex"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-coral text-coral-foreground text-[10px] rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setCartOpen(true)}
                className="p-2 hover:bg-muted rounded-full transition-colors relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-coral text-coral-foreground text-[10px] rounded-full flex items-center justify-center font-medium">
                    {itemCount}
                  </span>
                )}
              </button>
              <Link
                to="/account"
                className="p-2 hover:bg-muted rounded-full transition-colors hidden sm:flex"
              >
                <User className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-background z-50 shadow-large"
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-serif text-xl">Menu</h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-muted rounded-full"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-lg font-medium hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border mt-4 space-y-1">
                  <Link
                    to="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-3 text-lg font-medium hover:text-primary transition-colors"
                  >
                    <User className="h-5 w-5" />
                    My Account
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-3 text-lg font-medium hover:text-primary transition-colors"
                  >
                    <Heart className="h-5 w-5" />
                    Wishlist ({wishlistCount})
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CartDrawer />
    </>
  );
}
