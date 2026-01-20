import {
  Award,
  Bell,
  BookOpen,
  Camera,
  CheckCircle,
  LogOut,
  Mail,
  Search,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FadeIn, SlideIn, StaggerContainer } from '../animations';
import { CourseCard } from '../components/Features';
import {
  Avatar,
  Button,
  Card,
  CourseCardSkeleton,
  CoursesIllustration,
  EmptyState,
  GeneralIllustration,
  HoverCard,
  Input,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/UI';
import { useToast } from '../context/ToastContext';
import { useCourses } from '../hooks/useCourses';
import { useProgressStore } from '../store/useProgressStore';
import { useUserStore } from '../store/useUserStore';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, hasHydrated } = useUserStore();
  const { courses, loading: coursesLoading } = useCourses();
  const { courseProgress } = useProgressStore();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);

  const enrolledCoursesData = useMemo(() => {
    if (!user) return [];
    return courses.filter((course) => user.enrolledCourses.includes(course.id));
  }, [courses, user]);

  const completedCoursesData = useMemo(() => {
    if (!user) return [];
    return courses.filter((course) =>
      user.completedCourses.includes(course.id)
    );
  }, [courses, user]);

  if (!hasHydrated) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="animate-pulse space-y-8">
          <div className="space-y-2">
            <div className="h-8 w-64 bg-surface-tertiary rounded" />
            <div className="h-4 w-96 bg-surface-tertiary rounded" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="h-96 bg-surface-tertiary rounded-xl" />
            <div className="md:col-span-2 h-96 bg-surface-tertiary rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          illustration={<GeneralIllustration />}
          title="Profile"
          description="Please log in to view and manage your profile settings."
          action={
            <Button onClick={() => navigate('/login')} size="lg">
              Log In Now
            </Button>
          }
        />
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate save delay in development
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    setIsSaving(false);
    addToast('Profile settings saved successfully!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <SlideIn direction="down">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary">
              Account Settings
            </h1>
            <p className="text-text-secondary mt-1">
              Manage your personal information and account preferences.
            </p>
          </div>
        </SlideIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <SlideIn direction="left" className="md:col-span-1">
            <Card className="p-6 text-center h-full">
              <div className="relative inline-block mb-4 group cursor-pointer">
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  size="2xl"
                  className="ring-4 ring-brand-primary-subtle transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera size={24} className="text-text-inverse" />
                </div>
                <div className="absolute bottom-0 right-0 p-1.5 bg-surface-primary rounded-full shadow-sm border border-border-primary">
                  <div className="bg-brand-primary p-1 rounded-full text-white">
                    <UserIcon size={12} />
                  </div>
                </div>
              </div>
              <h2 className="text-xl font-bold text-text-primary">{user.name}</h2>
              <p className="text-sm text-text-tertiary mb-4 capitalize">
                {user.role}
              </p>

              <div className="flex flex-col gap-2 mt-6">
                <div className="flex items-center justify-between text-sm py-2 border-b border-border-primary text-text-secondary">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-brand-primary" />
                    <span>Enrolled</span>
                  </div>
                  <span className="font-semibold text-text-primary">
                    {user.enrolledCourses.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm py-2 border-b border-border-primary text-text-secondary">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-success" />
                    <span>Completed</span>
                  </div>
                  <span className="font-semibold text-text-primary">
                    {user.completedCourses.length}
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-8 text-error border-error-light hover:bg-error-light hover:text-error-dark"
                onClick={handleLogout}
              >
                <LogOut size={18} className="mr-2" />
                Sign Out
              </Button>
            </Card>
          </SlideIn>

          {/* Profile Content */}
          <SlideIn direction="up" className="md:col-span-2">
            <Tabs
              defaultValue="personal"
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="mb-6 flex-wrap h-auto bg-surface-secondary/50 p-1 border border-border-primary">
                <TabsTrigger value="personal">Personal info</TabsTrigger>
                <TabsTrigger value="learning">My Learning</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <FadeIn>
                  <Card className="p-6">
                    <form onSubmit={handleSave} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-text-primary">
                            Full Name
                          </label>
                          <Input
                            defaultValue={user.name}
                            placeholder="Your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-text-primary">
                            Email Address
                          </label>
                          <Input
                            defaultValue={user.email}
                            placeholder="Your email"
                            type="email"
                            disabled
                          />
                          <p className="text-xs text-text-tertiary italic">
                            Email cannot be changed.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-text-primary">
                          Bio
                        </label>
                        <textarea
                          className="w-full min-h-[100px] px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary border-border-primary bg-surface-primary text-text-primary"
                          placeholder="Tell us about yourself..."
                          defaultValue="Eager learner and education enthusiast."
                        />
                      </div>

                      <div className="pt-4 border-t border-border-primary flex justify-end">
                        <Button type="submit" isLoading={isSaving}>
                          Save Changes
                        </Button>
                      </div>
                    </form>
                  </Card>
                </FadeIn>
              </TabsContent>

              <TabsContent value="learning">
                <FadeIn>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-text-primary">
                        Enrolled Courses
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate('/my-courses')}
                      >
                        View All <Search size={14} className="ml-1" />
                      </Button>
                    </div>

                    {coursesLoading ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                        {Array.from({ length: 2 }).map((_, i) => (
                          <CourseCardSkeleton key={i} />
                        ))}
                      </div>
                    ) : enrolledCoursesData.length > 0 ? (
                      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                        {enrolledCoursesData.slice(0, 4).map((course) => (
                          <SlideIn key={course.id} direction="up">
                            <CourseCard
                              course={course}
                              progress={courseProgress[course.id] || 0}
                            />
                          </SlideIn>
                        ))}
                      </StaggerContainer>
                    ) : (
                      <EmptyState
                        illustration={<CoursesIllustration />}
                        title="No courses yet"
                        description="Start your learning journey by exploring our courses."
                        action={
                          <Button
                            variant="outline"
                            onClick={() => navigate('/courses')}
                          >
                            Browse Courses
                          </Button>
                        }
                        className="p-12 border-dashed border-2"
                      />
                    )}
                  </div>
                </FadeIn>
              </TabsContent>

              <TabsContent value="certificates">
                <FadeIn>
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-text-primary">
                      Earned Certificates
                    </h3>

                    {coursesLoading ? (
                      <div className="flex justify-center py-12">
                        <Spinner size="md" />
                      </div>
                    ) : completedCoursesData.length > 0 ? (
                      <StaggerContainer className="grid grid-cols-1 gap-4">
                        {completedCoursesData.map((course) => (
                          <SlideIn key={`cert-${course.id}`} direction="up">
                            <HoverCard className="p-4 flex items-center justify-between border-brand-primary/20 bg-brand-primary-subtle/20">
                              <div className="flex items-center gap-4">
                                <div className="p-2 bg-brand-primary-subtle text-brand-primary rounded-lg">
                                  <Award size={20} />
                                </div>
                                <div>
                                  <h4 className="font-bold text-text-primary text-sm">
                                    {course.title}
                                  </h4>
                                  <p className="text-xs text-text-tertiary">
                                    Verified Certificate of Completion
                                  </p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                className="bg-surface-primary"
                              >
                                Download
                              </Button>
                            </HoverCard>
                          </SlideIn>
                        ))}
                      </StaggerContainer>
                    ) : (
                      <EmptyState
                        illustration={<GeneralIllustration />}
                        title="No certificates yet"
                        description="Complete a course 100% to earn your first certificate."
                        className="p-12 border-dashed border-2"
                      />
                    )}
                  </div>
                </FadeIn>
              </TabsContent>

              <TabsContent value="security">
                <FadeIn>
                  <Card className="p-6">
                    <h3 className="text-lg font-bold text-text-primary mb-6">
                      Password & Security
                    </h3>

                    <form onSubmit={handleSave} className="space-y-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-text-primary">
                            Current Password
                          </label>
                          <Input type="password" placeholder="••••••••" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-text-primary">
                            New Password
                          </label>
                          <Input type="password" placeholder="••••••••" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-text-primary">
                            Confirm New Password
                          </label>
                          <Input type="password" placeholder="••••••••" />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border-primary flex justify-end">
                        <Button type="submit" isLoading={isSaving}>
                          Update Password
                        </Button>
                      </div>
                    </form>

                    <div className="mt-8 pt-8 border-t border-border-primary">
                      <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-secondary border border-border-primary">
                        <div className="p-2 bg-surface-primary rounded-lg text-text-secondary shadow-sm">
                          <Shield size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-text-primary">
                            Two-Factor Authentication
                          </h4>
                          <p className="text-sm text-text-secondary mb-3">
                            Add an extra layer of security to your account.
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-surface-primary"
                          >
                            Enable 2FA
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </FadeIn>
              </TabsContent>

              <TabsContent value="notifications">
                <FadeIn>
                  <Card className="p-6">
                    <h3 className="text-lg font-bold text-text-primary mb-6">
                      Notification Preferences
                    </h3>

                    <div className="space-y-6">
                      {[
                        {
                          title: 'Course Updates',
                          desc: 'Get notified when new lessons are added.',
                          icon: BookOpen,
                        },
                        {
                          title: 'Direct Messages',
                          desc: 'Receive notifications for messages from instructors.',
                          icon: Mail,
                        },
                        {
                          title: 'Promotions',
                          desc: 'Hear about new courses and special offers.',
                          icon: Bell,
                        },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="flex items-center justify-between py-2"
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1 p-1.5 bg-brand-primary-subtle text-brand-primary rounded-lg">
                              <item.icon size={16} />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-text-primary">
                                {item.title}
                              </h4>
                              <p className="text-xs text-text-tertiary">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                          <div className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked={item.title !== 'Promotions'}
                            />
                            <div className="w-11 h-6 bg-surface-tertiary peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-primary-subtle rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-text-inverse after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-primary after:border-border-primary after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary"></div>
                          </div>
                        </div>
                      ))}

                      <div className="pt-6 border-t border-border-primary flex justify-end">
                        <Button
                          onClick={handleSave}
                          isLoading={isSaving}
                        >
                          Save Preferences
                        </Button>
                      </div>
                    </div>
                  </Card>
                </FadeIn>
              </TabsContent>
            </Tabs>
          </SlideIn>
      </StaggerContainer>
    </div>
  );
};

export default Profile;
