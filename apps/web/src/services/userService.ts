import { Instructor, User } from '../types';
import api from './api';

/**
 * Cache for user and instructor data.
 */
const cache: {
  users?: User[];
  instructors?: Instructor[];
} = {};

/**
 * Fetches all users from the static dataset.
 */
export const fetchUsers = async (): Promise<User[]> => {
  if (cache.users) {
    return cache.users;
  }

  const response = await api.get<User[]>('users.json');
  cache.users = response.data;
  return response.data;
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
  if (cache.instructors) {
    return cache.instructors;
  }

  const response = await api.get<Instructor[]>('instructors.json');
  cache.instructors = response.data;
  return response.data;
};

/**
 * Fetches a single instructor by their unique ID.
 * @param id - The UUID of the instructor.
 */
export const fetchInstructorById = async (id: string): Promise<Instructor | null> => {
  const instructors = await fetchInstructors();
  return instructors.find((instructor) => instructor.id === id) || null;
};

export default {
  fetchUsers,
  fetchUserById,
  fetchInstructors,
  fetchInstructorById,
};
