import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import React from 'react';

import { Testimonial } from '../../types';
import { cn } from '../../utils/cn';
import { Avatar } from '../UI/Avatar';
import { Card, CardContent, CardHeader } from '../UI/Card';
import Rating from '../UI/Rating';

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  className,
}) => {
  return (
    <Card className={cn('h-full flex flex-col', className)}>
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300, damping: 10 }}
        >
          <Avatar
            src={testimonial.avatar}
            alt={testimonial.name}
            size="lg"
            bordered
            className="border-primary-100"
          />
        </motion.div>
        <div className="flex flex-col">
          <h4 className="font-semibold text-gray-900 leading-tight">
            {testimonial.name}
          </h4>
          <p className="text-xs text-gray-500 font-medium">
            {testimonial.role}
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Rating rating={testimonial.rating} size="sm" />
          <Quote className="w-8 h-8 text-primary-100 fill-primary-50 opacity-50" />
        </div>
        <p className="text-gray-600 text-sm leading-relaxed italic">
          &quot;{testimonial.quote}&quot;
        </p>
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <span className="text-[10px] text-gray-400 font-medium">
            {new Date(testimonial.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
          {testimonial.courseId && (
            <span className="text-[10px] text-primary-600 font-semibold uppercase tracking-wider">
              Verified Learner
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
