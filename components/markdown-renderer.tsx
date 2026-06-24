'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import 'highlight.js/styles/nord.css';
import { cn } from '@/lib/utils';
import { Copy, Check } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  theme: 'notion' | 'medium' | 'documentation' | 'minimal';
}

const themeClasses = {
  notion: 'max-w-2xl mx-auto px-4 sm:px-6',
  medium: 'max-w-3xl mx-auto px-4 sm:px-6',
  documentation: 'max-w-4xl mx-auto px-4 sm:px-6',
  minimal: 'max-w-2xl mx-auto px-4 sm:px-6 text-sm',
};

export function MarkdownRenderer({ content, theme }: MarkdownRendererProps) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className={cn('text-gray-700 dark:text-gray-300', themeClasses[theme])}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeHighlight,
          rehypeSlug,
        ]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mt-8 sm:mt-10 mb-4 sm:mb-6 text-gray-900 dark:text-gray-100 scroll-mt-20 -tracking-wide break-words">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-4 text-gray-800 dark:text-gray-200 scroll-mt-20 -tracking-wide break-words">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mt-5 sm:mt-6 mb-2 sm:mb-3 text-gray-800 dark:text-gray-200 scroll-mt-20 -tracking-wide break-words">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-base sm:text-lg md:text-xl font-semibold mt-4 sm:mt-5 mb-2 text-gray-800 dark:text-gray-200 scroll-mt-20 break-words">
              {children}
            </h4>
          ),
          h5: ({ children }) => (
            <h5 className="text-sm sm:text-base md:text-lg font-semibold mt-3 sm:mt-4 mb-1.5 sm:mb-2 text-gray-800 dark:text-gray-200 scroll-mt-20 break-words">
              {children}
            </h5>
          ),
          h6: ({ children }) => (
            <h6 className="text-sm font-semibold mt-2.5 sm:mt-3 mb-1.5 text-gray-700 dark:text-gray-300 scroll-mt-20 break-words">
              {children}
            </h6>
          ),
          p: ({ children }) => (
            <p className="text-sm sm:text-base leading-7 sm:leading-8 text-gray-600 dark:text-gray-400 my-4 sm:my-5 break-words">
              {children}
            </p>
          ),
          a: ({ children, href }) => (
            <a
              href={href}
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium underline break-words transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          code: ({ inline, children, className }: any) => (
            inline ? (
              <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-red-600 dark:text-red-400 font-mono text-xs sm:text-sm break-words">
                {children}
              </code>
            ) : (
              <code className={className || "font-mono text-xs sm:text-sm"}>
                {children}
              </code>
            )
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-400 dark:border-blue-500 pl-4 sm:pl-5 py-1 italic text-gray-700 dark:text-gray-300 my-4 sm:my-6 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-outside space-y-2 sm:space-y-3 my-4 sm:my-6 ml-4 sm:ml-6">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-outside space-y-2 sm:space-y-3 my-4 sm:my-6 ml-4 sm:ml-6">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-6 sm:leading-7">
              {children}
            </li>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-4 sm:my-6 -mx-4 sm:mx-0">
              <table className="w-full border-collapse border border-gray-300 dark:border-gray-700">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-gray-100 dark:bg-gray-800">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="border border-gray-300 dark:border-gray-700 px-2 sm:px-4 py-2 text-left font-semibold text-gray-900 dark:text-gray-100 text-xs sm:text-sm">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-gray-300 dark:border-gray-700 px-2 sm:px-4 py-2 text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
              {children}
            </td>
          ),
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt}
              className="max-w-full h-auto rounded-lg my-4 sm:my-6 shadow-sm dark:shadow-gray-900/50"
            />
          ),
          hr: () => (
            <hr className="my-4 sm:my-6 border-gray-300 dark:border-gray-700" />
          ),
          pre: ({ children }: any) => {
            const codeElement = children?.[0];
            const code = typeof codeElement?.props?.children === 'string'
              ? codeElement.props.children.replace(/\n$/, '')
              : String(codeElement?.props?.children || '').replace(/\n$/, '');

            const id = Math.random().toString(36);
            return (
              <div className="relative my-4 sm:my-6 rounded-lg sm:rounded-2xl overflow-hidden border border-gray-700/50 dark:border-gray-700/50 shadow-lg sm:shadow-2xl">
                {/* Code header - Professional dark */}
                <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3 border-b border-gray-700/30 bg-gradient-to-r from-gray-800 to-gray-800">
                  <div className="flex gap-1.5 sm:gap-2">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                  </div>
                  <button
                    onClick={() => copyToClipboard(code, id)}
                    className="p-1.5 sm:p-2 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-gray-200 transition-all flex items-center gap-1"
                    title="Copy code"
                  >
                    {copiedId === id ? (
                      <>
                        <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs hidden sm:inline">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>
                {/* Code content - Nord theme colors */}
                <pre className="p-3 sm:p-5 overflow-x-auto text-xs sm:text-sm leading-relaxed bg-[#2e3440] text-slate-100 font-mono">
                  {children}
                </pre>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
