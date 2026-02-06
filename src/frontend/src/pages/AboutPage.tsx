import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Heart, Target, Users, BookOpen, Shield, AlertCircle } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <BookOpen className="h-8 w-8 text-health-primary" />,
      title: 'Education First',
      description: 'We believe in empowering individuals through accessible, evidence-based health education.',
    },
    {
      icon: <Shield className="h-8 w-8 text-health-primary" />,
      title: 'Safety & Awareness',
      description: 'Promoting safe medication practices and healthcare awareness is at the core of our mission.',
    },
    {
      icon: <Users className="h-8 w-8 text-health-primary" />,
      title: 'Community Focus',
      description: 'Building a community of informed individuals who can make better health decisions.',
    },
  ];

  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            About Healthkart
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted source for educational health information and medication safety awareness.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-12 border-health-primary/20 bg-gradient-to-br from-health-primary/5 to-health-secondary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Target className="h-6 w-6 text-health-primary" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Healthkart is dedicated to providing accessible, evidence-based educational content about medication safety, healthcare awareness, and general wellness practices. Our mission is to empower individuals with the knowledge they need to make informed decisions about their health and well-being.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We focus on creating comprehensive educational resources that cover safe medication practices, dosage awareness, over-the-counter medication best practices, and general health education. All our content is designed to be informative, accessible, and compliant with healthcare advertising standards.
            </p>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <Alert className="mb-12 border-health-accent/50 bg-health-accent/5">
          <AlertCircle className="h-4 w-4 text-health-accent" />
          <AlertDescription>
            <strong>Important Notice:</strong> Healthkart provides educational information only. Our content is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
          </AlertDescription>
        </Alert>

        {/* Values */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">
            Our Values
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => (
              <Card key={index} className="border-border/50">
                <CardHeader>
                  <div className="mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <CardTitle className="text-center text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* What We Do */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">What We Do</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-health-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Educational Content Creation</h3>
                  <p className="text-sm text-muted-foreground">
                    We develop comprehensive articles and resources about medication safety, dosage awareness, and healthcare best practices.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-health-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Health Literacy Promotion</h3>
                  <p className="text-sm text-muted-foreground">
                    We work to improve health literacy by making complex medical information accessible and understandable.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-health-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Community Engagement</h3>
                  <p className="text-sm text-muted-foreground">
                    We engage with our community to understand their educational needs and provide relevant, helpful information.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-health-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Compliance & Safety</h3>
                  <p className="text-sm text-muted-foreground">
                    We ensure all our content meets healthcare advertising standards and promotes safe, responsible health practices.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <Card className="border-muted">
          <CardHeader>
            <CardTitle className="text-xl">Educational Purpose</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              Healthkart is an educational platform designed to provide general information about health, wellness, and medication safety. Our content is created for awareness and educational purposes only.
            </p>
            <p>
              We do not provide medical advice, diagnosis, or treatment recommendations. We do not collect sensitive medical information or personal health data. All information on this website should be used to supplement, not replace, the relationship between you and your healthcare providers.
            </p>
            <p>
              If you have specific medical questions or concerns, please consult with a qualified healthcare professional who can provide personalized advice based on your individual circumstances.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
