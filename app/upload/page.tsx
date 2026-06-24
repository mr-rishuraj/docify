'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createDocument } from '@/lib/storage';
import { Upload, AlertCircle, CheckCircle, Loader } from 'lucide-react';

export default function UploadPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFile = async (file: File) => {
    setError(null);
    setSuccess(false);

    if (!file.name.match(/\.(md|markdown|txt)$/i)) {
      setError('Please upload a .md, .markdown, or .txt file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setIsLoading(true);

    try {
      const content = await file.text();
      const title = file.name.replace(/\.(md|markdown|txt)$/i, '');
      const contentType = file.name.endsWith('.txt') ? 'text' : 'markdown';

      const document = createDocument(content, title, contentType);
      setSuccess(true);

      setTimeout(() => {
        router.push(`/docs/${document.id}`);
      }, 1000);
    } catch (err) {
      setError('Failed to read file. Please try again.');
      setIsLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  return (
    <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">Upload Document</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Upload a markdown or text file to instantly transform it into a beautiful website.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Choose a File</CardTitle>
            <CardDescription>Supports .md, .markdown, and .txt files (up to 5MB)</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                isDragging
                  ? 'border-black dark:border-white bg-gray-50 dark:bg-slate-800'
                  : 'border-gray-300 dark:border-slate-700 hover:border-gray-400 dark:hover:border-slate-600'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                accept=".md,.markdown,.txt"
                className="hidden"
                disabled={isLoading}
              />

              <Upload className="w-12 h-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
              <p className="text-lg font-semibold text-black dark:text-white mb-2">
                Drag and drop your file here
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                or click the button below to select
              </p>

              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Select File'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-900 dark:text-red-100">Error</p>
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-900 dark:text-green-100">Success!</p>
              <p className="text-sm text-green-700 dark:text-green-300">Redirecting to your document...</p>
            </div>
          </div>
        )}

        {/* Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Supported Formats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              <strong>Markdown (.md, .markdown):</strong> Full GitHub Flavored Markdown
              support with syntax highlighting, tables, code blocks, and more.
            </p>
            <p>
              <strong>Plain Text (.txt):</strong> Automatically formatted into readable sections
              with proper spacing and typography.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
