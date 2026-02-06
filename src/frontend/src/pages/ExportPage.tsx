import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { Download, Server, Cloud, Globe, Package, FileArchive, Loader2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { downloadProjectZip } from '../lib/projectExportDownload';

export default function ExportPage() {
  const { actor, isFetching: isActorLoading } = useActor();
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  
  // Default project ID for this application
  const projectId = 'healthkart-main';

  const { data: exportInfo, isLoading } = useQuery({
    queryKey: ['exportInfo'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getExportInfo();
    },
    enabled: !!actor && !isActorLoading,
  });

  const handleDownloadZip = async () => {
    if (!actor) {
      setDownloadError('Backend connection not available. Please refresh the page and try again.');
      return;
    }

    setIsDownloading(true);
    setDownloadError(null);

    try {
      await downloadProjectZip(actor, projectId);
      // Success - no error to set
    } catch (error) {
      console.error('Download failed:', error);
      
      // Normalize error message to English string
      let errorMessage: string;
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      } else {
        errorMessage = 'An unexpected error occurred while downloading. Please try again.';
      }
      
      setDownloadError(errorMessage);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Export & Deploy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Download your complete project files and deploy to your preferred hosting platform.
          </p>
        </div>

        {/* Download All Files Section */}
        <Card className="mb-8 border-health-primary/30 bg-gradient-to-br from-health-primary/5 to-health-secondary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <FileArchive className="h-6 w-6 text-health-primary" />
              Download Complete Project
            </CardTitle>
            <CardDescription>
              Get all your project files in a single ZIP archive for easy deployment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              This ZIP file contains your complete project including frontend source code, backend Motoko files, 
              configuration files, and all necessary assets. Extract and deploy to any hosting platform.
            </p>
            
            {downloadError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{downloadError}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleDownloadZip}
              disabled={isDownloading || !actor}
              size="lg"
              className="w-full sm:w-auto bg-health-primary hover:bg-health-primary/90"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Preparing Download...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-5 w-5" />
                  Download All Files (ZIP)
                </>
              )}
            </Button>

            <div className="pt-4 border-t">
              <h4 className="font-semibold text-sm mb-2">What's included:</h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Complete frontend source code (React + TypeScript)</li>
                <li>Backend Motoko canister code</li>
                <li>Configuration files (package.json, vite.config.js, tailwind.config.js, etc.)</li>
                <li>All static assets and images</li>
                <li>Deployment instructions and documentation</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Deployment Information */}
        {isLoading ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-health-primary" />
              <p className="text-muted-foreground">Loading deployment information...</p>
            </CardContent>
          </Card>
        ) : exportInfo ? (
          <>
            {/* Deployment Instructions */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-health-primary" />
                  Deployment Instructions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exportInfo.deploymentInstructions}
                </p>
              </CardContent>
            </Card>

            {/* Supported Platforms */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Supported Platforms</CardTitle>
                <CardDescription>
                  Deploy your application to any of these platforms
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {exportInfo.supportedPlatforms.map((platform, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 rounded-lg border border-border/50 bg-muted/30"
                    >
                      {platform === 'Netlify' && <Cloud className="h-5 w-5 text-health-primary" />}
                      {platform === 'Vercel' && <Server className="h-5 w-5 text-health-primary" />}
                      {platform === 'Standard Web Servers' && <Globe className="h-5 w-5 text-health-primary" />}
                      <span className="font-medium">{platform}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Platform-Specific Guides */}
            <Card>
              <CardHeader>
                <CardTitle>Platform-Specific Deployment Guides</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="netlify" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="netlify">Netlify</TabsTrigger>
                    <TabsTrigger value="vercel">Vercel</TabsTrigger>
                    <TabsTrigger value="standard">Standard Server</TabsTrigger>
                  </TabsList>

                  <TabsContent value="netlify" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      <h3 className="font-semibold">Deploy to Netlify</h3>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Extract the downloaded ZIP file</li>
                        <li>Sign in to your Netlify account</li>
                        <li>Click "Add new site" → "Deploy manually"</li>
                        <li>Drag and drop the extracted frontend/dist folder</li>
                        <li>Configure environment variables if needed</li>
                        <li>Your site will be live in minutes!</li>
                      </ol>
                      <Alert>
                        <AlertDescription className="text-sm">
                          <strong>Build Command:</strong> <code className="bg-muted px-1 py-0.5 rounded">npm run build</code><br />
                          <strong>Publish Directory:</strong> <code className="bg-muted px-1 py-0.5 rounded">frontend/dist</code>
                        </AlertDescription>
                      </Alert>
                    </div>
                  </TabsContent>

                  <TabsContent value="vercel" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      <h3 className="font-semibold">Deploy to Vercel</h3>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Extract the downloaded ZIP file</li>
                        <li>Sign in to your Vercel account</li>
                        <li>Click "Add New" → "Project"</li>
                        <li>Import your project from Git or upload directly</li>
                        <li>Vercel will auto-detect the framework settings</li>
                        <li>Configure environment variables</li>
                        <li>Click "Deploy"</li>
                      </ol>
                      <Alert>
                        <AlertDescription className="text-sm">
                          <strong>Framework Preset:</strong> Vite<br />
                          <strong>Build Command:</strong> <code className="bg-muted px-1 py-0.5 rounded">npm run build</code><br />
                          <strong>Output Directory:</strong> <code className="bg-muted px-1 py-0.5 rounded">frontend/dist</code>
                        </AlertDescription>
                      </Alert>
                    </div>
                  </TabsContent>

                  <TabsContent value="standard" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      <h3 className="font-semibold">Deploy to Standard Web Server</h3>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Extract the downloaded ZIP file</li>
                        <li>Navigate to the frontend directory</li>
                        <li>Run <code className="bg-muted px-1 py-0.5 rounded">npm install</code></li>
                        <li>Run <code className="bg-muted px-1 py-0.5 rounded">npm run build</code></li>
                        <li>Upload the contents of the <code className="bg-muted px-1 py-0.5 rounded">dist</code> folder to your web server</li>
                        <li>Configure your web server to serve the index.html for all routes</li>
                      </ol>
                      <Alert>
                        <AlertDescription className="text-sm">
                          <strong>Note:</strong> Ensure your web server is configured to handle client-side routing 
                          by redirecting all requests to index.html. For Apache, use .htaccess; for Nginx, configure 
                          try_files directive.
                        </AlertDescription>
                      </Alert>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Required Files */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Configuration Files</CardTitle>
                <CardDescription>
                  Essential configuration files included in your export
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  {exportInfo.configurationFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 rounded bg-muted/30 text-sm"
                    >
                      <Package className="h-4 w-4 text-health-primary" />
                      <code className="font-mono">{file}</code>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Additional Resources */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Additional Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Documentation</h4>
                    <p className="text-muted-foreground">
                      Refer to the README.md file in your downloaded project for detailed setup and deployment instructions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Environment Variables</h4>
                    <p className="text-muted-foreground">
                      Make sure to configure any required environment variables in your hosting platform's settings.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Support</h4>
                    <p className="text-muted-foreground">
                      If you encounter any issues during deployment, check the platform-specific documentation or contact support.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Unable to load deployment information. Please try again later.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
