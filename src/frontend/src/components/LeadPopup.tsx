import { useState, useEffect } from 'react';
import { useSubmitContact } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Phone, MessageCircle, CheckCircle2, X, AlertTriangle } from 'lucide-react';
import { SiWhatsapp, SiTelegram } from 'react-icons/si';

const CONTACT_PHONE = '+1 (332) 400-6582';
const WHATSAPP_NUMBER = '13324006582';
const TELEGRAM_LINK = 'https://t.me/pharmacyexpress1';

interface LeadPopupProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function LeadPopup({ isOpen, setIsOpen }: LeadPopupProps) {
  const [hasShownAuto, setHasShownAuto] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sheetsWarning, setSheetsWarning] = useState(false);
  const submitContact = useSubmitContact();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    zipCode: '',
    topicOfInterest: '',
  });

  // Show popup after 5 seconds on first load (auto-show)
  useEffect(() => {
    if (!hasShownAuto) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        setHasShownAuto(true);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [hasShownAuto, setIsOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.zipCode || !formData.topicOfInterest) {
      return;
    }

    try {
      const result = await submitContact.mutateAsync(formData);
      setIsSubmitted(true);
      
      // Check if Sheets sync failed
      if (!result.sheetsSuccess) {
        setSheetsWarning(true);
      }
    } catch (error) {
      console.error('Failed to submit form:', error);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset form after closing
    setTimeout(() => {
      setIsSubmitted(false);
      setSheetsWarning(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        zipCode: '',
        topicOfInterest: '',
      });
    }, 300);
  };

  const handleCallNow = () => {
    window.location.href = `tel:${CONTACT_PHONE}`;
  };

  const handleText = () => {
    window.location.href = `sms:${CONTACT_PHONE}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  const handleTelegram = () => {
    window.open(TELEGRAM_LINK, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px]">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Get Health Education Resources</DialogTitle>
              <DialogDescription>
                Fill out the form below to receive educational information about medication safety and healthcare awareness.
              </DialogDescription>
              <div className="flex items-center justify-center gap-2 pt-2 text-sm font-medium text-health-primary">
                <Phone className="h-4 w-4" />
                <span>Call us: {CONTACT_PHONE}</span>
              </div>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="popup-name">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="popup-name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="popup-email">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="popup-email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="popup-phone">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="popup-phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="popup-zipCode">
                    Zip Code <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="popup-zipCode"
                    placeholder="12345"
                    value={formData.zipCode}
                    onChange={(e) => handleChange('zipCode', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="popup-topicOfInterest">
                  Topic of Interest <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.topicOfInterest}
                  onValueChange={(value) => handleChange('topicOfInterest', value)}
                >
                  <SelectTrigger id="popup-topicOfInterest">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medication-safety">Medication Safety</SelectItem>
                    <SelectItem value="pharmacy-awareness">Pharmacy Awareness</SelectItem>
                    <SelectItem value="dosage-awareness">Dosage Awareness</SelectItem>
                    <SelectItem value="otc-medications">Over-the-Counter Medications</SelectItem>
                    <SelectItem value="general-health">General Health Education</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="submit"
                  className="flex-1 bg-health-primary hover:bg-health-primary/90"
                  disabled={submitContact.isPending}
                >
                  {submitContact.isPending ? 'Submitting...' : 'Get Information'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="space-y-6 py-4">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="rounded-full bg-health-primary/10 p-4">
                <CheckCircle2 className="h-12 w-12 text-health-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Thank You!</h3>
                <p className="text-muted-foreground">
                  We've received your information and will be in touch soon.
                </p>
              </div>
            </div>

            {sheetsWarning && (
              <Alert className="border-amber-500/50 bg-amber-500/5">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-sm text-amber-900 dark:text-amber-200">
                  <strong>Note:</strong> Your submission was saved successfully, but our automatic sheet synchronization is currently experiencing issues. We have your information and will contact you soon.
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-3">
              <p className="text-center text-sm font-medium text-muted-foreground">
                Or reach out to us directly:
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handleCallNow}
                  variant="outline"
                  className="w-full"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
                <Button
                  onClick={handleText}
                  variant="outline"
                  className="w-full"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Text
                </Button>
                <Button
                  onClick={handleWhatsApp}
                  variant="outline"
                  className="w-full"
                >
                  <SiWhatsapp className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
                <Button
                  onClick={handleTelegram}
                  variant="outline"
                  className="w-full"
                >
                  <SiTelegram className="mr-2 h-4 w-4" />
                  Telegram
                </Button>
              </div>
            </div>

            <Button
              onClick={handleClose}
              variant="ghost"
              className="w-full"
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
