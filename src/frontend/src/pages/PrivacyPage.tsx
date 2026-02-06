import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, CheckCircle2 } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Privacy & Compliance
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy is important to us. Learn about our data practices and compliance with healthcare advertising standards.
          </p>
        </div>

        {/* Key Points */}
        <Alert className="mb-8 border-health-primary/20 bg-health-primary/5">
          <Shield className="h-4 w-4 text-health-primary" />
          <AlertDescription>
            <strong>Privacy Commitment:</strong> We do not collect sensitive medical information or personal health data. Only general contact information is collected through our contact form.
          </AlertDescription>
        </Alert>

        {/* Privacy Policy */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Information We Collect</h3>
              <p className="mb-3">
                When you use our contact form, we collect only the following general information:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-health-primary flex-shrink-0 mt-0.5" />
                  <span>Name</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-health-primary flex-shrink-0 mt-0.5" />
                  <span>Email address</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-health-primary flex-shrink-0 mt-0.5" />
                  <span>Phone number</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-health-primary flex-shrink-0 mt-0.5" />
                  <span>Zip code</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-health-primary flex-shrink-0 mt-0.5" />
                  <span>Topic of interest (general category)</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">What We Do NOT Collect</h3>
              <p className="mb-3">
                We are committed to protecting your privacy. We do NOT collect:
              </p>
              <ul className="space-y-2 ml-6 list-disc">
                <li>Medical history or health records</li>
                <li>Prescription information</li>
                <li>Diagnosis or treatment information</li>
                <li>Insurance information</li>
                <li>Social Security numbers</li>
                <li>Any other sensitive personal health information (PHI)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">How We Use Your Information</h3>
              <p>
                The general contact information we collect is used solely to:
              </p>
              <ul className="space-y-2 ml-6 list-disc mt-2">
                <li>Respond to your inquiries</li>
                <li>Provide educational resources and information</li>
                <li>Improve our website and services</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Data Security</h3>
              <p>
                We implement appropriate technical and organizational measures to protect the general contact information we collect against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Third-Party Sharing</h3>
              <p>
                We do not sell, trade, or otherwise transfer your contact information to third parties. Your information is kept confidential and used only for the purposes stated in this privacy policy.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Google Ads Compliance */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Google Ads Healthcare Compliance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Educational Content Only</h3>
              <p>
                This website is designed to comply with Google Ads Healthcare advertising policies. All content on this website is:
              </p>
              <ul className="space-y-2 ml-6 list-disc mt-2">
                <li>Educational and informational in nature</li>
                <li>Not intended as medical advice, diagnosis, or treatment</li>
                <li>Non-prescriptive and awareness-focused</li>
                <li>Compliant with healthcare advertising standards</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No Medical Services</h3>
              <p>
                We do not:
              </p>
              <ul className="space-y-2 ml-6 list-disc mt-2">
                <li>Provide medical consultations or diagnoses</li>
                <li>Prescribe medications or treatments</li>
                <li>Offer telemedicine or healthcare services</li>
                <li>Make treatment claims or guarantees</li>
                <li>Collect or process sensitive medical data</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Professional Medical Advice</h3>
              <p>
                We strongly encourage all visitors to consult with qualified healthcare professionals for any medical questions, concerns, or decisions. The information on this website should supplement, not replace, professional medical advice.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimers */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Important Disclaimers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Medical Disclaimer</h3>
              <p>
                The content on this website is for educational and informational purposes only and is not intended as medical advice. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No Doctor-Patient Relationship</h3>
              <p>
                Use of this website does not create a doctor-patient relationship. The information provided is general in nature and should not be relied upon as a substitute for professional medical advice, diagnosis, or treatment.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Emergency Situations</h3>
              <p>
                If you are experiencing a medical emergency, call 911 or your local emergency number immediately. Do not rely on information from this website in emergency situations.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            If you have questions about this privacy policy or our compliance practices, please contact us through our contact form.
          </p>
          <p className="mt-2">
            Last updated: January 25, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
