import { Category } from '../types';
import api from './api';

/**
 * Cache for category data.
 */
const cache: Record<string, Category[]> = {};

/**
 * Fetches all categories from the static dataset.
 */
export const fetchCategories = async (): Promise<Category[]> => {
  if (cache['categories.json']) {
    return cache['categories.json'];
  }

  const response = await api.get<Category[]>('categories.json');
  cache['categories.json'] = response.data;
  return response.data;
};

/**
 * Fetches a single category by its unique ID.
 * @param id - The UUID of the category.
 */
export const fetchCategoryById = async (id: string): Promise<Category | null> => {
  const categories = await fetchCategories();
  return categories.find((category) => category.id === id) || null;
};

/**
 * Fetches a single category by its slug.
 * @param slug - The URL-friendly slug of the category.
 */
export const fetchCategoryBySlug = async (slug: string): Promise<Category | null> => {
  const categories = await fetchCategories();
  return categories.find((category) => category.slug === slug) || null;
};

export default {
  fetchCategories,
  fetchCategoryById,
  fetchCategoryBySlug,
};
