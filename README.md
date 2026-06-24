# Readify

Transform your markdown and text files into beautiful, modern websites instantly.

## Features

- **Multiple Upload Methods**
  - Upload markdown (.md, .markdown) and text (.txt) files
  - Paste content directly
  - Import GitHub repository READMEs
  - Automatic markdown detection

- **Beautiful Rendering**
  - GitHub Flavored Markdown support
  - Syntax highlighting for code blocks
  - Responsive images and embeds
  - Tables, blockquotes, and task lists
  - Smooth animations and transitions

- **Premium Features**
  - Auto-generated table of contents from headings
  - Reading time estimation
  - Word count tracking
  - Multiple viewing themes (Notion, Medium, Documentation, Minimal)
  - Sticky TOC sidebar on desktop
  - Reading progress bar
  - Copy buttons on code blocks

- **Document Management**
  - Dashboard to manage all documents
  - Search functionality
  - Delete documents
  - Share with unique URLs
  - Local storage (client-side only)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom shadcn/ui compatible components
- **Markdown**: react-markdown with:
  - remark-gfm (GitHub Flavored Markdown)
  - rehype-highlight (Syntax highlighting)
  - rehype-slug (Heading anchors)
  - rehype-autolink-headings (Auto-linking headers)
- **Icons**: Lucide React
- **Storage**: Browser localStorage (client-side)

## Getting Started

### Prerequisites
- Node.js 18+ (Node.js 24 recommended)
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/readify.git
cd readify
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
readify/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with header
│   ├── page.tsx           # Landing page
│   ├── upload/            # File upload page
│   ├── paste/             # Paste content page
│   ├── github/            # GitHub import page
│   ├── docs/[id]/         # Document viewer
│   ├── dashboard/         # Document management
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── badge.tsx
│   │   ├── skeleton.tsx
│   │   └── dropdown-menu.tsx
│   ├── header.tsx         # Navigation header
│   └── markdown-renderer.tsx  # Markdown rendering engine
├── lib/
│   ├── types.ts          # TypeScript types
│   ├── storage.ts        # Document storage (localStorage)
│   └── utils.ts          # Utility functions
├── package.json
└── tailwind.config.ts
```

## Pages

### Landing Page (`/`)
Hero section with feature overview and quick-start actions.

### Upload Page (`/upload`)
Drag-and-drop interface for uploading .md, .markdown, and .txt files (up to 5MB).

### Paste Page (`/paste`)
Large textarea for pasting markdown or text content with auto-detection.

### GitHub Page (`/github`)
Import README.md files directly from GitHub repositories.

### Document Viewer (`/docs/[id]`)
- Beautiful document rendering with multiple themes
- Sticky table of contents (sidebar on desktop)
- Reading time and word count
- Share button with copyable link
- Theme switcher
- Reading progress bar
- Responsive on all devices

### Dashboard (`/dashboard`)
- View all uploaded documents
- Search by title
- Delete documents
- Copy shareable links
- Document statistics (word count, reading time)

## Themes

Four beautifully designed themes to choose from:

1. **Notion** - Clean, minimal design inspired by Notion
2. **Medium** - Reading-focused typography
3. **Documentation** - Technical documentation style
4. **Minimal** - Extremely clean and distraction-free

Switch themes instantly while viewing any document.

## Features in Detail

### Markdown Support
- Headers (h1-h6)
- Emphasis (bold, italic, strikethrough)
- Lists (ordered, unordered, task lists)
- Code blocks with syntax highlighting
- Inline code
- Links (with target="_blank" for external)
- Images (responsive with shadows)
- Blockquotes
- Tables (with responsive horizontal scroll)
- Horizontal rules
- GitHub Flavored Markdown extensions

### Code Blocks
- Language-specific syntax highlighting
- Copy button in top-right corner
- Visual feedback on copy
- Dark theme for better readability
- Horizontal scrolling for long lines

### Reading Enhancements
- Automatic reading time calculation (200 words/minute)
- Word count tracking
- Smooth anchor link navigation
- Keyboard-friendly navigation
- Mobile-optimized reading experience

### Sharing
- Generate unique URL for each document
- One-click copy-to-clipboard
- Shareable link persists via document ID
- No authentication required

## Storage

Documents are stored in browser localStorage with the following structure:

```typescript
interface Document {
  id: string;                    // UUID
  title: string;
  content: string;               // Raw markdown/text
  contentType: 'markdown' | 'text' | 'github';
  theme: Theme;
  createdAt: Date;
  updatedAt: Date;
  sourceUrl?: string;           // GitHub URL if imported
}
```

**Note**: All data is stored locally in the browser. Clearing browser storage will delete documents.

## API Features

### Document Storage
- `createDocument(content, title, contentType, sourceUrl?)` - Create new document
- `getDocument(id)` - Fetch document by ID
- `getAllDocuments()` - Get all documents
- `deleteDocument(id)` - Delete document
- `updateDocumentTheme(id, theme)` - Change document theme
- `searchDocuments(query)` - Search documents by title/content

### Utilities
- `estimateReadingTime(content)` - Calculate reading time
- `extractHeadings(content)` - Extract headings for TOC
- `formatDate(date)` - Format dates
- `wordCount(text)` - Count words
- `fetchGitHubReadme(repoUrl)` - Fetch GitHub README

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

localStorage is required for document persistence.

## Performance

- **Zero backend** - All processing happens in the browser
- **Fast file upload** - Instant preview after upload
- **Optimized rendering** - Efficient React component tree
- **Lightweight markdown** - ~50KB gzipped assets for markdown rendering
- **Smooth animations** - 60fps transitions and interactions

## Accessibility

- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus management
- Color contrast compliance (WCAG AA)
- Responsive on all screen sizes

## Future Enhancements

Potential features for future versions:

- [ ] Dark mode toggle
- [ ] Export to PDF
- [ ] Collaborative editing
- [ ] Version history
- [ ] Custom domain support
- [ ] Analytics integration
- [ ] Social media sharing
- [ ] Database backend for persistence
- [ ] User authentication
- [ ] Private document sharing
- [ ] Custom themes builder
- [ ] AI-powered summaries

## Contributing

This is a production-quality SaaS template. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure all styles and types are correct
5. Submit a pull request

## License

MIT License - feel free to use for personal or commercial projects.

## Credits

Built with:
- Next.js and React
- Tailwind CSS
- Shadcn/ui components
- React Markdown ecosystem
- GitHub API

## Support

For issues or feature requests, please open an issue on GitHub.

---

**Readify** - Turn your documents into beautiful websites instantly.
