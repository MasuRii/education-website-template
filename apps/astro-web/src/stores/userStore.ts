import { persistentAtom } from '@nanostores/persistent';
import { atom, computed } from 'nanostores';

import type { User } from '../types/user';

export const user = persistentAtom<User | null>('user-data', null, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const isAuthenticated = computed(user, (u) => u !== null);
export const isLoading = atom<boolean>(false);
export const error = atom<string | null>(null);

export const login = async (email: string) => {
  if (isLoading.get()) return;
  isLoading.set(true);
  error.set(null);
  
  try {
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const isAdmin = email === 'alice.johnson@example.com';
    const mockUser: User = {
      id: isAdmin ? 'user-1' : 'mock-user-1',
      email,
      name: isAdmin ? 'Alice Johnson' : (email.split('@')[0] ?? 'User'),
      avatar: isAdmin 
        ? 'https://i.pravatar.cc/150?u=user-1'
        : `https://ui-avatars.com/api/?name=${email.split('@')[0] ?? 'User'}&background=random`,
      role: isAdmin ? 'admin' : 'student',
      enrolledCourses: isAdmin 
        ? ['bc2f1680-4a7c-44f1-849f-eef2c9f8f4d1', '5d0d8dd7-4bab-40aa-adde-54f7a95cfa13', 'ce65cc10-431c-480a-996d-4a903b1d64a2']
        : [],
      completedCourses: isAdmin
        ? ['bc2f1680-4a7c-44f1-849f-eef2c9f8f4d1', '5d0d8dd7-4bab-40aa-adde-54f7a95cfa13']
        : [],
      wishlist: isAdmin
        ? ['407e32a6-2917-48f5-9302-398284693b27']
        : [],
      createdAt: new Date().toISOString(),
    };

    user.set(mockUser);
  } catch (e) {
    error.set(e instanceof Error ? e.message : 'Login failed');
  } finally {
    isLoading.set(false);
  }
};

export const logout = () => {
  user.set(null);
};

export const enrollInCourse = (courseId: string) => {
  const currentUser = user.get();
  if (!currentUser) return;
  
  if (currentUser.enrolledCourses.includes(courseId)) return;
  
  user.set({
    ...currentUser,
    enrolledCourses: [...currentUser.enrolledCourses, courseId]
  });
};

export const completeCourse = (courseId: string) => {
  const currentUser = user.get();
  if (!currentUser) return;
  
  if (currentUser.completedCourses.includes(courseId)) return;
  
  user.set({
    ...currentUser,
    completedCourses: [...currentUser.completedCourses, courseId]
  });
};
