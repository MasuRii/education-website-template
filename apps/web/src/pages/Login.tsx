import { Chrome, Github, Lock, Mail } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { FadeIn, SlideIn, StaggerContainer } from '../animations';
import { Alert, Button, Card, Input } from '../components/UI';
import { useToast } from '../context/ToastContext';
import { useDemoModalStore, useUserStore } from '../store';
import { isRequired, isValidEmail } from '../utils/validators';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginWithSocial, isLoading, error, setError } = useUserStore();
  const { openModal } = useDemoModalStore();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formErrors, setFormErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ||
    '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setError(null);

    const errors: { email?: string; password?: string } = {};
    if (!isRequired(email)) errors.email = 'Email is required';
    else if (!isValidEmail(email))
      errors.email = 'Please enter a valid email address';

    if (!isRequired(password)) errors.password = 'Password is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      await login(email, password);
      addToast('Successfully logged in!', 'success');
      navigate(from, { replace: true });
    } catch {
      addToast('Failed to log in. Please check your credentials.', 'error');
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setError(null);
    try {
      await loginWithSocial(provider);
      addToast(`Successfully logged in with ${provider}!`, 'success');
      navigate(from, { replace: true });
    } catch {
      addToast(`Failed to log in with ${provider}.`, 'error');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-surface-secondary/50">
      <StaggerContainer className="w-full max-w-md">
        <SlideIn direction="down" className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text-primary">Welcome Back</h1>
          <p className="text-text-secondary mt-2">
            Log in to your account to continue your learning journey.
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
                  <div className="space-y-2">
                    <div className="flex items-center justify-between ml-1">
                      <button
                        type="button"
                        onClick={() =>
                          openModal({
                            title: 'Forgot Password',
                            message:
                              'The password recovery system is not available in this demo environment. In a full production application, this would allow users to reset their password via email.',
                          })
                        }
                        className="text-xs font-medium text-brand-primary hover:text-brand-primary-dark transition-colors ml-auto"
                      >
                        Forgot password?
                      </button>
                    </div>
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
                  </div>
                </SlideIn>

                <SlideIn>
                  <Button
                    type="submit"
                    className="w-full py-6 text-base font-bold shadow-lg shadow-brand-primary/20"
                    isLoading={isLoading}
                  >
                    Sign In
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
                      Or continue with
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
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-bold text-brand-primary hover:text-brand-primary-dark transition-colors"
          >
            Sign up for free
          </Link>
        </SlideIn>
      </StaggerContainer>
    </div>
  );
};

export default Login;
