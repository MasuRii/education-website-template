/* eslint-disable react/prop-types */
import {
  BarChart,
  Book,
  Brain,
  Briefcase,
  Cloud,
  Code,
  Cpu,
  Database,
  DollarSign,
  Gamepad,
  Infinity,
  Layers,
  Layout,
  Megaphone,
  Shield,
  Smartphone,
  Terminal,
} from 'lucide-react';
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { useCourseStore } from '../../store';
import { Category } from '../../types';
import { cn } from '../../utils/cn';
import { Card, CardContent } from '../UI/Card';

interface CategoryCardProps {
  category: Category;
  className?: string;
}

const iconMap: Record<string, React.ElementType> = {
  code: Code,
  smartphone: Smartphone,
  'bar-chart': BarChart,
  brain: Brain,
  cpu: Cpu,
  cloud: Cloud,
  infinity: Infinity,
  shield: Shield,
  database: Database,
  terminal: Terminal,
  layers: Layers,
  gamepad: Gamepad,
  layout: Layout,
  megaphone: Megaphone,
  briefcase: Briefcase,
  'dollar-sign': DollarSign,
  book: Book,
};

const colorMap: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600',
  indigo: 'bg-indigo-50 text-indigo-600',
  green: 'bg-green-50 text-green-600',
  purple: 'bg-purple-50 text-purple-600',
  red: 'bg-red-50 text-red-600',
  sky: 'bg-sky-50 text-sky-600',
  orange: 'bg-orange-50 text-orange-600',
  slate: 'bg-slate-50 text-slate-600',
  yellow: 'bg-yellow-50 text-yellow-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  cyan: 'bg-cyan-50 text-cyan-600',
  rose: 'bg-rose-50 text-rose-600',
  pink: 'bg-pink-50 text-pink-600',
  amber: 'bg-amber-50 text-amber-600',
  teal: 'bg-teal-50 text-teal-600',
  lime: 'bg-lime-50 text-lime-600',
  gray: 'bg-gray-50 text-gray-600',
};

const CategoryCard: React.FC<CategoryCardProps> = React.memo(
  function CategoryCard({ category, className }) {
    const IconComponent = iconMap[category.icon] || Code;
    const colorClasses = colorMap[category.color] || colorMap.blue;
    const courses = useCourseStore((state) => state.courses);

    const displayCount = useMemo(() => {
      if (category.courseCount > 0) return category.courseCount;
      return courses.filter((c) => c.categoryId === category.id).length;
    }, [category.courseCount, category.id, courses]);

    return (
      <Link to={`/courses?categoryId=${category.id}`} className="block h-full">
        <Card
          className={cn(
            'group hover:shadow-lg transition-all duration-300 border-transparent hover:border-brand-primary/10 overflow-hidden h-full',
            className
          )}
        >
          <CardContent className="p-6 flex flex-col items-center text-center h-full">
            <div
              className={cn(
                'w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300',
                colorClasses
              )}
            >
              <IconComponent className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-text-primary group-hover:text-brand-primary transition-colors mb-2">
              {category.name}
            </h3>
            <p className="text-sm text-text-tertiary line-clamp-2 mb-4">
              {category.description}
            </p>
            <div className="mt-auto pt-4 border-t border-border-primary/50 w-full flex items-center justify-center gap-1.5 text-xs font-medium text-text-tertiary group-hover:text-brand-primary transition-colors">
              <Book className="w-3.5 h-3.5" />
              <span>{displayCount.toLocaleString()} Courses</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }
);

export default CategoryCard;
