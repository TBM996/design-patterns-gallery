import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import Fuse from 'fuse.js';
import { patterns } from '../data/patterns';
import { PatternCard } from '../components/PatternCard';
import { SearchBar } from '../components/SearchBar';
import type { PatternType } from '../types';
import { Layers, Box, Zap, Grid } from 'lucide-react';

export function Home() {
  const { category } = useParams<{ category?: string }>();
  const [search, setSearch] = useState('');

  const filteredPatterns = useMemo(() => {
    let result = patterns;

    // Filter by category
    if (category) {
      result = result.filter((p) => p.type === category as PatternType);
    }

    // Filter by search
    if (search) {
      const fuse = new Fuse(result, {
        keys: ['name', 'englishName', 'description', 'analogy', 'scenario', 'type'],
        threshold: 0.3,
        distance: 100,
      });
      result = fuse.search(search).map((r) => r.item);
    }

    return result;
  }, [category, search]);

  const categoryInfo = useMemo(() => {
    switch(category) {
      case 'creational': return { title: '创建型模式', icon: Layers, desc: '关注对象的创建过程', color: 'text-blue-500' };
      case 'structural': return { title: '结构型模式', icon: Box, desc: '关注类和对象的组合', color: 'text-purple-500' };
      case 'behavioral': return { title: '行为型模式', icon: Zap, desc: '关注对象之间的通信', color: 'text-amber-500' };
      default: return { title: '全部模式', icon: Grid, desc: '16种经典设计模式图鉴', color: 'text-gray-500' };
    }
  }, [category]);

  const Icon = categoryInfo.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800 ${categoryInfo.color}`}>
              <Icon size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{categoryInfo.title}</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm ml-1">
            {categoryInfo.desc} • 共 {filteredPatterns.length} 个结果
          </p>
        </div>
        <div className="w-full md:w-auto">
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      {filteredPatterns.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-dashed border-gray-200 dark:border-gray-700">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">没有找到匹配的模式</h3>
          <p className="text-gray-500 max-w-xs mx-auto">尝试搜索模式名称、英文名、适用场景或生活类比关键字。</p>
          <button 
            onClick={() => setSearch('')}
            className="mt-6 px-4 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors shadow-sm"
          >
            清空搜索
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 auto-rows-fr">
          {filteredPatterns.map((pattern) => (
            <div key={pattern.id} className="h-full">
              <PatternCard pattern={pattern} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
