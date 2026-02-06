import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetAllArticles } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BookOpen, AlertCircle, ArrowRight, MessageCircle } from 'lucide-react';
import { usePopup } from '../App';

export default function ArticlesPage() {
  const navigate = useNavigate();
  const { data: articles, isLoading, error } = useGetAllArticles();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { openPopup } = usePopup();

  // Get unique categories
  const categories = articles
    ? ['all', ...Array.from(new Set(articles.map((article) => article.category)))]
    : ['all'];

  // Filter articles by category
  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles?.filter((article) => article.category === selectedCategory);

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleArticleClick = (articleId: string) => {
    navigate({ to: '/articles/$articleId', params: { articleId } });
  };

  return (
    <div className="py-12 md:py-20">
      <div className="container">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Educational Articles
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of evidence-based educational content about medication safety, pharmacy awareness, and wellness practices.
          </p>
          <Alert className="max-w-3xl mx-auto border-health-accent/50 bg-health-accent/5">
            <AlertCircle className="h-4 w-4 text-health-accent" />
            <AlertDescription className="text-sm">
              <strong>Educational Content Only:</strong> These articles are for informational purposes and do not constitute medical advice. Always consult a healthcare professional for personalized guidance.
            </AlertDescription>
          </Alert>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="flex flex-wrap h-auto justify-center gap-2 bg-muted/50 p-2">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="capitalize data-[state=active]:bg-health-primary data-[state=active]:text-white"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Loading State */}
        {isLoading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load articles. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {/* Articles Grid */}
        {!isLoading && !error && filteredArticles && filteredArticles.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Card
                key={article.id.toString()}
                className="flex flex-col border-border/50 hover:border-health-primary/50 transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="inline-flex items-center rounded-full bg-health-primary/10 px-3 py-1 text-xs font-medium text-health-primary capitalize">
                      {article.category}
                    </span>
                  </div>
                  <CardTitle className="line-clamp-2">{article.title}</CardTitle>
                  <CardDescription className="text-xs">
                    By {article.author} • {formatDate(article.publicationDate)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                    {article.content.substring(0, 150)}...
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleArticleClick(article.id.toString())}
                  >
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && filteredArticles && filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Articles Found</h3>
            <p className="text-muted-foreground mb-6">
              {selectedCategory === 'all'
                ? 'No articles are available at this time. Check back soon for educational content on medication safety and health awareness.'
                : `No articles found in the "${selectedCategory}" category.`}
            </p>
            <Button onClick={openPopup} className="bg-health-primary hover:bg-health-primary/90">
              <MessageCircle className="mr-2 h-4 w-4" />
              Contact Us for Information
            </Button>
          </div>
        )}

        {/* CTA Section */}
        {!isLoading && !error && filteredArticles && filteredArticles.length > 0 && (
          <div className="mt-16 p-8 rounded-lg bg-gradient-to-br from-health-primary/5 to-health-secondary/5 border border-health-primary/20">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">Have Questions About These Topics?</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our team is here to provide additional educational resources and answer your questions about medication safety and pharmacy awareness.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <Button onClick={openPopup} size="lg" className="bg-health-primary hover:bg-health-primary/90">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Message Us Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
