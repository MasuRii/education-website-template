import { useStore } from '@nanostores/react';
import React, { useState } from 'react';

import { addToast } from '../stores/toastStore';
import { error,isLoading, login } from '../stores/userStore';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Input } from './ui/Input';

export const LoginContent: React.FC = () => {
  const $isLoading = useStore(isLoading);
  const base = import.meta.env.BASE_URL;
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await login(formData.email);
    
    if (!error.get()) {
      addToast({
        message: 'Welcome back! You have successfully logged in.',
        type: 'success'
      });
      // Redirect to dashboard
      window.location.href = `${base}/dashboard`;
    } else {
      addToast({
        message: error.get() || 'Login failed. Please check your credentials.',
        type: 'error'
      });
    }
  };

  const handleDemoLogin = async () => {
    const demoEmail = 'alice.johnson@example.com';
    setFormData({ email: demoEmail, password: 'password123' });
    await login(demoEmail);
    addToast({
      message: 'Logged in with demo account.',
      type: 'success'
    });
    window.location.href = `${base}/dashboard`;
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold text-text-primary mb-2">Welcome Back</h2>
            <p className="text-text-secondary">Sign in to continue your learning journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Email Address</label>
              <Input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                required
                disabled={$isLoading}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-text-primary">Password</label>
                <a href="#" className="text-xs text-brand-primary hover:underline">Forgot password?</a>
              </div>
              <Input 
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                required
                disabled={$isLoading}
              />
            </div>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-full"
              isLoading={$isLoading}
              disabled={$isLoading}
            >
              Sign In
            </Button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border-subtle"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-surface-primary px-2 text-text-tertiary font-medium">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" type="button" className="gap-2">
                <span>Google</span>
              </Button>
              <Button variant="outline" type="button" className="gap-2">
                <span>GitHub</span>
              </Button>
            </div>
          </form>

          <div className="mt-8 pt-8 border-t border-border-subtle text-center">
            <p className="text-sm text-text-secondary mb-4">
              Don&apos;t have an account? <a href="#" className="text-brand-primary font-bold hover:underline">Sign up</a>
            </p>
            
            <div className="p-4 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
              <p className="text-xs text-brand-primary font-medium mb-2 uppercase tracking-wider">Demo Mode</p>
              <p className="text-sm text-text-secondary mb-3">Want to explore? Use the demo account to see the full platform experience.</p>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full border-brand-primary/20 text-brand-primary hover:bg-brand-primary/10"
                onClick={handleDemoLogin}
                disabled={$isLoading}
              >
                Use Demo Account
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
