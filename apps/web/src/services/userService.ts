import { Instructor, User } from '../types';
import { fetchWithCache } from './api';

/**
 * Fetches all users from the static dataset.
 */
export const fetchUsers = async (): Promise<User[]> => {
  return fetchWithCache<User[]>('users.json');
};

/**
 * Fetches a single user by their unique ID.
 * @param id - The UUID of the user.
 */
export const fetchUserById = async (id: string): Promise<User | null> => {
  const users = await fetchUsers();
  return users.find((user) => user.id === id) || null;
};

/**
 * Fetches all instructors from the static dataset.
 */
export const fetchInstructors = async (): Promise<Instructor[]> => {
  return fetchWithCache<Instructor[]>('instructors.json');
};

/**
 * Fetches a single instructor by their unique ID.
 * @param id - The UUID of the instructor.
 */
export const fetchInstructorById = async (
  id: string
): Promise<Instructor | null> => {
  const instructors = await fetchInstructors();
  return instructors.find((instructor) => instructor.id === id) || null;
};

export default {
  fetchUsers,
  fetchUserById,
  fetchInstructors,
  fetchInstructorById,
};
