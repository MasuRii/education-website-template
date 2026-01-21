import { useStore } from '@nanostores/react';
import React, { useState } from 'react';

import { reducedMotionStore, toggleReducedMotion } from '../stores/accessibilityStore';
import { addToast } from '../stores/toastStore';
import { user } from '../stores/userStore';
import type { User } from '../types/user';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Input } from './ui/Input';

export const ProfileContent: React.FC = () => {
  const $user = useStore(user);
  const isReducedMotion = useStore(reducedMotionStore);
  
  // Mock user if not authenticated
  const currentUser: User = $user || {
    id: 'user-1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    avatar: 'https://i.pravatar.cc/150?u=user-1',
    role: 'admin',
    enrolledCourses: ['bc2f1680-4a7c-44f1-849f-eef2c9f8f4d1', '5d0d8dd7-4bab-40aa-adde-54f7a95cfa13', 'ce65cc10-431c-480a-996d-4a903b1d64a2'],
    completedCourses: ['bc2f1680-4a7c-44f1-849f-eef2c9f8f4d1', '5d0d8dd7-4bab-40aa-adde-54f7a95cfa13'],
    wishlist: ['407e32a6-2917-48f5-9302-398284693b27'],
    createdAt: new Date(2023, 5, 15).toISOString(),
  };

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
  });

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate update
    if ($user) {
      user.set({
        ...$user,
        name: formData.name,
        email: formData.email,
      });
    }
    
    setIsEditing(false);
    addToast({
      message: 'Your profile has been successfully updated.',
      type: 'success'
    });
  };

  const stats = [
    { label: 'Courses Enrolled', value: currentUser.enrolledCourses.length, icon: '📚' },
    { label: 'Courses Completed', value: currentUser.completedCourses.length, icon: '✅' },
    { label: 'Member Since', value: new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), icon: '📅' },
    { label: 'Certificates', value: currentUser.completedCourses.length, icon: '🏆' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Sidebar: Profile Summary */}
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="relative inline-block mb-6">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-32 h-32 rounded-full border-4 border-brand-primary/10 mx-auto object-cover"
              />
              <div className="absolute bottom-1 right-1 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center border-4 border-surface-primary cursor-pointer hover:bg-brand-primary-dark transition-colors">
                <span className="text-xs">✏️</span>
              </div>
            </div>
            <h2 className="text-2xl font-display font-bold text-text-primary mb-1">
              {currentUser.name}
            </h2>
            <p className="text-text-secondary mb-4">{currentUser.email}</p>
            <Badge variant="primary" className="uppercase tracking-wider">
              {currentUser.role}
            </Badge>
            
            <div className="mt-8 pt-8 border-t border-border-subtle grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-text-primary">{currentUser.enrolledCourses.length}</p>
                <p className="text-xs text-text-tertiary uppercase font-medium">Enrolled</p>
              </div>
              <div className="text-center border-l border-border-subtle">
                <p className="text-2xl font-bold text-text-primary">{currentUser.completedCourses.length}</p>
                <p className="text-xs text-text-tertiary uppercase font-medium">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-bold text-text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: 'Learning Dashboard', icon: '📊', href: '/dashboard' },
                { label: 'My Courses', icon: '📖', href: '/my-courses' },
                { label: 'Wishlist', icon: '❤️', href: '/my-courses' },
                { label: 'Settings', icon: '⚙️', href: '#settings' },
              ].map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.href} 
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-secondary text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    <span>{link.icon}</span>
                    <span className="text-sm font-medium">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Main Content: Info and Settings */}
      <div className="lg:col-span-2 space-y-8">
        {/* Learning Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-secondary flex items-center justify-center text-xl">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-secondary">{stat.label}</p>
                  <p className="text-xl font-bold text-text-primary">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Profile Information */}
        <Card>
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-text-primary">Profile Information</h3>
              {!isEditing && (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </Button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-primary">Full Name</label>
                    <Input 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-primary">Email Address</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" type="button" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit">
                    Save Changes
                  </Button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm font-medium text-text-tertiary mb-1">Full Name</p>
                  <p className="text-text-primary font-medium">{currentUser.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-tertiary mb-1">Email Address</p>
                  <p className="text-text-primary font-medium">{currentUser.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-tertiary mb-1">Role</p>
                  <p className="text-text-primary font-medium capitalize">{currentUser.role}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-tertiary mb-1">Location</p>
                  <p className="text-text-primary font-medium">San Francisco, CA</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card id="settings">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold text-text-primary mb-8">Account Settings</h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-surface-secondary/50 rounded-xl">
                <div>
                  <p className="font-bold text-text-primary">Reduced Motion</p>
                  <p className="text-sm text-text-secondary">Minimize animations and transitions throughout the site.</p>
                </div>
                <Button 
                  variant={isReducedMotion ? 'primary' : 'outline'} 
                  size="sm"
                  onClick={toggleReducedMotion}
                >
                  {isReducedMotion ? 'Enabled' : 'Disabled'}
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-surface-secondary/50 rounded-xl">
                <div>
                  <p className="font-bold text-text-primary">Change Password</p>
                  <p className="text-sm text-text-secondary">Update your account security.</p>
                </div>
                <Button variant="outline" size="sm">Update</Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-surface-secondary/50 rounded-xl">
                <div>
                  <p className="font-bold text-text-primary">Notifications</p>
                  <p className="text-sm text-text-secondary">Manage your email preferences.</p>
                </div>
                <Button variant="outline" size="sm">Configure</Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-error/5 rounded-xl border border-error/10">
                <div>
                  <p className="font-bold text-error">Delete Account</p>
                  <p className="text-sm text-text-secondary">Permanently remove your data.</p>
                </div>
                <Button variant="outline" size="sm" className="text-error border-error/20 hover:bg-error/10">Delete</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
