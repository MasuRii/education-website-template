import { useReducedMotion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import { useDemoModalStore } from '../../store';
import Button from '../UI/Button';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { openModal } = useDemoModalStore();

  return (
    <section className="relative bg-brand-primary overflow-hidden">
      {/* Enhanced Background Gradients and Mesh Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-primary to-brand-secondary/30 opacity-90" />
        <div className={`absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[40rem] h-[40rem] bg-brand-primary-light rounded-full blur-[120px] opacity-40 ${shouldReduceMotion ? '' : 'animate-pulse'}`} />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[35rem] h-[35rem] bg-brand-secondary rounded-full blur-[100px] opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-brand-primary-dark/20 rounded-full blur-[150px] opacity-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center">
        <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
          <ScrollTrigger animation="slideUp">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Master New Skills with{' '}
              <span className="text-brand-secondary-light">World-Class</span>{' '}
              Online Learning
            </h1>
          </ScrollTrigger>

          <ScrollTrigger animation="slideUp" delay={0.1}>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0">
              Access thousands of courses from top industry experts and leading
              universities. Start your journey today and transform your career
              with flexible, high-quality education.
            </p>
          </ScrollTrigger>

          <ScrollTrigger animation="slideUp" delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/courses">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto font-bold"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  Explore Courses
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  openModal({
                    title: 'Watch Demo',
                    message:
                      'The platform demo video is not available in this template. In a full production application, this would open a video player showing the platform features in action.',
                  })
                }
                className="w-full sm:w-auto border-white text-white hover:bg-white/10 font-bold"
                leftIcon={<PlayCircle className="w-5 h-5" />}
              >
                Watch Demo
              </Button>
            </div>
          </ScrollTrigger>

          <ScrollTrigger animation="fade" delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-white/80 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-brand-primary"
                      src={`https://i.pravatar.cc/100?u=user${i}`}
                      alt="User"
                    />
                  ))}
                </div>
                <span>Join 50k+ students</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </span>
                <span>4.9/5 Average Rating</span>
              </div>
            </div>
          </ScrollTrigger>
        </div>

        <div className="flex-1 relative">
          <ScrollTrigger animation="slideLeft" delay={0.3}>
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform lg:rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000"
                alt="Students learning"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-white">
                  <p className="text-sm font-semibold mb-1">
                    New Course Available!
                  </p>
                  <p className="text-xs opacity-80 mb-2">
                    Advanced UI/UX Design System Masterclass
                  </p>
                  <Link
                    to="/courses"
                    className="text-xs font-bold text-brand-secondary-light hover:text-brand-secondary transition-colors flex items-center gap-1"
                  >
                    Check it out <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollTrigger>

          {/* Floating cards */}
          <ScrollTrigger
            animation="scale"
            delay={0.5}
            className="absolute -top-6 -right-6 z-20 hidden md:block"
          >
            <div className="bg-surface-primary p-4 rounded-xl shadow-xl border border-border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-success-light rounded-full flex items-center justify-center">
                  <PlayCircle className="w-6 h-6 text-success-dark" />
                </div>
                <div>
                  <p className="text-xs text-text-tertiary font-medium">Completed</p>
                  <p className="text-sm font-bold text-text-primary">
                    Python Basics
                  </p>
                </div>
              </div>
            </div>
          </ScrollTrigger>

          <ScrollTrigger
            animation="scale"
            delay={0.6}
            className="absolute -bottom-6 -left-6 z-20 hidden md:block"
          >
            <div className="bg-surface-primary p-4 rounded-xl shadow-xl border border-border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-info-light rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-info-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-text-tertiary font-medium">Learning</p>
                  <p className="text-sm font-bold text-text-primary">
                    React Advanced
                  </p>
                </div>
              </div>
            </div>
          </ScrollTrigger>
        </div>
      </div>
    </section>
  );
};

export default Hero;
