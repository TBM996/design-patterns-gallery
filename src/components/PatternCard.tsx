import { Link } from 'react-router-dom';
import type { Pattern } from '../types';
import { Layers, Box, Zap, ArrowRight } from 'lucide-react';

interface PatternCardProps {
  pattern: Pattern;
}

const icons = {
  creational: Layers,
  structural: Box,
  behavioral: Zap,
};

const colors = {
  creational: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-800/30',
  structural: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-800/30',
  behavioral: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800/30',
};

export function PatternCard({ pattern }: PatternCardProps) {
  const Icon = icons[pattern.type];

  return (
    <Link 
      to={`/pattern/${pattern.id}`}
      className="group relative block h-full bg-white dark:bg-gray-900/50 rounded-2xl p-6 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100 dark:border-gray-800 hover:shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:bg-gray-800/80 hover:-translate-y-1 transition-all duration-300 ease-out"
    >
      <div className={`absolute top-6 right-6 p-2.5 rounded-xl border ${colors[pattern.type]} transition-transform group-hover:rotate-12`}>
        <Icon size={18} strokeWidth={2.5} />
      </div>

      <div className="flex flex-col h-full">
        <div className="mb-4 pr-12">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {pattern.name}
          </h3>
          <p className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase tracking-wider">{pattern.englishName}</p>
        </div>

        <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-3 mb-6 leading-relaxed flex-grow">
          {pattern.description}
        </p>

        <div className="mt-auto flex items-center text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <span className="relative">
            Learn more
            <span className="absolute left-0 bottom-0 w-full h-px bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </span>
          <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
