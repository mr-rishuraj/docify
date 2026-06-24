'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { createDocument } from '@/lib/storage';
import { sortFilesIntelligently, getCategoryIcon, getCategoryColor } from '@/lib/file-sorter';
import {
  Upload,
  Trash2,
  ChevronUp,
  ChevronDown,
  AlertCircle,
  CheckCircle,
  Loader,
  FileText,
  GripVertical,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  content: string;
  type: 'markdown' | 'text';
  size: number;
  priority?: number;
  category?: string;
}

export default function MergePage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [autoSorted, setAutoSorted] = useState(false);
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Auto-sort files when they're added
  useEffect(() => {
    if (files.length > 0) {
      const sorted = sortFilesIntelligently(files) as FileItem[];
      setFiles(sorted);
      setAutoSorted(true);
    }
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.currentTarget.files;
    if (!selectedFiles) return;

    setError(null);

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];

      if (!file.name.match(/\.(md|markdown|txt)$/i)) {
        setError('Only .md, .markdown, and .txt files are supported');
        continue;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError(`${file.name} is too large (max 5MB)`);
        continue;
      }

      try {
        const content = await file.text();
        const type = file.name.endsWith('.txt') ? 'text' : 'markdown';

        const newFile: FileItem = {
          id: Math.random().toString(36),
          name: file.name,
          content,
          type,
          size: file.size,
        };

        setFiles((prev) => {
          const updated = [...prev, newFile];
          // Auto-sort the files intelligently
          const sorted = sortFilesIntelligently(updated) as FileItem[];
          setAutoSorted(true);
          return sorted;
        });
      } catch (err) {
        setError(`Failed to read ${file.name}`);
      }
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const moveFile = (id: string, direction: 'up' | 'down') => {
    const index = files.findIndex((f) => f.id === id);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === files.length - 1)
    ) {
      return;
    }

    const newFiles = [...files];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newFiles[index], newFiles[targetIndex]] = [newFiles[targetIndex], newFiles[index]];
    setFiles(newFiles);
  };

  const handleDragStart = (id: string) => {
    setDraggedId(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetId: string) => {
    if (!draggedId || draggedId === targetId) return;

    const draggedIndex = files.findIndex((f) => f.id === draggedId);
    const targetIndex = files.findIndex((f) => f.id === targetId);

    const newFiles = [...files];
    [newFiles[draggedIndex], newFiles[targetIndex]] = [newFiles[targetIndex], newFiles[draggedIndex]];
    setFiles(newFiles);
    setDraggedId(null);
  };

  const handleMerge = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (files.length === 0) {
      setError('Please add at least one file');
      return;
    }

    if (!title.trim()) {
      setError('Please enter a title');
      return;
    }

    setIsLoading(true);

    try {
      // Create chapters from each file
      const chapters = files.map((file, index) => {
        const cleanName = file.name.replace(/\.(md|markdown|txt)$/i, '');
        return {
          id: `chapter-${index + 1}`,
          title: cleanName,
          content: file.content,
          sourceFile: file.name,
          wordCount: file.content.split(/\s+/).length,
        };
      });

      // Create a table of contents
      const toc = chapters.map((ch, i) => `${i + 1}. ${ch.title}`).join('\n');
      const tocContent = `# Table of Contents\n\n${toc}`;

      // Determine if merged document should be markdown
      const hasMd = files.some((f) => f.type === 'markdown');
      const contentType = hasMd ? 'markdown' : 'text';

      // Create document with chapters
      const mergedDoc: any = {
        title,
        content: tocContent,
        contentType,
        theme: 'notion',
        createdAt: new Date(),
        updatedAt: new Date(),
        chapters,
        isMerged: true,
      };

      // Use storage to save
      const doc = createDocument(tocContent, title, contentType);

      // Save chapters to localStorage
      const allDocs = JSON.parse(localStorage.getItem('docify_documents') || '[]');
      const docIndex = allDocs.findIndex((d: any) => d.id === doc.id);
      if (docIndex !== -1) {
        allDocs[docIndex].chapters = chapters;
        allDocs[docIndex].isMerged = true;
      }
      localStorage.setItem('docify_documents', JSON.stringify(allDocs));

      setSuccess(true);
      setTimeout(() => {
        router.push(`/docs/${doc.id}`);
      }, 1000);
    } catch (err) {
      setError('Failed to merge documents. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">Merge Documents</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Upload multiple markdown or text files and combine them into a single beautifully rendered document.
          </p>
        </div>

        <form onSubmit={handleMerge} className="space-y-6">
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

          {/* Success Message */}
          {success && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900 dark:text-green-100">Success!</p>
                <p className="text-sm text-green-700 dark:text-green-300">Redirecting to your merged document...</p>
              </div>
            </div>
          )}

          {/* Document Title */}
          <Card>
            <CardHeader>
              <CardTitle>Document Title</CardTitle>
              <CardDescription>Give your merged document a name</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="e.g., Project Documentation, Combined Report, etc."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isLoading}
              />
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Add Files
              </CardTitle>
              <CardDescription>Select multiple markdown or text files to merge</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label className="block">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".md,.markdown,.txt"
                    onChange={handleFileChange}
                    disabled={isLoading}
                    className="block w-full text-sm text-gray-500 dark:text-gray-400
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-lg file:border-0
                      file:text-sm file:font-semibold
                      file:bg-black dark:file:bg-white file:text-white dark:file:text-black
                      hover:file:bg-gray-900 dark:hover:file:bg-gray-100
                      cursor-pointer"
                  />
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Supported formats: .md, .markdown, .txt (up to 5MB each)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Files List */}
          {files.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>Files to Merge ({files.length})</span>
                    <Badge variant="default">{files.length}</Badge>
                    {autoSorted && (
                      <Badge variant="success" className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Auto-sorted
                      </Badge>
                    )}
                  </div>
                  {autoSorted && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const sorted = sortFilesIntelligently(files) as FileItem[];
                        setFiles(sorted);
                      }}
                      className="gap-2"
                      title="Re-apply intelligent sorting"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span className="hidden sm:inline">Re-sort</span>
                    </Button>
                  )}
                </CardTitle>
                <CardDescription>
                  Files are automatically organized in reading order. Drag to reorder manually.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {files.map((file, index) => (
                  <div
                    key={file.id}
                    draggable
                    onDragStart={() => handleDragStart(file.id)}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(file.id)}
                    className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 hover:border-gray-300 dark:hover:border-slate-600 transition-colors cursor-grab active:cursor-grabbing"
                  >
                    {/* Drag Handle */}
                    <GripVertical className="w-5 h-5 text-gray-400 dark:text-slate-500 flex-shrink-0" />

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-black dark:text-white truncate">{file.name}</p>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        {file.category && (
                          <Badge
                            className={`text-xs border ${getCategoryColor(file.category)}`}
                          >
                            {getCategoryIcon(file.category)} {file.category}
                          </Badge>
                        )}
                        <Badge
                          variant={file.type === 'markdown' ? 'primary' : 'default'}
                          className="text-xs"
                        >
                          {file.type === 'markdown' ? 'Markdown' : 'Text'}
                        </Badge>
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          {(file.size / 1024).toFixed(1)} KB
                        </span>
                      </div>
                    </div>

                    {/* Order Controls */}
                    <div className="flex gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => moveFile(file.id, 'up')}
                        disabled={index === 0 || isLoading}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-slate-700 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        title="Move up"
                      >
                        <ChevronUp className="w-4 h-4 text-gray-600 dark:text-slate-400" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveFile(file.id, 'down')}
                        disabled={index === files.length - 1 || isLoading}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-slate-700 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        title="Move down"
                      >
                        <ChevronDown className="w-4 h-4 text-gray-600 dark:text-slate-400" />
                      </button>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeFile(file.id)}
                        disabled={isLoading}
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-600 dark:text-red-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        title="Remove file"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Position Indicator */}
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400 flex-shrink-0">
                      {index + 1}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Preview Section */}
          {files.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Merge Preview
                </CardTitle>
                <CardDescription>How your files will be combined</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-4 text-sm text-gray-700 dark:text-gray-300 space-y-2 max-h-64 overflow-y-auto font-mono">
                  {files.map((file, index) => (
                    <div key={file.id}>
                      <div className="text-gray-600 dark:text-gray-400 font-semibold">
                        {index + 1}. {file.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                        ({file.type === 'markdown' ? 'Markdown' : 'Text'} • {(file.size / 1024).toFixed(1)} KB)
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                  ✓ Files will be separated with a section divider
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  ✓ Each file will have a source header
                </p>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button type="submit" size="lg" disabled={files.length === 0 || !title.trim() || isLoading}>
              {isLoading ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Merging...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Merge Documents
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setFiles([]);
                setTitle('');
                setError(null);
              }}
              disabled={isLoading}
            >
              Clear All
            </Button>
          </div>
        </form>

        {/* Info Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-base">How Merge Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-semibold text-black mb-1">1. Upload Multiple Files</p>
              <p className="text-gray-600">Select 2 or more markdown or text files to merge together.</p>
            </div>
            <div>
              <p className="font-semibold text-black mb-1">2. Arrange Order</p>
              <p className="text-gray-600">
                Use drag-and-drop or arrow buttons to set the order of your files.
              </p>
            </div>
            <div>
              <p className="font-semibold text-black mb-1">3. Merge & View</p>
              <p className="text-gray-600">
                Click "Merge Documents" to combine them into one beautiful document with proper
                section separators.
              </p>
            </div>
            <div>
              <p className="font-semibold text-black mb-1">4. Share & Download</p>
              <p className="text-gray-600">
                Share your merged document via link, change themes, and export as needed.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
