import { BookOpen, Star, Users, Video } from 'lucide-react';
import React from 'react';

const stats = [
  {
    label: 'Happy Students',
    value: '10k+',
    icon: <Users className="w-6 h-6 text-primary-600" />,
    description: 'Enrolled in our various courses',
  },
  {
    label: 'Expert Courses',
    value: '500+',
    icon: <BookOpen className="w-6 h-6 text-secondary-600" />,
    description: 'Designed by industry leaders',
  },
  {
    label: 'Professional Instructors',
    value: '200+',
    icon: <Video className="w-6 h-6 text-green-600" />,
    description: 'Sharing their real-world knowledge',
  },
  {
    label: 'Average Rating',
    value: '4.8/5',
    icon: <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />,
    description: 'From thousands of student reviews',
  },
];

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-transform hover:-translate-y-1 duration-300"
            >
              <div className="p-3 bg-gray-50 rounded-xl mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl font-extrabold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-gray-700 mb-1">
                {stat.label}
              </div>
              <p className="text-sm text-gray-500">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
