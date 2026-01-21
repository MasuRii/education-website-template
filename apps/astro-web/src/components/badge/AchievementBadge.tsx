import { type ClassValue,clsx } from 'clsx';
import { motion } from 'framer-motion';
import { Award, BookOpen, Flame,Star, Trophy, Zap } from 'lucide-react';
import React from 'react';
import { twMerge } from 'tailwind-merge';

export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type BadgeType = 'completion' | 'skill' | 'streak' | 'special' | 'milestone';

export interface AchievementBadgeProps {
  id: string;
  name: string;
  description: string;
  type: BadgeType;
  rarity: BadgeRarity;
  icon?: React.ReactNode;
  unlockedAt?: string;
  isNew?: boolean;
  className?: string;
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const rarityColors = {
  common: 'var(--color-rarity-common)',
  rare: 'var(--color-rarity-rare)',
  epic: 'var(--color-rarity-epic)',
  legendary: 'var(--color-rarity-legendary)',
};

const typeIcons = {
  completion: <BookOpen className="w-6 h-6" />,
  skill: <Zap className="w-6 h-6" />,
  streak: <Flame className="w-6 h-6" />,
  special: <Star className="w-6 h-6" />,
  milestone: <Trophy className="w-6 h-6" />,
};

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  name,
  description,
  type,
  rarity,
  icon,
  unlockedAt,
  isNew = false,
  className,
}) => {
  const badgeColor = rarityColors[rarity];
  const displayIcon = icon || typeIcons[type] || <Award className="w-6 h-6" />;

  return (
    <motion.div
      initial={isNew ? { scale: 0, rotate: -180 } : { scale: 1, rotate: 0 }}
      animate={{ scale: 1, rotate: 0 }}
      whileHover={{ y: -5, scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={cn(
        'relative group flex flex-col items-center p-4 rounded-xl border border-primary bg-surface-elevated shadow-sm transition-all duration-300',
        'hover:shadow-md hover:border-brand-primary/20',
        className
      )}
    >
      {/* New Badge Glow */}
      {isNew && (
        <div 
          className="absolute inset-0 rounded-xl opacity-20 animate-pulse blur-xl"
          style={{ backgroundColor: badgeColor }}
        />
      )}

      {/* Badge Icon Container */}
      <div 
        className="relative w-16 h-16 flex items-center justify-center rounded-full mb-3 transition-transform duration-500 group-hover:rotate-12"
        style={{ 
          backgroundColor: `${badgeColor}15`, 
          border: `2px solid ${badgeColor}`,
          color: badgeColor 
        }}
      >
        {displayIcon}
        
        {/* Rarity Indicator Pulse */}
        <div 
          className="absolute inset-0 rounded-full animate-ping opacity-10"
          style={{ backgroundColor: badgeColor }}
        />
      </div>

      {/* Badge Content */}
      <div className="text-center">
        <h3 className="font-bold text-sm text-primary mb-1">{name}</h3>
        <p className="text-xs text-secondary line-clamp-2 px-1">{description}</p>
      </div>

      {/* Rarity Label */}
      <div 
        className="mt-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-inverse"
        style={{ backgroundColor: badgeColor }}
      >
        {rarity}
      </div>

      {/* Unlocked Date */}
      {unlockedAt && (
        <span className="mt-2 text-[10px] text-tertiary">
          Unlocked {new Date(unlockedAt).toLocaleDateString()}
        </span>
      )}

      {/* New Badge Indicator */}
      {isNew && (
        <div className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-error"></span>
        </div>
      )}

      {/* Simple Tooltip (CSS-only for performance) */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-tooltip-bg text-tooltip-text text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none shadow-xl">
        <div className="font-bold mb-1">{name}</div>
        <div>{description}</div>
        <div className="mt-1 pt-1 border-t border-white/10 opacity-70 italic capitalize">
          {rarity} {type} badge
        </div>
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-tooltip-bg" />
      </div>
    </motion.div>
  );
};
