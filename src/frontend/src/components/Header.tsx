import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Heart, Phone } from 'lucide-react';
import { useState } from 'react';

const CONTACT_PHONE = '+1 (332) 400-6582';

export default function Header() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Articles', path: '/articles' },
    { label: 'Contact', path: '/contact' },
    { label: 'About', path: '/about' },
    { label: 'Privacy', path: '/privacy' },
    { label: 'Export', path: '/export' },
  ];

  const handleNavigation = (path: string) => {
    navigate({ to: path });
    setIsOpen(false);
  };

  const handleCallNow = () => {
    window.location.href = `tel:${CONTACT_PHONE}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Heart className="h-6 w-6 text-health-primary" fill="currentColor" />
          <span className="text-xl font-bold text-health-primary">Healthkart</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-health-primary"
              activeProps={{ className: 'text-health-primary' }}
            >
              {item.label}
            </Link>
          ))}
          <Button
            onClick={handleCallNow}
            size="sm"
            className="bg-health-primary hover:bg-health-primary/90"
          >
            <Phone className="mr-2 h-4 w-4" />
            {CONTACT_PHONE}
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            onClick={handleCallNow}
            size="sm"
            variant="outline"
            className="border-health-primary text-health-primary"
          >
            <Phone className="h-4 w-4" />
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[240px] sm:w-[300px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavigation(item.path)}
                    className="text-left text-base font-medium text-foreground/80 transition-colors hover:text-health-primary"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-4 border-t">
                  <Button
                    onClick={handleCallNow}
                    className="w-full bg-health-primary hover:bg-health-primary/90"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Button>
                  <p className="text-xs text-center mt-2 text-muted-foreground">
                    {CONTACT_PHONE}
                  </p>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
