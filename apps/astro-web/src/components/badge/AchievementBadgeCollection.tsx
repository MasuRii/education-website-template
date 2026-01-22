import { AnimatePresence,motion } from 'framer-motion';
import { Award,Filter, LayoutGrid, List, Search, Star } from 'lucide-react';
import React, { useState } from 'react';

import { AchievementBadge, type AchievementBadgeProps } from './AchievementBadge';

interface AchievementBadgeCollectionProps {
  badges: AchievementBadgeProps[];
  title?: string;
  subtitle?: string;
}

export const AchievementBadgeCollection: React.FC<AchievementBadgeCollectionProps> = ({
  badges,
  title = 'Achievement Collection',
  subtitle = 'Showcase your learning milestones and earned credentials'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredBadges = badges.filter(badge => {
    const matchesSearch = badge.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         badge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || badge.type === selectedType;
    const matchesRarity = selectedRarity === 'all' || badge.rarity === selectedRarity;
    return matchesSearch && matchesType && matchesRarity;
  });

  const badgeTypes = ['all', 'completion', 'skill', 'streak', 'special', 'milestone'];
  const rarities = ['all', 'common', 'rare', 'epic', 'legendary'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-primary">{title}</h2>
          <p className="text-secondary">{subtitle}</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-brand-primary text-white' : 'bg-surface-secondary text-secondary hover:bg-surface-tertiary'}`}
            aria-label="Grid view"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-brand-primary text-white' : 'bg-surface-secondary text-secondary hover:bg-surface-tertiary'}`}
            aria-label="List view"
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl bg-surface-secondary border border-primary">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tertiary" />
          <input
            type="text"
            placeholder="Search badges..."
            aria-label="Search badges"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-primary border border-primary focus:ring-2 focus:ring-brand-primary/20 outline-none text-sm"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tertiary" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            aria-label="Filter by type"
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-primary border border-primary appearance-none outline-none text-sm capitalize"
          >
            {badgeTypes.map(type => (
              <option key={type} value={type}>{type} Types</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Star className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tertiary" />
          <select
            value={selectedRarity}
            onChange={(e) => setSelectedRarity(e.target.value)}
            aria-label="Filter by rarity"
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-primary border border-primary appearance-none outline-none text-sm capitalize"
          >
            {rarities.map(rarity => (
              <option key={rarity} value={rarity}>{rarity} Rarity</option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-center sm:justify-end">
          <span className="text-xs font-medium text-tertiary">
            Showing {filteredBadges.length} of {badges.length} badges
          </span>
        </div>
      </div>

      {/* Badge Grid/List */}
      <motion.div 
        layout
        className={viewMode === 'grid' 
          ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6'
          : 'flex flex-col gap-4'
        }
      >
        <AnimatePresence mode="popLayout">
          {filteredBadges.map((badge) => (
            <motion.div
              key={badge.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              {viewMode === 'grid' ? (
                <AchievementBadge {...badge} />
              ) : (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-elevated border border-primary shadow-sm hover:shadow-md transition-shadow">
                  <div 
                    className="w-12 h-12 flex items-center justify-center rounded-full shrink-0"
                    style={{ backgroundColor: `var(--color-rarity-${badge.rarity})15`, color: `var(--color-rarity-${badge.rarity})`, border: `1px solid var(--color-rarity-${badge.rarity})` }}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-primary truncate">{badge.name}</h3>
                      <span 
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                        style={{ backgroundColor: `var(--color-rarity-${badge.rarity})` }}
                      >
                        {badge.rarity}
                      </span>
                    </div>
                    <p className="text-sm text-secondary truncate">{badge.description}</p>
                  </div>
                  {badge.unlockedAt && (
                    <div className="hidden sm:block text-right">
                      <div className="text-xs text-tertiary">Unlocked</div>
                      <div className="text-sm font-medium text-primary">
                        {new Date(badge.unlockedAt).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredBadges.length === 0 && (
          <div className="col-span-full py-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-secondary text-tertiary mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-primary">No badges found</h3>
            <p className="text-secondary">Try adjusting your filters or search query</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedType('all');
                setSelectedRarity('all');
              }}
              className="mt-4 text-brand-primary font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
