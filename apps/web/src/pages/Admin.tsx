import {
  BarChart3,
  BookOpen,
  LayoutDashboard,
  MoreVertical,
  Plus,
  Search,
  Settings,
  Users,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ErrorBoundary,
  Input,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/UI';
import { fetchUsers } from '../services/userService';
import { useCourseStore, useUserStore } from '../store';
import { User } from '../types/user';
import { formatCurrency, formatDate } from '../utils';

/**
 * Admin Panel page for managing the platform.
 * Provides an overview of statistics, course management, and user management.
 */
const Admin: React.FC = () => {
  const { user: currentUser, hasHydrated } = useUserStore();
  const {
    courses,
    loadCourses,
    isLoading: coursesLoading,
    initialized: coursesInitialized,
  } = useCourseStore();

  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    let isMounted = true;

    if (coursesInitialized && courses.length === 0) {
      loadCourses();
    } else if (!coursesInitialized && !coursesLoading) {
      loadCourses();
    }

    const loadAllUsers = async () => {
      setUsersLoading(true);
      try {
        const users = await fetchUsers();
        if (isMounted) {
          setAllUsers(users);
        }
      } catch (error) {
        if (isMounted) {
          console.error('Failed to load users:', error);
        }
      } finally {
        if (isMounted) {
          setUsersLoading(false);
        }
      }
    };

    loadAllUsers();

    return () => {
      isMounted = false;
    };
  }, [courses.length, coursesInitialized, coursesLoading, loadCourses]);

  // Derived statistics
  const stats = useMemo(() => {
    try {
      const totalCourses = courses.length;
      const totalUsers = allUsers.length;

      // Mock revenue calculation
      const totalRevenue =
        courses.reduce(
          (acc, course) => acc + course.price * course.enrollmentCount,
          0
        ) * 0.3; // Assuming 30% platform fee
      const totalEnrollments = courses.reduce(
        (acc, course) => acc + course.enrollmentCount,
        0
      );

      return [
        {
          label: 'Total Revenue',
          value: formatCurrency(totalRevenue),
          icon: BarChart3,
          color: 'text-success-dark',
          bg: 'bg-success-light',
        },
        {
          label: 'Total Users',
          value: totalUsers,
          icon: Users,
          color: 'text-info-dark',
          bg: 'bg-info-light',
        },
        {
          label: 'Active Courses',
          value: totalCourses,
          icon: BookOpen,
          color: 'text-brand-primary',
          bg: 'bg-brand-primary-subtle',
        },
        {
          label: 'Total Enrollments',
          value: totalEnrollments,
          icon: LayoutDashboard,
          color: 'text-warning-dark',
          bg: 'bg-warning-light',
        },
      ];
    } catch (error) {
      console.error('Error calculating admin stats:', error);
      return [];
    }
  }, [courses, allUsers]);

  // Filtered lists
  const filteredCourses = useMemo(() => {
    return courses.filter(
      (course) =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.id.includes(searchQuery)
    );
  }, [courses, searchQuery]);

  const filteredUsers = useMemo(() => {
    return allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allUsers, searchQuery]);

  if (!hasHydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-8">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <div className="h-8 w-48 bg-surface-tertiary rounded" />
              <div className="h-4 w-64 bg-surface-tertiary rounded" />
            </div>
            <div className="flex gap-2">
              <div className="h-10 w-24 bg-surface-tertiary rounded" />
              <div className="h-10 w-32 bg-surface-tertiary rounded" />
            </div>
          </div>
          <div className="h-10 w-full bg-surface-tertiary rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-32 bg-surface-tertiary rounded-xl" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-64 bg-surface-tertiary rounded-xl" />
            <div className="h-64 bg-surface-tertiary rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <Settings className="w-16 h-16 text-text-tertiary mb-4" />
        <h2 className="text-2xl font-bold text-text-primary">Access Denied</h2>
        <p className="text-text-secondary mt-2 max-w-md">
          This area is restricted to administrators only. If you believe this is
          an error, please contact support.
        </p>
        <Button className="mt-6" onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Admin Panel</h1>
          <p className="text-text-secondary">Platform management and analytics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Course
          </Button>
        </div>
      </div>

      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="mb-8 overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Course Management</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" forceMount>
          {/* Stats Grid */}
          <ErrorBoundary>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <Card
                  key={stat.label}
                  className="border-none shadow-sm ring-1 ring-border-primary"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-text-tertiary">
                          {stat.label}
                        </p>
                        <p className="text-2xl font-bold text-text-primary mt-1">
                          {stat.value}
                        </p>
                      </div>
                      <div className={`${stat.bg} p-3 rounded-xl`}>
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ErrorBoundary>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Recent Course Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.slice(0, 5).map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center justify-between py-2 border-b border-border-primary last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={course.thumbnail}
                          alt=""
                          className="w-10 h-10 rounded object-cover"
                        />
                        <div>
                          <p className="font-semibold text-sm line-clamp-1">
                            {course.title}
                          </p>
                          <p className="text-xs text-text-tertiary">
                            {course.enrollmentCount} enrollments
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={course.isPublished ? 'success' : 'secondary'}
                      >
                        {course.isPublished ? 'Published' : 'Draft'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">New Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allUsers.slice(0, 5).map((u) => (
                    <div
                      key={u.id}
                      className="flex items-center justify-between py-2 border-b border-border-primary last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar}
                          alt=""
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold text-sm">{u.name}</p>
                          <p className="text-xs text-text-tertiary">{u.email}</p>
                        </div>
                      </div>
                      <p className="text-xs text-text-tertiary font-mono uppercase">
                        {u.role}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="courses" forceMount>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle>Platform Courses</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-tertiary" />
                <Input
                  className="pl-8"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              {coursesLoading ? (
                <div className="flex py-12 items-center justify-center">
                  <Spinner />
                </div>
              ) : (
                <ErrorBoundary>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-text-secondary uppercase bg-surface-secondary">
                        <tr>
                          <th className="px-6 py-3">Course</th>
                          <th className="px-6 py-3">Instructor</th>
                          <th className="px-6 py-3">Level</th>
                          <th className="px-6 py-3">Price</th>
                          <th className="px-6 py-3">Enrollments</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-primary">
                        {filteredCourses.slice(0, 10).map((course) => (
                          <tr
                            key={course.id}
                            className="hover:bg-surface-secondary transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className="font-semibold text-text-primary line-clamp-1">
                                {course.title}
                              </div>
                              <div className="text-xs text-text-tertiary font-mono">
                                {course.id.split('-')[0]}...
                              </div>
                            </td>
                            <td className="px-6 py-4 text-text-secondary">
                              {course.instructorId.split('-')[0]}...
                            </td>
                            <td className="px-6 py-4">
                              <Badge variant="secondary" className="capitalize">
                                {course.level}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 font-medium text-text-primary">
                              {formatCurrency(course.price)}
                            </td>
                            <td className="px-6 py-4 text-text-secondary">
                              {course.enrollmentCount.toLocaleString()}
                            </td>
                            <td className="px-6 py-4">
                              <Badge
                                variant={
                                  course.isPublished ? 'success' : 'secondary'
                                }
                              >
                                {course.isPublished ? 'Published' : 'Draft'}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4 text-text-tertiary" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </ErrorBoundary>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" forceMount>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle>User Directory</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-text-tertiary" />
                <Input
                  className="pl-8"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              {usersLoading ? (
                <div className="flex py-12 items-center justify-center">
                  <Spinner />
                </div>
              ) : (
                <ErrorBoundary>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-text-secondary uppercase bg-surface-secondary">
                        <tr>
                          <th className="px-6 py-3">User</th>
                          <th className="px-6 py-3">Role</th>
                          <th className="px-6 py-3">Enrolled</th>
                          <th className="px-6 py-3">Joined</th>
                          <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-primary">
                        {filteredUsers.slice(0, 10).map((u) => (
                          <tr
                            key={u.id}
                            className="hover:bg-surface-secondary transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={u.avatar}
                                  alt=""
                                  className="w-8 h-8 rounded-full"
                                />
                                <div>
                                  <div className="font-semibold text-text-primary">
                                    {u.name}
                                  </div>
                                  <div className="text-xs text-text-tertiary">
                                    {u.email}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <Badge
                                variant={
                                  u.role === 'admin'
                                    ? 'warning'
                                    : u.role === 'instructor'
                                      ? 'primary'
                                      : 'secondary'
                                }
                                className="capitalize"
                              >
                                {u.role}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 text-text-secondary">
                              {u.enrolledCourses.length} Courses
                            </td>
                            <td className="px-6 py-4 text-text-tertiary">
                              {u.createdAt ? formatDate(u.createdAt) : 'N/A'}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4 text-text-tertiary" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </ErrorBoundary>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
              <BarChart3 className="w-16 h-16 text-text-tertiary mb-4" />
              <h3 className="text-xl font-bold text-text-primary">
                Advanced Analytics
              </h3>
              <p className="text-text-secondary max-w-sm mt-2">
                Detailed platform performance metrics, revenue growth charts,
                and student engagement data will appear here.
              </p>
              <div className="mt-8 flex gap-4">
                <div className="w-32 h-40 bg-surface-secondary rounded-lg flex items-end p-2 gap-1">
                  <div className="w-1/4 bg-brand-primary/20 h-1/2 rounded-t-sm"></div>
                  <div className="w-1/4 bg-brand-primary/40 h-3/4 rounded-t-sm"></div>
                  <div className="w-1/4 bg-brand-primary/60 h-2/3 rounded-t-sm"></div>
                  <div className="w-1/4 bg-brand-primary h-full rounded-t-sm"></div>
                </div>
                <div className="w-32 h-40 bg-surface-secondary rounded-lg flex items-center justify-center p-4">
                  <div className="w-full h-full rounded-full border-[12px] border-brand-primary/10 border-t-brand-primary"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Admin;
