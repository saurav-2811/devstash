export interface User {
  id: string;
  email: string;
  name: string;
  isPro: boolean;
}

export interface ItemType {
  id: string;
  name: string;
  icon: string;
  color: string;
  isSystem: boolean;
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  isFavorite: boolean;
}

export interface Tag {
  id: string;
  name: string;
}

export interface Item {
  id: string;
  title: string;
  contentType: 'text' | 'file';
  content?: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  url?: string;
  description?: string;
  isFavorite: boolean;
  isPinned: boolean;
  language?: string;
  typeId: string;
  collectionId?: string;
  tags: Tag[];
  createdAt: Date;
  updatedAt: Date;
}

export const MOCK_USER: User = {
  id: 'user-1',
  email: 'john@example.com',
  name: 'John Doe',
  isPro: true,
};

export const MOCK_ITEM_TYPES: ItemType[] = [
  { id: 'type-snippets', name: 'Snippets', icon: 'code', color: '#3b82f6', isSystem: true },
  { id: 'type-prompts', name: 'Prompts', icon: 'sparkles', color: '#a855f7', isSystem: true },
  { id: 'type-commands', name: 'Commands', icon: 'terminal', color: '#10b981', isSystem: true },
  { id: 'type-notes', name: 'Notes', icon: 'file-text', color: '#f59e0b', isSystem: true },
  { id: 'type-files', name: 'Files', icon: 'file', color: '#6b7280', isSystem: true },
  { id: 'type-images', name: 'Images', icon: 'image', color: '#ec4899', isSystem: true },
  { id: 'type-links', name: 'Links', icon: 'link', color: '#06b6d4', isSystem: true },
];

export const MOCK_COLLECTIONS: Collection[] = [
  { id: 'coll-1', name: 'React Patterns', description: 'Common React patterns and hooks', isFavorite: true },
  { id: 'coll-2', name: 'Context Files', description: 'AI context files for projects', isFavorite: true },
  { id: 'coll-3', name: 'Git Commands', description: 'Frequently used git commands', isFavorite: true },
  { id: 'coll-4', name: 'Python Snippets', description: 'Useful Python code snippets', isFavorite: false },
  { id: 'coll-5', name: 'Interview Prep', description: 'Technical interview preparation', isFavorite: false },
  { id: 'coll-6', name: 'AI Prompts', description: 'Curated AI prompts for coding', isFavorite: false },
];

export const MOCK_TAGS: Record<string, Tag> = {
  react: { id: 'tag-react', name: 'react' },
  auth: { id: 'tag-auth', name: 'auth' },
  hooks: { id: 'tag-hooks', name: 'hooks' },
  python: { id: 'tag-python', name: 'python' },
  git: { id: 'tag-git', name: 'git' },
};

export const MOCK_ITEMS: Item[] = [
  {
    id: 'item-1',
    title: 'useAuth Hook',
    contentType: 'text',
    content: 'export const useAuth = () => { ... }',
    description: 'Custom authentication hook for React applications',
    isFavorite: true,
    isPinned: true,
    language: 'typescript',
    typeId: 'type-snippets',
    collectionId: 'coll-1',
    tags: [MOCK_TAGS.react, MOCK_TAGS.auth, MOCK_TAGS.hooks],
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
  },
  {
    id: 'item-2',
    title: 'API Error Handling Pattern',
    contentType: 'text',
    content: 'async function fetchWithRetry(...) { ... }',
    description: 'Fetch wrapper with exponential backoff retry logic',
    isFavorite: false,
    isPinned: true,
    language: 'typescript',
    typeId: 'type-snippets',
    collectionId: 'coll-1',
    tags: [MOCK_TAGS.react],
    createdAt: new Date('2026-01-12'),
    updatedAt: new Date('2026-01-12'),
  },
];
