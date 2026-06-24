export interface DocumentChapter {
  id: string;
  title: string;
  content: string;
  sourceFile?: string;
  wordCount: number;
}

export interface Document {
  id: string;
  title: string;
  content: string;
  contentType: 'markdown' | 'text' | 'github';
  theme: Theme;
  createdAt: Date;
  updatedAt: Date;
  sourceUrl?: string;
  chapters?: DocumentChapter[];
  isMerged?: boolean;
}

export type Theme = 'notion' | 'medium' | 'documentation' | 'minimal';

export interface DocumentMetadata {
  id: string;
  title: string;
  contentType: 'markdown' | 'text' | 'github';
  createdAt: string;
  wordCount: number;
  chapterCount?: number;
  isMerged?: boolean;
}
