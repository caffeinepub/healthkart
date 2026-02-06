import { useParams, Link } from '@tanstack/react-router';
import { useGetArticleById } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Calendar, User, Tag, AlertCircle, MessageCircle, Phone } from 'lucide-react';
import { SiWhatsapp, SiTelegram } from 'react-icons/si';
import { usePopup } from '../App';

const CONTACT_PHONE = '+1 (332) 400-6582';
const WHATSAPP_NUMBER = '13324006582';
const TELEGRAM_LINK = 'https://t.me/pharmacyexpress1';

export default function ArticleDetailPage() {
  const { articleId } = useParams({ from: '/articles/$articleId' });
  const { data: article, isLoading, error } = useGetArticleById(BigInt(articleId));
  const { openPopup } = usePopup();

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleCallNow = () => {
    window.location.href = `tel:${CONTACT_PHONE}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  const handleTelegram = () => {
    window.open(TELEGRAM_LINK, '_blank');
  };

  if (isLoading) {
    return (
      <div className="py-12 md:py-20">
        <div className="container max-w-4xl">
          <Skeleton className="h-10 w-32 mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="py-12 md:py-20">
        <div className="container max-w-4xl">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/articles">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Articles
            </Link>
          </Button>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Article not found or failed to load. Please try again later.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-4xl">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-8">
          <Link to="/articles">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Articles
          </Link>
        </Button>

        {/* Disclaimer */}
        <Alert className="mb-8 border-health-accent/50 bg-health-accent/5">
          <AlertCircle className="h-4 w-4 text-health-accent" />
          <AlertDescription className="text-sm">
            <strong>Educational Content:</strong> This article is for informational purposes only and does not constitute medical advice. Always consult with a qualified healthcare professional for medical guidance.
          </AlertDescription>
        </Alert>

        {/* Article Header */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-health-primary/10 px-3 py-1 text-sm font-medium text-health-primary capitalize">
              <Tag className="mr-1 h-3 w-3" />
              {article.category}
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(article.publicationDate)}</span>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <Card>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none pt-6">
            <div className="whitespace-pre-wrap text-foreground leading-relaxed">
              {article.content}
            </div>
          </CardContent>
        </Card>

        {/* Contact CTA Section */}
        <div className="mt-12 p-8 rounded-lg bg-gradient-to-br from-health-primary/5 to-health-secondary/5 border border-health-primary/20">
          <div className="text-center space-y-4 mb-6">
            <h3 className="text-2xl font-bold">Questions About This Topic?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              If you have questions about medication safety, pharmacy awareness, or would like to learn more about our educational resources, we're here to help. Contact us through any of the channels below.
            </p>
          </div>
          
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
            <Button onClick={openPopup} size="lg" className="bg-health-primary hover:bg-health-primary/90">
              <MessageCircle className="mr-2 h-5 w-5" />
              Message Us
            </Button>
            <Button onClick={handleCallNow} variant="outline" size="lg" className="border-health-primary text-health-primary hover:bg-health-primary/5">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button onClick={handleWhatsApp} variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-950">
              <SiWhatsapp className="mr-2 h-5 w-5" />
              WhatsApp
            </Button>
            <Button onClick={handleTelegram} variant="outline" size="lg" className="border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950">
              <SiTelegram className="mr-2 h-5 w-5" />
              Telegram
            </Button>
          </div>
        </div>

        {/* Additional CTA */}
        <div className="mt-8 p-6 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">Want More Educational Content?</h3>
              <p className="text-sm text-muted-foreground">
                Explore our full library of articles on medication safety and health education.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/articles">View All Articles</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
