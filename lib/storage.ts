import { Document, DocumentMetadata } from './types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'docify_documents';
const METADATA_KEY = 'docify_metadata';

function getStorage(): Document[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveStorage(documents: Document[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
}

function updateMetadata(): void {
  if (typeof window === 'undefined') return;
  const documents = getStorage();
  const metadata: DocumentMetadata[] = documents.map(doc => ({
    id: doc.id,
    title: doc.title,
    contentType: doc.contentType,
    createdAt: new Date(doc.createdAt).toISOString(),
    wordCount: doc.content.split(/\s+/).length,
  }));
  localStorage.setItem(METADATA_KEY, JSON.stringify(metadata));
}

export function createDocument(
  content: string,
  title: string,
  contentType: 'markdown' | 'text' | 'github',
  sourceUrl?: string
): Document {
  const document: Document = {
    id: uuidv4(),
    title,
    content,
    contentType,
    theme: 'notion',
    createdAt: new Date(),
    updatedAt: new Date(),
    sourceUrl,
  };

  const documents = getStorage();
  documents.push(document);
  saveStorage(documents);
  updateMetadata();

  return document;
}

export function getDocument(id: string): Document | null {
  const documents = getStorage();
  return documents.find(doc => doc.id === id) || null;
}

export function getAllDocuments(): Document[] {
  return getStorage();
}

export function deleteDocument(id: string): void {
  const documents = getStorage();
  const filtered = documents.filter(doc => doc.id !== id);
  saveStorage(filtered);
  updateMetadata();
}

export function updateDocumentTheme(id: string, theme: 'notion' | 'medium' | 'documentation' | 'minimal'): void {
  const documents = getStorage();
  const doc = documents.find(d => d.id === id);
  if (doc) {
    doc.theme = theme;
    doc.updatedAt = new Date();
    saveStorage(documents);
  }
}

export function searchDocuments(query: string): Document[] {
  const documents = getStorage();
  const lowerQuery = query.toLowerCase();
  return documents.filter(
    doc =>
      doc.title.toLowerCase().includes(lowerQuery) ||
      doc.content.toLowerCase().includes(lowerQuery)
  );
}
