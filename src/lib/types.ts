
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type LibraryItemCategory = 'effect' | 'component' | 'snippet' | 'automation';

export type LibraryItem = {
  id: string;
  name: string;
  description: string;
  category: LibraryItemCategory;
  technologies: string[];
  tags: string[];
  code: string;
  preview?: ReactNode;
  implementationNotes: string;
  variations: string;
  icon: LucideIcon;
};
