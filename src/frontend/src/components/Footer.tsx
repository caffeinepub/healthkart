import { Link } from '@tanstack/react-router';
import { Heart, Phone } from 'lucide-react';
import { SiWhatsapp, SiTelegram } from 'react-icons/si';
import { Button } from '@/components/ui/button';

const CONTACT_PHONE = '+1 (332) 400-6582';
const WHATSAPP_NUMBER = '13324006582';
const TELEGRAM_LINK = 'https://t.me/pharmacyexpress1';

export default function Footer() {
  const handleCallNow = () => {
    window.location.href = `tel:${CONTACT_PHONE}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  const handleTelegram = () => {
    window.open(TELEGRAM_LINK, '_blank');
  };

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Heart className="h-5 w-5 text-health-primary" fill="currentColor" />
              <span className="text-lg font-bold text-health-primary">Healthkart</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Educational health information for safe medication awareness and healthcare education.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-health-primary transition-colors">
                Home
              </Link>
              <Link to="/articles" className="text-sm text-muted-foreground hover:text-health-primary transition-colors">
                Articles
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-health-primary transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-health-primary transition-colors">
                Contact
              </Link>
              <Link to="/export" className="text-sm text-muted-foreground hover:text-health-primary transition-colors">
                Export
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Legal & Compliance</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-health-primary transition-colors">
                Privacy & Compliance
              </Link>
            </nav>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-health-primary" />
                <span className="font-medium">{CONTACT_PHONE}</span>
              </div>
              <div className="flex flex-col gap-2 pt-2">
                <Button
                  onClick={handleCallNow}
                  size="sm"
                  className="w-full bg-health-primary hover:bg-health-primary/90"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
                <Button
                  onClick={handleWhatsApp}
                  size="sm"
                  variant="outline"
                  className="w-full border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
                >
                  <SiWhatsapp className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
                <Button
                  onClick={handleTelegram}
                  size="sm"
                  variant="outline"
                  className="w-full border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950"
                >
                  <SiTelegram className="mr-2 h-4 w-4" />
                  Telegram
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026. Built with <Heart className="inline h-3 w-3 text-health-accent" fill="currentColor" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-health-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            This website provides educational information only and is not a substitute for professional medical advice, diagnosis, or treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
