import { Chrome, Github, Lock, Mail, User as UserIcon } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { FadeIn, SlideIn, StaggerContainer } from '../animations';
import PageTransition from '../components/Layout/PageTransition';
import { Alert, Button, Card, Input } from '../components/UI';
import { useToast } from '../context/ToastContext';
import { useUserStore } from '../store/useUserStore';
import { isRequired, isValidEmail, minLength } from '../utils/validators';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, loginWithSocial, isLoading, error, setError } =
    useUserStore();
  const { addToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setError(null);

    const errors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};

    if (!isRequired(name)) errors.name = 'Full name is required';

    if (!isRequired(email)) errors.email = 'Email is required';
    else if (!isValidEmail(email))
      errors.email = 'Please enter a valid email address';

    if (!isRequired(password)) errors.password = 'Password is required';
    else if (!minLength(password, 6))
      errors.password = 'Password must be at least 6 characters';

    if (!isRequired(confirmPassword))
      errors.confirmPassword = 'Please confirm your password';
    else if (password !== confirmPassword)
      errors.confirmPassword = 'Passwords do not match';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      await register(name, email, password);
      addToast('Account created successfully!', 'success');
      navigate('/dashboard');
    } catch {
      addToast('Failed to create account. Please try again.', 'error');
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setError(null);
    try {
      await loginWithSocial(provider);
      addToast(`Successfully registered with ${provider}!`, 'success');
      navigate('/dashboard');
    } catch {
      addToast(`Failed to register with ${provider}.`, 'error');
    }
  };

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-surface-secondary/50">
        <StaggerContainer className="w-full max-w-md">
          <SlideIn direction="down" className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-primary">Create Account</h1>
            <p className="text-text-secondary mt-2">
              Join thousands of students and start your learning journey today.
            </p>
          </SlideIn>

          <SlideIn direction="up">
            <Card className="p-8 shadow-xl border-none ring-1 ring-border-primary">
              {error && (
                <FadeIn>
                  <Alert
                    variant="error"
                    className="mb-6"
                    onClose={() => setError(null)}
                  >
                    {error}
                  </Alert>
                </FadeIn>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <StaggerContainer>
                  <SlideIn className="mb-6">
                    <Input
                      label="Full Name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      error={formErrors.name}
                      leftIcon={
                        <UserIcon size={18} className="text-text-tertiary" />
                      }
                      className="bg-surface-primary"
                    />
                  </SlideIn>

                  <SlideIn className="mb-6">
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      error={formErrors.email}
                      leftIcon={<Mail size={18} className="text-text-tertiary" />}
                      className="bg-surface-primary"
                    />
                  </SlideIn>

                  <SlideIn className="mb-6">
                    <Input
                      label="Password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={formErrors.password}
                      leftIcon={<Lock size={18} className="text-text-tertiary" />}
                      className="bg-surface-primary"
                    />
                  </SlideIn>

                  <SlideIn className="mb-6">
                    <Input
                      label="Confirm Password"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      error={formErrors.confirmPassword}
                      leftIcon={<Lock size={18} className="text-text-tertiary" />}
                      className="bg-surface-primary"
                    />
                  </SlideIn>

                  <SlideIn>
                    <Button
                      type="submit"
                      className="w-full py-6 text-base font-bold shadow-lg shadow-brand-primary/20"
                      isLoading={isLoading}
                    >
                      Create Account
                    </Button>
                  </SlideIn>

                  <SlideIn className="mt-8 relative py-4">
                    <div
                      className="absolute inset-0 flex items-center"
                      aria-hidden="true"
                    >
                      <div className="w-full border-t border-border-primary"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-surface-primary text-text-tertiary">
                        Or register with
                      </span>
                    </div>
                  </SlideIn>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <SlideIn>
                      <Button
                        variant="outline"
                        className="w-full py-4 border-border-primary hover:bg-surface-secondary hover:border-border-secondary"
                        onClick={() => handleSocialLogin('google')}
                        disabled={isLoading}
                      >
                        <Chrome size={20} className="mr-2 text-text-primary" />
                        <span className="text-text-primary font-medium">
                          Google
                        </span>
                      </Button>
                    </SlideIn>
                    <SlideIn>
                      <Button
                        variant="outline"
                        className="w-full py-4 border-border-primary hover:bg-surface-secondary hover:border-border-secondary"
                        onClick={() => handleSocialLogin('github')}
                        disabled={isLoading}
                      >
                        <Github size={20} className="mr-2 text-text-primary" />
                        <span className="text-text-primary font-medium">
                          GitHub
                        </span>
                      </Button>
                    </SlideIn>
                  </div>
                </StaggerContainer>
              </form>
            </Card>
          </SlideIn>

          <SlideIn
            direction="up"
            delay={0.4}
            className="mt-8 text-center text-sm text-text-secondary"
          >
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-brand-primary hover:text-brand-primary-dark transition-colors"
            >
              Sign in instead
            </Link>
          </SlideIn>
        </StaggerContainer>
      </div>
    </PageTransition>
  );
};

export default Register;
