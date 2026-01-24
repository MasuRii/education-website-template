import { User } from '@/types';

const AUTH_STORAGE_KEY = 'eduplatform_auth_user';

/**
 * Mock users for demonstration purposes
 */
export const MOCK_USERS: User[] = [
  {
    id: 'user-student',
    name: 'Alex Student',
    email: 'student@example.com',
    role: 'student',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Junior web development student at EduPlatform. Passionate about Next.js and Tailwind CSS.',
    enrolledCourses: [
      'nextjs-basics',
      'typescript-mastery',
      'tailwind-layout-mastery',
    ],
  },
  {
    id: 'user-instructor',
    name: 'Dr. Sarah Smith',
    email: 'instructor@example.com',
    role: 'instructor',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Professor of Computer Science with 15 years of experience. Lead instructor for Advanced React and System Design.',
    teachingCourses: [
      'advanced-react',
      'system-design',
      'backend-architecture',
    ],
  },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock authentication service that simulates network delays and uses localStorage for persistence
 */
export const authService = {
  /**
   * Simulates a login request
   */
  async login(email: string, _password?: string): Promise<User> {
    await sleep(800); // Simulate network delay

    // In this mock implementation, any user in MOCK_USERS can log in with any password
    const user = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (!user) {
      throw new Error(
        'Invalid email or password. Hint: use student@example.com or instructor@example.com'
      );
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    }

    return user;
  },

  /**
   * Simulates a signup request
   */
  async signup(data: Partial<User> & { password?: string }): Promise<User> {
    await sleep(800);

    const newUser: User = {
      id: `user-${Math.random().toString(36).substring(2, 11)}`,
      name: data.name || 'New User',
      email: data.email || '',
      role: data.role || 'student',
      image:
        data.image ||
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name || 'default'}`,
      bio: data.bio || '',
      enrolledCourses: [],
      teachingCourses: data.role === 'instructor' ? [] : undefined,
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    }

    return newUser;
  },

  /**
   * Simulates a logout request
   */
  async logout(): Promise<void> {
    await sleep(300);
    this.clearStorage();
  },

  /**
   * Simulates a profile update
   */
  async updateProfile(data: Partial<User>): Promise<User> {
    await sleep(500);
    const currentUser = this.getCurrentUser();

    if (!currentUser) {
      throw new Error('Not authenticated');
    }

    const updatedUser = { ...currentUser, ...data };

    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
    }

    return updatedUser;
  },

  /**
   * Retrieves the currently logged in user from storage
   */
  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;

    // Check sessionStorage first, then localStorage
    const storedUser =
      sessionStorage.getItem(AUTH_STORAGE_KEY) ||
      localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedUser) return null;

    try {
      return JSON.parse(storedUser) as User;
    } catch (e) {
      console.error('Failed to parse stored user', e);
      return null;
    }
  },

  /**
   * Clears user from both storage types
   */
  clearStorage(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  },

  /**
   * Checks if a user is currently authenticated
   */
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  },
};
