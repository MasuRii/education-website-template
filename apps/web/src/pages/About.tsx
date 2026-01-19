import { Award, BookOpen, Target, Users } from 'lucide-react';
import React from 'react';

import { Card } from '../components/UI';

const About: React.FC = () => {
  const stats = [
    {
      label: 'Active Students',
      value: '50K+',
      icon: <Users className="text-primary-600" size={24} />,
    },
    {
      label: 'Expert Instructors',
      value: '200+',
      icon: <Award className="text-secondary-600" size={24} />,
    },
    {
      label: 'Courses',
      value: '1,000+',
      icon: <BookOpen className="text-accent-600" size={24} />,
    },
    {
      label: 'Success Rate',
      value: '94%',
      icon: <Target className="text-green-600" size={24} />,
    },
  ];

  const values = [
    {
      title: 'Accessibility',
      description:
        'We believe high-quality education should be accessible to everyone, everywhere.',
      icon: <Users className="w-12 h-12 text-primary-500 mb-4" />,
    },
    {
      title: 'Practical Learning',
      description:
        'Our courses focus on real-world skills that help you advance your career.',
      icon: <Target className="w-12 h-12 text-secondary-500 mb-4" />,
    },
    {
      title: 'Expert Instruction',
      description:
        'Learn from industry professionals with years of hands-on experience.',
      icon: <Award className="w-12 h-12 text-accent-500 mb-4" />,
    },
    {
      title: 'Continuous Growth',
      description:
        'Education is a lifelong journey, and we are here to support you at every step.',
      icon: <BookOpen className="w-12 h-12 text-green-500 mb-4" />,
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gray-50">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Empowering Minds,{' '}
              <span className="text-primary-600">Transforming Futures</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We are a leading education platform dedicated to providing
              high-quality, accessible, and practical learning experiences for
              students and professionals worldwide.
            </p>
          </div>
        </div>
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-secondary-100 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="p-6 text-center shadow-lg border-none hover:translate-y-[-4px] transition-transform"
              >
                <div className="flex justify-center mb-3">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our mission is to democratize education by providing a platform
                where anyone, regardless of their background or location, can
                access world-class learning resources and instruction.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We strive to bridge the gap between traditional academia and the
                rapidly evolving demands of the modern workforce through
                specialized, skill-based training.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
                alt="Students learning together"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-600 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, from course development
              to student support.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview (Simplified) */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Leadership
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the visionary team behind the platform.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 overflow-hidden rounded-full ring-4 ring-primary-100">
                  <img
                    src={`https://i.pravatar.cc/300?img=${i + 10}`}
                    alt="Team member"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {i === 1
                    ? 'Jane Doe'
                    : i === 2
                      ? 'John Smith'
                      : 'Sarah Wilson'}
                </h3>
                <p className="text-primary-600 font-medium mb-2">
                  {i === 1
                    ? 'CEO & Founder'
                    : i === 2
                      ? 'Head of Education'
                      : 'CTO'}
                </p>
                <p className="text-gray-500 text-sm">
                  Dedicated to making learning a transformative experience for
                  all.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
