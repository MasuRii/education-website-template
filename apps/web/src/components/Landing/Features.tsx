import { motion, Variants } from 'framer-motion';
import { BookOpen, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import React from 'react';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import { StaggerContainer } from '../../animations/StaggerContainer';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../UI/Card';

const features = [
  {
    title: 'Expert Instructors',
    description:
      'Learn from industry professionals and educators who bring real-world experience to your screen.',
    icon: <Users className="w-8 h-8 text-brand-primary" />,
    color: 'bg-brand-primary-subtle',
  },
  {
    title: 'Lifetime Access',
    description:
      'Enroll once and access your courses anytime, anywhere. Your learning never expires.',
    icon: <ShieldCheck className="w-8 h-8 text-brand-secondary" />,
    color: 'bg-brand-secondary-subtle',
  },
  {
    title: 'Recognized Certificates',
    description:
      'Earn certificates of completion to showcase your achievements and enhance your professional profile.',
    icon: <GraduationCap className="w-8 h-8 text-success-dark" />,
    color: 'bg-success-light',
  },
  {
    title: 'Flexible Learning',
    description:
      'Study at your own pace with a mix of video lessons, practical assignments, and interactive quizzes.',
    icon: <BookOpen className="w-8 h-8 text-info-dark" />,
    color: 'bg-info-light',
  },
];

const iconVariants: Variants = {
  initial: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: { type: 'spring', stiffness: 400, damping: 10 },
  },
};

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-surface-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTrigger animation="fade">
            <h2 className="text-base font-semibold text-brand-primary tracking-wide uppercase">
              Why Choose Us
            </h2>
          </ScrollTrigger>
          <ScrollTrigger animation="fade" delay={0.1}>
            <p className="mt-2 text-3xl font-extrabold text-text-primary sm:text-4xl">
              Everything you need to succeed
            </p>
          </ScrollTrigger>
          <ScrollTrigger animation="fade" delay={0.2}>
            <p className="mt-4 max-w-2xl text-xl text-text-tertiary mx-auto">
              Our platform is designed to provide you with the best learning
              experience, combining quality content with flexible accessibility.
            </p>
          </ScrollTrigger>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <ScrollTrigger key={feature.title} animation="slideUp" inGroup>
              <Card
                className="border-none shadow-none hover:shadow-xl transition-shadow duration-300 h-full group"
                whileHover="hover"
              >
                <CardHeader className="pb-4">
                  <motion.div
                    className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-2`}
                    variants={iconVariants}
                  >
                    {feature.icon}
                  </motion.div>
                  <CardTitle className="text-xl font-bold">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollTrigger>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Features;
