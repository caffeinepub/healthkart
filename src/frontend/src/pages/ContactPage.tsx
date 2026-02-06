import { useState } from 'react';
import { useSubmitContact } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Mail, Phone, Send, AlertCircle, AlertTriangle } from 'lucide-react';

const CONTACT_PHONE = '+1 (332) 400-6582';

export default function ContactPage() {
  const submitContact = useSubmitContact();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    zipCode: '',
    topicOfInterest: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.zipCode || !formData.topicOfInterest) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const result = await submitContact.mutateAsync(formData);
      
      // Check if submission was saved locally but Sheets sync failed
      if (result.sheetsSuccess) {
        toast.success('Thank you! Your message has been received.');
      } else {
        // Show success for local save but warning about Sheets sync
        toast.success('Thank you! Your message has been received.', {
          description: 'Note: We received your submission, but our sheet synchronization is currently experiencing issues. Your information has been saved and we will contact you soon.',
          duration: 6000,
        });
        toast.warning('Sheet sync temporarily unavailable', {
          description: 'Your submission was saved successfully, but automatic sheet updates are currently failing. Our team has been notified.',
          duration: 5000,
        });
      }
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        zipCode: '',
        topicOfInterest: '',
      });
    } catch (error) {
      toast.error('Failed to submit form. Please try again or call us directly.');
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about our educational resources? We'd love to hear from you. Fill out the form below and we'll get back to you soon.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-health-primary" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  info@healthed.example
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-health-primary" />
                  Phone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {CONTACT_PHONE}
                </p>
              </CardContent>
            </Card>

            <Alert className="border-health-accent/50 bg-health-accent/5">
              <AlertCircle className="h-4 w-4 text-health-accent" />
              <AlertDescription className="text-sm">
                <strong>Privacy Notice:</strong> We only collect general contact information. No medical or sensitive health data is collected through this form.
              </AlertDescription>
            </Alert>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll respond as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email Address <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="zipCode">
                        Zip Code <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="zipCode"
                        placeholder="12345"
                        value={formData.zipCode}
                        onChange={(e) => handleChange('zipCode', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="topicOfInterest">
                      Topic of Interest <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.topicOfInterest}
                      onValueChange={(value) => handleChange('topicOfInterest', value)}
                    >
                      <SelectTrigger id="topicOfInterest">
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="medication-safety">Medication Safety</SelectItem>
                        <SelectItem value="dosage-awareness">Dosage Awareness</SelectItem>
                        <SelectItem value="otc-medications">Over-the-Counter Medications</SelectItem>
                        <SelectItem value="general-health">General Health Education</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-health-primary hover:bg-health-primary/90"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? (
                      <>Sending...</>
                    ) : (
                      <>
                        Send Message <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
