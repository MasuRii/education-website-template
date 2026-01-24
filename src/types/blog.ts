import { Instructor } from './instructor';

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  image: string;
  date: string;
  authorId: string;
  author?: Instructor;
  categoryId: string;
  category?: Category;
  tags?: string[];
}
