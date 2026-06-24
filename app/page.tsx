import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileText, Upload, Copy, Code, Zap, Eye, Share2, Settings, Combine } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-gray-100 rounded-full">
              <Zap className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium text-gray-700">
                Transform Documents into Beautiful Websites
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-black">
              Turn Your Documents Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Stunning Websites
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Upload markdown or text files, paste content, or import GitHub READMEs. Get a
              beautifully rendered, modern website instantly with multiple themes and zero hassle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/upload">
                <Button size="lg" className="gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Document
                </Button>
              </Link>
              <Link href="/merge">
                <Button size="lg" variant="outline" className="gap-2">
                  <Combine className="w-5 h-5" />
                  Merge Multiple
                </Button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mt-16">
            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Upload className="w-8 h-8 text-blue-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">Upload Files</h3>
              <p className="text-gray-600 text-sm">
                Support for .md, .markdown, and .txt files. Upload instantly and preview immediately.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Copy className="w-8 h-8 text-green-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">Paste Content</h3>
              <p className="text-gray-600 text-sm">
                Paste markdown or plain text directly. Auto-detection and instant rendering.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Code className="w-8 h-8 text-purple-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">GitHub Import</h3>
              <p className="text-gray-600 text-sm">
                Paste a GitHub repository URL and fetch the README. Beautiful rendering included.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Eye className="w-8 h-8 text-pink-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">Multiple Themes</h3>
              <p className="text-gray-600 text-sm">
                Choose from Notion, Medium, Documentation, or Minimal themes. Switch anytime.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Share2 className="w-8 h-8 text-cyan-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">Shareable Links</h3>
              <p className="text-gray-600 text-sm">
                Generate unique URLs for your documents. Share with anyone and revisit anytime.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Settings className="w-8 h-8 text-orange-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">Premium Features</h3>
              <p className="text-gray-600 text-sm">
                Syntax highlighting, table of contents, reading time, and smooth animations.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <Combine className="w-8 h-8 text-indigo-600 mb-3" />
              <h3 className="text-lg font-semibold mb-2 text-black">Merge Documents</h3>
              <p className="text-gray-600 text-sm">
                Upload multiple files, arrange them in any order, and merge into one cohesive document.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-black">
              Ready to Transform Your Documents?
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Choose how you want to get started below.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/upload">
                <Button size="lg" className="gap-2">
                  <FileText className="w-5 h-5" />
                  Upload Now
                </Button>
              </Link>
              <Link href="/github">
                <Button size="lg" variant="outline" className="gap-2">
                  <Code className="w-5 h-5" />
                  GitHub README
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="gap-2">
                  <FileText className="w-5 h-5" />
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-4">
        <div className="mx-auto max-w-4xl text-center text-sm text-gray-600">
          <p>
            Built with Next.js, React Markdown, and Tailwind CSS. Documents are stored locally
            in your browser.
          </p>
        </div>
      </footer>
    </div>
  );
}
