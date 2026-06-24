'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getAllDocuments, deleteDocument, searchDocuments } from '@/lib/storage';
import { estimateReadingTime, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import {
  FileText,
  Trash2,
  Eye,
  MoreVertical,
  Search,
  Plus,
  Inbox,
  Clock,
} from 'lucide-react';

interface DocumentWithStats {
  id: string;
  title: string;
  contentType: 'markdown' | 'text' | 'github';
  createdAt: Date;
  wordCount: number;
  readingTime: number;
}

export default function DashboardPage() {
  const [documents, setDocuments] = useState<DocumentWithStats[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredDocs, setFilteredDocs] = useState<DocumentWithStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const docs = getAllDocuments();
    const withStats = docs.map(doc => ({
      id: doc.id,
      title: doc.title,
      contentType: doc.contentType,
      createdAt: new Date(doc.createdAt),
      wordCount: doc.content.split(/\s+/).length,
      readingTime: estimateReadingTime(doc.content),
    }));
    setDocuments(withStats.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
    setFilteredDocs(withStats.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
    setIsLoading(false);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredDocs(documents);
      return;
    }

    const filtered = documents.filter(doc =>
      doc.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredDocs(filtered);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      deleteDocument(id);
      const updated = documents.filter(doc => doc.id !== id);
      setDocuments(updated);
      setFilteredDocs(updated.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    }
  };

  return (
    <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black mb-2">Dashboard</h1>
          <p className="text-lg text-gray-600">
            Manage and view all your uploaded documents.
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Link href="/upload">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              New Document
            </Button>
          </Link>
        </div>

        {/* Documents Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-gray-100 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredDocs.length === 0 ? (
          <Card>
            <CardContent className="py-16">
              <div className="text-center">
                <Inbox className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-black mb-2">
                  {searchQuery ? 'No documents found' : 'No documents yet'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery
                    ? 'Try a different search term'
                    : 'Upload, paste, or import your first document to get started.'}
                </p>
                {!searchQuery && (
                  <div className="flex gap-3 justify-center">
                    <Link href="/upload">
                      <Button className="gap-2">
                        <FileText className="w-4 h-4" />
                        Upload File
                      </Button>
                    </Link>
                    <Link href="/paste">
                      <Button variant="outline" className="gap-2">
                        Paste Content
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map(doc => (
              <Card key={doc.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6 h-full flex flex-col">
                  {/* Content Type Badge */}
                  <Badge
                    variant={
                      doc.contentType === 'markdown'
                        ? 'primary'
                        : doc.contentType === 'github'
                          ? 'success'
                          : 'default'
                    }
                    className="w-fit mb-3"
                  >
                    {doc.contentType === 'markdown'
                      ? 'Markdown'
                      : doc.contentType === 'github'
                        ? 'GitHub'
                        : 'Text'}
                  </Badge>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-black mb-2 line-clamp-2 flex-1">
                    {doc.title}
                  </h3>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 py-3 border-t border-b border-gray-100">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {doc.wordCount.toLocaleString()} words
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {doc.readingTime} min
                    </span>
                  </div>

                  {/* Metadata */}
                  <p className="text-xs text-gray-500 mb-4">
                    Created {formatDate(doc.createdAt)}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link href={`/docs/${doc.id}`} className="flex-1">
                      <Button variant="default" size="sm" className="w-full gap-2">
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            const url = `${window.location.origin}/docs/${doc.id}`;
                            navigator.clipboard.writeText(url);
                          }}
                        >
                          Copy Link
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(doc.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Stats Footer */}
        {documents.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>
              Total: <strong>{documents.length}</strong> documents •{' '}
              <strong>{documents.reduce((acc, d) => acc + d.wordCount, 0).toLocaleString()}</strong>{' '}
              words •{' '}
              <strong>{Math.round(documents.reduce((acc, d) => acc + d.readingTime, 0) / documents.length)}</strong>{' '}
              min avg. read time
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
