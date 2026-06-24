'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createDocument } from '@/lib/storage';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

export default function PastePage() {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!content.trim()) {
      setError('Please paste some content');
      return;
    }

    if (!title.trim()) {
      setError('Please enter a title');
      return;
    }

    setIsLoading(true);

    try {
      const isMarkdown = content.includes('#') || content.includes('```') ||
        content.includes('*') || content.includes('-') ||
        content.includes('**') || content.includes('__');

      const document = createDocument(
        content,
        title,
        isMarkdown ? 'markdown' : 'text'
      );

      setTimeout(() => {
        router.push(`/docs/${document.id}`);
      }, 500);
    } catch (err) {
      setError('Failed to create document. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black mb-2">Paste Content</h1>
          <p className="text-lg text-gray-600">
            Paste markdown or text directly and we&apos;ll instantly transform it into a beautiful website.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-900">Error</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Document Title</CardTitle>
              <CardDescription>Give your document a memorable name</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="e.g., My Project README, Blog Post, etc."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isLoading}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Content</CardTitle>
              <CardDescription>
                Paste markdown or plain text. Markdown is auto-detected.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Paste your markdown or text content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isLoading}
                className="min-h-96"
              />
              <p className="text-xs text-gray-500 mt-2">
                {content.length} characters
              </p>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button type="submit" size="lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Document'
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setContent('');
                setTitle('');
              }}
              disabled={isLoading}
            >
              Clear
            </Button>
          </div>
        </form>

        {/* Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-base">Tips for Best Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-gray-600">
            <p>• Use markdown formatting for headings (#, ##, ###)</p>
            <p>• Wrap code in triple backticks (```)</p>
            <p>• Use **bold** and *italic* for emphasis</p>
            <p>• Create lists with - or * for bullets</p>
            <p>• Add images with ![alt](url)</p>
            <p>• Plain text will be formatted automatically</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
