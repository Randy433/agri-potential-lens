import React from 'react';
import { cn } from '@/lib/utils';

interface ReputationBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ReputationBadge: React.FC<ReputationBadgeProps> = ({ score, size = 'md', className }) => {
  const getScoreColor = (s: number) => {
    if (s >= 850) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (s >= 750) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (s >= 650) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-slate-600 bg-slate-50 border-slate-200';
  };

  const getDotColor = (s: number) => {
    if (s >= 850) return 'bg-emerald-500';
    if (s >= 750) return 'bg-blue-500';
    if (s >= 650) return 'bg-amber-500';
    return 'bg-slate-400';
  };

  const getLabel = (s: number) => {
    if (s >= 850) return 'Exceptional';
    if (s >= 750) return 'Highly Trusted';
    if (s >= 650) return 'Verified';
    return 'Developing';
  };

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1 gap-1.5',
    md: 'text-sm px-3 py-1.5 gap-2',
    lg: 'text-base px-4 py-2.5 gap-2 shadow-sm',
  };

  return (
    <div className={cn(
      "inline-flex items-center rounded-full border font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      getScoreColor(score),
      sizeClasses[size],
      className
    )}>
      <span className={cn("rounded-full shrink-0", getDotColor(score), size === 'sm' ? 'h-1.5 w-1.5' : size === 'md' ? 'h-2 w-2' : 'h-2.5 w-2.5')} />
      <span>{score}</span>
      <span className="opacity-60">•</span>
      <span>{getLabel(score)}</span>
    </div>
  );
};

export default ReputationBadge;
