'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getDocument, updateDocumentTheme } from '@/lib/storage';
import { estimateReadingTime, extractHeadings, formatDate } from '@/lib/utils';
import { MarkdownRenderer } from '@/components/markdown-renderer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import {
  Copy,
  Check,
  Share2,
  Palette,
  AlertCircle,
  ChevronDown,
  Clock,
  FileText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Heading {
  level: number;
  text: string;
  id: string;
}

interface Chapter {
  id: string;
  title: string;
  content: string;
  sourceFile?: string;
  wordCount: number;
}

export default function DocPage() {
  const params = useParams();
  const router = useRouter();
  const docId = params.id as string;

  const [doc, setDoc] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentChapterIdx, setCurrentChapterIdx] = useState(0);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const fetchedDoc = getDocument(docId);
    if (!fetchedDoc) {
      setIsLoading(false);
      return;
    }

    setDoc(fetchedDoc);

    // Load chapters if merged document
    if (fetchedDoc.chapters && fetchedDoc.chapters.length > 0) {
      setChapters(fetchedDoc.chapters);
      setCurrentChapterIdx(0);
    } else {
      const extractedHeadings = extractHeadings(fetchedDoc.content);
      setHeadings(extractedHeadings);
    }

    setIsLoading(false);
  }, [docId]);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyShareLink = () => {
    const url = `${window.location.origin}/docs/${docId}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleThemeChange = (theme: 'notion' | 'medium' | 'documentation' | 'minimal') => {
    updateDocumentTheme(docId, theme);
    setDoc({ ...doc, theme });
  };

  // Determine if this is a merged/chapter document
  const isMerged = chapters.length > 0;
  const currentChapter = isMerged ? chapters[currentChapterIdx] : null;
  const currentContent = isMerged ? currentChapter?.content : doc?.content;

  const readingTime = isMerged
    ? currentChapter
      ? Math.ceil(currentChapter.wordCount / 200)
      : 0
    : doc
      ? estimateReadingTime(doc.content)
      : 0;

  const wordCount = isMerged
    ? currentChapter?.wordCount || 0
    : doc
      ? doc.content.split(/\s+/).length
      : 0;

  if (isLoading) {
    return (
      <div className="flex-1 flex justify-center items-start pt-8">
        <div className="flex-1 px-3 py-6 sm:px-6 md:px-8 max-w-4xl">
          <div className="mx-auto w-full max-w-3xl space-y-4 sm:space-y-6">
            <Skeleton className="h-10 sm:h-12 w-3/4" />
            <Skeleton className="h-5 sm:h-6 w-1/2" />
            <div className="space-y-2 sm:space-y-3">
              <Skeleton className="h-3 sm:h-4 w-full" />
              <Skeleton className="h-3 sm:h-4 w-full" />
              <Skeleton className="h-3 sm:h-4 w-3/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!doc) {
    return (
      <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="mx-auto max-w-2xl text-center">
          <AlertCircle className="w-10 sm:w-12 h-10 sm:h-12 text-red-600 mx-auto mb-3 sm:mb-4" />
          <h1 className="text-xl sm:text-2xl font-bold text-black dark:text-white mb-2">Document Not Found</h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
            The document you&apos;re looking for doesn&apos;t exist or has been deleted.
          </p>
          <Button onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
        </div>
      </div>
    );
  }

  // Determine if sidebar should show
  const showTOC = !isMerged && headings.length > 0;
  const showChapters = isMerged;

  return (
    <>
      {/* Progress Bar */}
      <div
        className="fixed top-16 left-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 z-50 transition-all"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="flex-1 w-full flex">
        {/* Desktop Sidebar - Hidden on mobile, shows when sidebarOpen on desktop */}
        {(showTOC || showChapters) && sidebarOpen && (
          <div className={`hidden lg:flex lg:flex-col w-56 flex-shrink-0 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-y-auto`}>
            <div className="p-6">
              {showTOC && (
                <div className="mb-8">
                  <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-gradient-to-b from-blue-500 to-blue-600 rounded-sm" />
                    On This Page
                  </h3>
                  <nav className="space-y-1">
                    {headings.map((heading, idx) => (
                      <a
                        key={idx}
                        href={`#${heading.id}`}
                        className={`block text-sm transition-all duration-200 truncate py-2.5 px-3.5 rounded-lg ${
                          heading.level === 1
                            ? 'text-slate-900 dark:text-slate-50 font-semibold'
                            : heading.level === 2
                              ? 'text-slate-700 dark:text-slate-200 font-medium ml-2'
                              : 'text-slate-600 dark:text-slate-400 ml-4'
                        } hover:text-blue-600 dark:hover:text-blue-300 hover:bg-white/60 dark:hover:bg-white/10`}
                        style={{ paddingLeft: `${(heading.level - 1) * 8 + 14}px` }}
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {showChapters && (
                <div>
                  <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-gradient-to-b from-purple-500 to-purple-600 rounded-sm" />
                    <BookOpen className="w-4 h-4" />
                    Chapters
                  </h3>
                  <nav className="space-y-2">
                    {chapters.map((chapter, idx) => {
                      const colors = [
                        'from-blue-500 to-blue-600',
                        'from-purple-500 to-purple-600',
                        'from-pink-500 to-pink-600',
                        'from-amber-500 to-amber-600',
                        'from-teal-500 to-teal-600',
                        'from-cyan-500 to-cyan-600',
                        'from-green-500 to-green-600',
                        'from-rose-500 to-rose-600',
                        'from-indigo-500 to-indigo-600',
                        'from-fuchsia-500 to-fuchsia-600',
                      ];
                      const gradientClass = colors[idx % colors.length];
                      return (
                        <button
                          key={chapter.id}
                          onClick={() => {
                            setCurrentChapterIdx(idx);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-full text-left px-3.5 py-3 rounded-lg text-sm transition-all duration-200 border-l-4 ${
                            idx === currentChapterIdx
                              ? `bg-gradient-to-r ${gradientClass} text-white font-semibold shadow-lg border-l-4 border-l-white/50`
                              : `text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white/50 dark:hover:bg-white/10 border-l-4 border-l-slate-400 dark:border-l-slate-600`
                          }`}
                        >
                          <div className="font-bold text-xs opacity-75">{idx + 1}</div>
                          <div className="truncate leading-snug">{chapter.title}</div>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Sidebar Toggle */}
        {(showTOC || showChapters) && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden fixed bottom-6 right-6 z-40 p-3 bg-black dark:bg-white text-white dark:text-black rounded-full shadow-lg hover:shadow-xl transition-shadow"
            title="Toggle navigation"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        )}

        {/* Mobile Sidebar Overlay */}
        {(showTOC || showChapters) && sidebarOpen && (
          <div className="fixed inset-0 z-30 lg:hidden bg-black/50" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Mobile Sidebar */}
        {(showTOC || showChapters) && sidebarOpen && (
          <div className="fixed inset-0 z-30 lg:hidden top-16 left-0 w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 overflow-y-auto">
            <div className="p-6">
              {showTOC && (
                <>
                  <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-4">
                    Table of Contents
                  </h3>
                  <nav className="space-y-2">
                    {headings.map((heading, idx) => (
                      <a
                        key={idx}
                        href={`#${heading.id}`}
                        onClick={() => setSidebarOpen(false)}
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors py-1"
                        style={{ paddingLeft: `${(heading.level - 1) * 12}px` }}
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </>
              )}

              {showChapters && (
                <>
                  <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-4">
                    Chapters
                  </h3>
                  <nav className="space-y-2">
                    {chapters.map((chapter, idx) => (
                      <button
                        key={chapter.id}
                        onClick={() => {
                          setCurrentChapterIdx(idx);
                          setSidebarOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          idx === currentChapterIdx
                            ? 'bg-black dark:bg-white text-white dark:text-black font-semibold'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <div className="font-medium">{idx + 1}. {chapter.title}</div>
                        <div className="text-xs opacity-75 mt-1">{chapter.wordCount} words</div>
                      </button>
                    ))}
                  </nav>
                </>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0 min-h-screen flex flex-col items-center px-4 py-6 sm:px-5 lg:px-5 max-w-full">
          <div className="w-full max-w-5xl">
            {/* Header */}
            <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4 md:mb-6">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      {(showTOC || showChapters) && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSidebarOpen(!sidebarOpen)}
                          className="gap-1 hidden lg:flex p-1.5"
                          title={sidebarOpen ? "Hide navigation" : "Show navigation"}
                        >
                          {sidebarOpen ? (
                            <ChevronRight className="w-5 h-5" />
                          ) : (
                            <ChevronLeft className="w-5 h-5" />
                          )}
                        </Button>
                      )}
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white break-words">
                        {doc.title}
                      </h1>
                    </div>
                    {isMerged && (
                      <Badge variant="primary" className="text-xs whitespace-nowrap">
                        <BookOpen className="w-3 h-3 mr-1" />
                        {chapters.length} Chapters
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    <Badge variant={doc.contentType === 'markdown' ? 'primary' : 'default'} className="text-xs">
                      {doc.contentType === 'markdown'
                        ? 'Markdown'
                        : doc.contentType === 'github'
                          ? 'GitHub'
                          : 'Text'}
                    </Badge>
                    <span className="flex items-center gap-1 whitespace-nowrap">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      {readingTime} min
                      {isMerged && ` (Chapter)`}
                    </span>
                    {isMerged && currentChapter && (
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                        {currentChapter.wordCount.toLocaleString()} words
                      </span>
                    )}
                    {!isMerged && (
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                        {wordCount.toLocaleString()} words
                      </span>
                    )}
                    <span className="text-xs">{formatDate(new Date(doc.createdAt))}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0 w-full sm:w-auto justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyShareLink}
                    className="gap-2 text-xs sm:text-sm"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span className="hidden xs:inline">Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" />
                        <span className="hidden xs:inline">Share</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Chapter Navigation (if merged) */}
              {isMerged && (
                <div className="space-y-3 md:space-y-4 mt-6 md:mt-0">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-500" />
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      Chapter {currentChapterIdx + 1} of {chapters.length}
                    </span>
                  </div>

                  {/* Chapter Selector */}
                  <div className="overflow-x-auto pb-2 -mx-4 sm:mx-0 px-4 sm:px-0">
                    <div className="flex gap-2">
                      {chapters.map((chapter, idx) => {
                        const colors = [
                          'from-blue-500 to-blue-600',
                          'from-purple-500 to-purple-600',
                          'from-pink-500 to-pink-600',
                          'from-amber-500 to-amber-600',
                          'from-teal-500 to-teal-600',
                          'from-cyan-500 to-cyan-600',
                          'from-green-500 to-green-600',
                          'from-rose-500 to-rose-600',
                          'from-indigo-500 to-indigo-600',
                          'from-fuchsia-500 to-fuchsia-600',
                        ];
                        const gradientClass = colors[idx % colors.length];
                        return (
                          <button
                            key={chapter.id}
                            onClick={() => {
                              setCurrentChapterIdx(idx);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg whitespace-nowrap text-xs sm:text-sm font-medium transition-all ${
                              idx === currentChapterIdx
                                ? `bg-gradient-to-r ${gradientClass} text-white shadow-md`
                                : 'bg-gray-100 dark:bg-gray-800 text-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                            }`}
                          >
                            {idx + 1}. {chapter.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            {currentContent && (
              <MarkdownRenderer content={currentContent} theme={doc.theme} />
            )}

            {/* Chapter Navigation Buttons */}
            {isMerged && (
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    if (currentChapterIdx > 0) {
                      setCurrentChapterIdx(currentChapterIdx - 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={currentChapterIdx === 0}
                  className="gap-2 w-full sm:w-auto text-xs sm:text-sm"
                  size="sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden xs:inline">Previous Chapter</span>
                  <span className="xs:hidden">Previous</span>
                </Button>

                <div className="text-center text-xs sm:text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                  Chapter {currentChapterIdx + 1} of {chapters.length}
                </div>

                <Button
                  variant="outline"
                  onClick={() => {
                    if (currentChapterIdx < chapters.length - 1) {
                      setCurrentChapterIdx(currentChapterIdx + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={currentChapterIdx === chapters.length - 1}
                  className="gap-2 w-full sm:w-auto text-xs sm:text-sm"
                  size="sm"
                >
                  <span className="hidden xs:inline">Next Chapter</span>
                  <span className="xs:hidden">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
