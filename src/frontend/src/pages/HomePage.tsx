import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BookOpen, Shield, Users, ArrowRight, AlertCircle, MessageCircle } from 'lucide-react';
import { usePopup } from '../App';

export default function HomePage() {
  const { openPopup } = usePopup();

  const features = [
    {
      icon: <BookOpen className="h-10 w-10 text-health-primary" />,
      title: 'Educational Resources',
      description: 'Access comprehensive articles about medication safety, dosage awareness, and over-the-counter best practices.',
      image: '/assets/generated/education-icon-transparent.dim_200x200.png',
    },
    {
      icon: <Shield className="h-10 w-10 text-health-primary" />,
      title: 'Safe Medication Practices',
      description: 'Learn about proper medication storage, usage guidelines, and safety precautions for you and your family.',
      image: '/assets/generated/medication-safety-icon-transparent.dim_200x200.png',
    },
    {
      icon: <Users className="h-10 w-10 text-health-primary" />,
      title: 'Community Education',
      description: 'Join our mission to promote health literacy and empower individuals with knowledge for better health decisions.',
      image: '/assets/generated/about-icon-transparent.dim_200x200.png',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5 py-20 md:py-32">
        <div className="container relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Your Trusted Source for{' '}
                <span className="text-health-primary">Health Education</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Empowering you with evidence-based educational content about safe medication practices and healthcare awareness.
              </p>
              <Alert className="border-health-accent/50 bg-health-accent/5">
                <AlertCircle className="h-4 w-4 text-health-accent" />
                <AlertDescription className="text-sm">
                  <strong>Important:</strong> This website provides educational information only. Always consult with a qualified healthcare professional for medical advice, diagnosis, or treatment.
                </AlertDescription>
              </Alert>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-health-primary hover:bg-health-primary/90">
                  <Link to="/articles">
                    Explore Articles <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button onClick={openPopup} variant="outline" size="lg">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Message Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-health-education.dim_1200x600.jpg"
                alt="Health education and medication safety"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What We Offer
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive educational resources designed to help you make informed decisions about your health and wellness.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 hover:border-health-primary/50 transition-colors">
                <CardHeader>
                  <div className="mb-4 flex justify-center">
                    <img src={feature.image} alt={feature.title} className="h-20 w-20" />
                  </div>
                  <CardTitle className="text-center">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safe Medication Practices Section */}
      <section className="bg-muted/30 py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Safe Medication Practices
              </h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-health-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Read Labels Carefully</h3>
                    <p className="text-muted-foreground">Always read medication labels and follow dosage instructions precisely.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-health-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Store Medications Properly</h3>
                    <p className="text-muted-foreground">Keep medications in a cool, dry place away from children and pets.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-health-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Know Your Medications</h3>
                    <p className="text-muted-foreground">Understand what each medication is for and potential side effects.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-6 w-6 rounded-full bg-health-primary/10 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-health-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Consult Healthcare Professionals</h3>
                    <p className="text-muted-foreground">Always seek professional medical advice before starting or stopping any medication.</p>
                  </div>
                </div>
              </div>
              <Button onClick={openPopup} size="lg" className="bg-health-primary hover:bg-health-primary/90">
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact Us for More Info
              </Button>
            </div>
            <div>
              <img
                src="/assets/generated/medication-safety-icon-transparent.dim_200x200.png"
                alt="Medication safety"
                className="mx-auto w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Card className="border-health-primary/20 bg-gradient-to-br from-health-primary/5 to-health-secondary/5">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl sm:text-4xl">
                Have Questions?
              </CardTitle>
              <CardDescription className="text-lg">
                We're here to provide educational resources and information. Reach out to learn more about our mission.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-3 justify-center pb-8">
              <Button asChild size="lg" className="bg-health-primary hover:bg-health-primary/90">
                <Link to="/contact">
                  Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button onClick={openPopup} variant="outline" size="lg">
                <MessageCircle className="mr-2 h-4 w-4" />
                Message Us Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
