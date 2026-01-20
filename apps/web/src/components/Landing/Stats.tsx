import { BookOpen, Star, Users, Video } from 'lucide-react';
import React from 'react';

import { CountUp } from '../../animations/CountUp';
import { ScrollTrigger } from '../../animations/ScrollTrigger';
import { StaggerContainer } from '../../animations/StaggerContainer';

const stats = [
  {
    label: 'Happy Students',
    value: 10,
    suffix: 'k+',
    icon: <Users className="w-6 h-6 text-brand-primary" />,
    description: 'Enrolled in our various courses',
  },
  {
    label: 'Expert Courses',
    value: 500,
    suffix: '+',
    icon: <BookOpen className="w-6 h-6 text-brand-secondary" />,
    description: 'Designed by industry leaders',
  },
  {
    label: 'Professional Instructors',
    value: 200,
    suffix: '+',
    icon: <Video className="w-6 h-6 text-success" />,
    description: 'Sharing their real-world knowledge',
  },
  {
    label: 'Average Rating',
    value: 4.8,
    suffix: '/5',
    precision: 1,
    icon: <Star className="w-6 h-6 text-warning fill-warning" />,
    description: 'From thousands of student reviews',
  },
];

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <ScrollTrigger
              key={stat.label}
              animation="slideUp"
              inGroup
              className="bg-surface-primary p-8 rounded-2xl shadow-sm border border-border-primary flex flex-col items-center text-center transition-transform hover:-translate-y-1 duration-300"
            >
              <div className="p-3 bg-surface-secondary rounded-xl mb-4">{stat.icon}</div>
              <div className="text-4xl font-extrabold text-text-primary mb-2 flex items-baseline">
                <CountUp
                  to={stat.value}
                  precision={stat.precision || 0}
                  duration={1.5}
                />
                {stat.suffix && (
                  <span className="text-2xl ml-1">{stat.suffix}</span>
                )}
              </div>
              <div className="text-lg font-semibold text-text-secondary mb-1">
                {stat.label}
              </div>
              <p className="text-sm text-text-tertiary">{stat.description}</p>
            </ScrollTrigger>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Stats;
