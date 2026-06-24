# Readify Features Guide

## 🎨 Document Themes

When viewing a document, you can switch between **4 beautiful themes** using the Theme dropdown:

### 1. **Notion** 
- **Inspired by**: Notion.so's reading experience
- **Width**: Medium (max-w-2xl) - comfortable reading width
- **Color Scheme**: Slate gray tones
- **Best for**: General reading, blog posts, documentation
- **Feel**: Clean, minimal, focused

### 2. **Medium**
- **Inspired by**: Medium.com's typography
- **Width**: Wide (max-w-3xl) - slightly wider for articles
- **Color Scheme**: Stone/warm gray tones
- **Best for**: Long-form articles, essays, narratives
- **Feel**: Warm, engaging, literary

### 3. **Documentation**
- **Inspired by**: Technical documentation sites
- **Width**: Extra wide (max-w-4xl) - maximum content space
- **Color Scheme**: Neutral gray tones
- **Best for**: API docs, technical guides, comprehensive references
- **Feel**: Professional, comprehensive, information-dense

### 4. **Minimal**
- **Inspired by**: Minimalist design principles
- **Width**: Narrow (max-w-2xl) - ultra-focused
- **Font Size**: Smaller (prose-sm) - condensed
- **Color Scheme**: Plain grayscale
- **Best for**: Code-heavy content, quick references, distraction-free reading
- **Feel**: Pure, distraction-free, lightweight

---

## 🌓 Dark Mode

Readify now includes a **beautiful dark theme** for comfortable reading at night.

### How to Toggle Dark Mode
- Click the **Moon/Sun icon** in the header (top right)
- Your preference is saved automatically
- System preference is detected on first visit

### Dark Mode Features
- ✨ Optimized colors for reduced eye strain
- 🎨 Consistent dark theme across all pages
- 📱 Responsive dark mode on mobile/tablet
- ⚡ Smooth transitions between light and dark
- 💾 Persists your preference in localStorage

### Supported Everywhere
- Landing page
- Upload/Paste/GitHub import pages
- Document viewer
- Dashboard
- Merge interface
- All components and UI elements

---

## 📖 Left-Side Navigation

### Document Viewer
When viewing a document with a merged/chapter structure:
- **Chapter List** appears on the right sidebar (desktop only)
- Shows all chapters with word counts
- Click to jump to any chapter
- Visual indicator of current chapter

### Regular Documents  
When viewing single documents:
- **Table of Contents** appears on the right sidebar (desktop only)
- Auto-generated from H1-H6 headings
- Click to jump to sections
- Responsive on all devices

### Merge Page
- **Process Steps** on the left sidebar (desktop only)
- Shows your progress: Title → Upload → Arrange → Merge
- Live statistics: Files added, total size
- Visual step indicator

---

## 🧠 Intelligent File Sorting

When merging documents, Readify **automatically organizes files** in logical reading order:

### Auto-Detection Categories
1. **📖 Start** - README, Introduction, Getting Started
2. **⚙️ Setup** - Installation, Configuration, Prerequisites
3. **🗺️ Guide** - Tutorials, Walkthroughs, Examples
4. **💡 Usage** - Features, How it works, Basics
5. **🚀 Advanced** - Architecture, Optimization, Best Practices
6. **📚 Reference** - API, Documentation, Endpoints
7. **🆘 Help** - Troubleshooting, FAQ, Common Issues
8. **💻 Examples** - Code samples, Use cases
9. **📎 Appendix** - Additional, Supplementary
10. **⏱️ History** - Changelog, Releases, Migration
11. **⚖️ Legal** - License, Contributing, Code of Conduct

### How It Works
- Files are analyzed by filename
- Automatically sorted by category
- Visual badges show each file's category
- "Re-sort" button to reapply intelligent sorting
- Manual drag-and-drop override available

---

## 🎯 Modern Typography

All content uses the **Inter font** (standard SaaS font used by Stripe, Vercel, Linear):

- Professional and clean
- Optimized for screens
- Better readability
- Modern aesthetic
- Code uses JetBrains Mono

### Typography Features
- Improved letter spacing on headings
- Better line heights for readability
- Proper text color hierarchy
- Enhanced emphasis with font weights
- Beautiful blockquotes
- Proper list formatting

---

## ✨ Premium Features

### Reading Experience
- ⏱️ Automatic reading time estimation
- 📊 Word count tracking
- 📍 Anchor links to headings
- 🔄 Smooth scroll-to behavior
- 📈 Reading progress bar

### Sharing & Management
- 🔗 Unique URLs for each document
- 💾 One-click copy sharing link
- 📋 Dashboard for all documents
- 🔍 Search documents by title
- 🗑️ Delete documents anytime
- 📱 Fully responsive design

### Code Handling
- 🎨 Syntax highlighting with 100+ languages
- 📋 Copy button on code blocks
- 🌙 Beautiful code block styling
- 📦 Language detection

---

## 🚀 Getting Started

1. **Create a Document**
   - Upload a file (/upload)
   - Paste content (/paste)
   - Import GitHub README (/github)
   - Merge multiple files (/merge)

2. **Customize Reading**
   - Switch themes from the dropdown
   - Toggle dark mode from the header
   - Use left sidebar for navigation

3. **Share & Manage**
   - Click Share to copy document link
   - Visit /dashboard to manage all docs
   - Search, organize, and delete as needed

---

All features are **production-ready**, **fully responsive**, and **zero backend required**!
