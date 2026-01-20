/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Linkedin, Twitter, Users, Youtube } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { Instructor } from '../../types';
import { cn } from '../../utils/cn';
import { Avatar } from '../UI/Avatar';
import Badge from '../UI/Badge';
import { HoverCard } from '../UI/Card/HoverCard';
import { ExternalLink } from '../UI/ExternalLink';
import Rating from '../UI/Rating';

interface InstructorCardProps {
  instructor: Instructor;
  className?: string;
  horizontal?: boolean;
}

const InstructorCard: React.FC<InstructorCardProps> = React.memo(
  function InstructorCard({ instructor, className, horizontal = false }) {
    const shouldReduceMotion = useReducedMotion();


  if (horizontal) {
    return (
      <HoverCard className={cn('flex overflow-hidden h-48', className)}>
        <Link
          to={`/instructors/${instructor.id}`}
          className="relative w-1/3 min-w-[160px] shrink-0 overflow-hidden flex items-center justify-center bg-surface-secondary border-r border-border-primary"
        >
          <Avatar
            src={instructor.avatar}
            alt={instructor.name}
            size="2xl"
            className="w-24 h-24 shadow-sm"
          />
        </Link>
        <div className="flex flex-col flex-1 p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <Link to={`/instructors/${instructor.id}`}>
                <h3 className="text-lg font-bold text-text-brand-primary hover:text-brand-primary transition-colors">
                  {instructor.name}
                </h3>
              </Link>
              <div className="flex items-center gap-1 mt-1">
                <Rating rating={instructor.rating} size="sm" />
                <span className="text-xs text-text-tertiary font-medium">
                  {instructor.rating.toFixed(1)} Instructor Rating
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {instructor.socialLinks.linkedin && (
                <ExternalLink
                  href={instructor.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-tertiary hover:text-[#0A66C2] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </ExternalLink>
              )}
              {instructor.socialLinks.twitter && (
                <ExternalLink
                  href={instructor.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-tertiary hover:text-[#1DA1F2] transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </ExternalLink>
              )}
              {instructor.socialLinks.youtube && (
                <ExternalLink
                  href={instructor.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-tertiary hover:text-[#FF0000] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </ExternalLink>
              )}
            </div>
          </div>
          <p className="line-clamp-2 text-sm text-text-tertiary mb-4 flex-1">
            {instructor.bio}
          </p>
          <div className="flex flex-wrap gap-1 mb-4">
            {instructor.expertise.slice(0, 3).map((exp) => (
              <Badge key={exp} variant="secondary" size="sm">
                {exp}
              </Badge>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold text-text-secondary mt-auto">
            <div className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-brand-primary" />
              <span>{instructor.courseCount} Courses</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-brand-primary" />
              <span>{instructor.studentCount.toLocaleString()} Students</span>
            </div>
          </div>
        </div>
      </HoverCard>
    );
  }

  return (
    <HoverCard
      className={cn(
        'flex flex-col overflow-hidden h-full text-center p-6 group',
        className
      )}
    >
      <Link
        to={`/instructors/${instructor.id}`}
        className="relative mx-auto mb-4"
      >
        <motion.div
          whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: 5 }}
          className="relative"
        >
          <Avatar
            src={instructor.avatar}
            alt={instructor.name}
            size="2xl"
            className="w-32 h-32 border-4 border-white shadow-md"
          />
        </motion.div>
      </Link>
      <Link to={`/instructors/${instructor.id}`}>
        <h3 className="text-xl font-bold text-text-brand-primary group-hover:text-brand-primary transition-colors mb-1">
          {instructor.name}
        </h3>
      </Link>
      <div className="flex flex-wrap justify-center gap-1 mb-3">
        {instructor.expertise.slice(0, 2).map((exp) => (
          <span key={exp} className="text-xs text-brand-primary font-medium">
            {exp}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-center gap-1 mb-4">
        <Rating rating={instructor.rating} size="sm" />
        <span className="text-xs text-text-tertiary font-bold">
          {instructor.rating.toFixed(1)}
        </span>
      </div>
      <p className="line-clamp-3 text-sm text-text-tertiary mb-6 flex-1">
        {instructor.bio}
      </p>
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 mb-6">
        <div>
          <div className="text-lg font-bold text-text-brand-primary">
            {instructor.courseCount}
          </div>
          <div className="text-[10px] text-text-tertiary uppercase tracking-widest font-bold">
            Courses
          </div>
        </div>
        <div>
          <div className="text-lg font-bold text-text-brand-primary">
            {instructor.studentCount > 1000
              ? (instructor.studentCount / 1000).toFixed(1) + 'k'
              : instructor.studentCount}
          </div>
          <div className="text-[10px] text-text-tertiary uppercase tracking-widest font-bold">
            Students
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-4">
        {instructor.socialLinks.linkedin && (
          <ExternalLink
            href={instructor.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-tertiary hover:text-[#0A66C2] transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </ExternalLink>
        )}
        {instructor.socialLinks.twitter && (
          <ExternalLink
            href={instructor.socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-tertiary hover:text-[#1DA1F2] transition-colors"
          >
            <Twitter className="w-5 h-5" />
          </ExternalLink>
        )}
        {instructor.socialLinks.youtube && (
          <ExternalLink
            href={instructor.socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-tertiary hover:text-[#FF0000] transition-colors"
          >
            <Youtube className="w-5 h-5" />
          </ExternalLink>
        )}
      </div>
    </HoverCard>
  );
});

export default InstructorCard;
