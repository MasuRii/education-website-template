import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import Button from '../UI/Button';

const CTA: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-brand-primary-dark py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, 20, 0],
                y: [0, -20, 0],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-primary rounded-full blur-[100px] opacity-20 pointer-events-none"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.3, 0.2],
                x: [0, -30, 0],
                y: [0, 30, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-secondary rounded-full blur-[100px] opacity-20 pointer-events-none"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <ScrollTrigger animation="scale">
          <h2 className="text-4xl font-bold text-white sm:text-5xl mb-6 tracking-tight">
            Ready to Start Your Learning Journey?
          </h2>
        </ScrollTrigger>
        <ScrollTrigger animation="fade" delay={0.1}>
          <p className="text-xl text-brand-primary-subtle mb-10 max-w-2xl mx-auto opacity-90">
            Join thousands of students and start learning today. Get access to
            expert-led courses and take your skills to the next level with our
            flexible learning platform.
          </p>
        </ScrollTrigger>
        <ScrollTrigger animation="slideUp" delay={0.2}>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/register">
              <Button
                size="xl"
                variant="secondary"
                className="w-full sm:w-auto font-bold px-12 group"
                rightIcon={
                  <motion.span
                    animate={shouldReduceMotion ? {} : { x: [0, 5, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-block"
                  >
                    <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                  </motion.span>
                }
              >
                Get Started Now
              </Button>
            </Link>
            <Link to="/courses">
              <Button
                size="xl"
                variant="outline"
                className="w-full sm:w-auto border-white text-white hover:bg-white/10 hover:border-white/80 font-bold px-12"
              >
                Browse Courses
              </Button>
            </Link>
          </div>
        </ScrollTrigger>
      </div>
    </section>
  );
};

export default CTA;
