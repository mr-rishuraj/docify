'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createDocument } from '@/lib/storage';
import { fetchGitHubReadme } from '@/lib/utils';
import { AlertCircle, CheckCircle, Loader, Code } from 'lucide-react';

export default function GitHubPage() {
  const [repoUrl, setRepoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!repoUrl.trim()) {
      setError('Please enter a GitHub repository URL');
      return;
    }

    setIsLoading(true);

    try {
      const { content, url } = await fetchGitHubReadme(repoUrl);
      const match = repoUrl.match(/github\.com\/([^\s/]+)\/([^\s/]+)/);
      const title = match ? `${match[2]} README` : 'GitHub README';

      const document = createDocument(content, title, 'github', url);

      setTimeout(() => {
        router.push(`/docs/${document.id}`);
      }, 500);
    } catch (err) {
      setError(
        'Failed to fetch README. Make sure the repository URL is correct and public.'
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">GitHub Import</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Paste a GitHub repository URL to fetch and render the README beautifully.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-900 dark:text-red-100">Error</p>
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                Repository URL
              </CardTitle>
              <CardDescription>
                Enter the full GitHub repository URL
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="https://github.com/username/repository"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                disabled={isLoading}
              />
            </CardContent>
          </Card>

          <Button type="submit" size="lg" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader className="w-4 h-4 mr-2 animate-spin" />
                Fetching README...
              </>
            ) : (
              <>
                <Code className="w-4 h-4 mr-2" />
                Import README
              </>
            )}
          </Button>
        </form>

        {/* Examples */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-base">Example URLs</CardTitle>
            <CardDescription>Try one of these popular repositories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="space-y-1">
              <p className="font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-2 rounded">
                https://github.com/vercel/next.js
              </p>
              <p className="font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-2 rounded">
                https://github.com/facebook/react
              </p>
              <p className="font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-2 rounded">
                https://github.com/nodejs/node
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-base">What You Get</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>✓ Beautiful rendering of GitHub-flavored markdown</p>
            <p>✓ Syntax highlighting for code blocks</p>
            <p>✓ Auto-generated table of contents from headings</p>
            <p>✓ Reading time estimation</p>
            <p>✓ Shareable link for your document</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
