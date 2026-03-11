import { NavLink } from 'react-router-dom';
import { Layers, Box, Zap, Grid } from 'lucide-react';

const categories = [
  { id: 'creational', name: '创建型模式', icon: Layers, color: 'text-blue-500' },
  { id: 'structural', name: '结构型模式', icon: Box, color: 'text-purple-500' },
  { id: 'behavioral', name: '行为型模式', icon: Zap, color: 'text-amber-500' },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen sticky top-0 border-r border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl flex flex-col p-6 hidden md:flex z-10">
      <div className="mb-8 select-none">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Design Patterns
        </h1>
        <p className="text-xs text-gray-400 mt-2 font-medium tracking-wide">16种经典设计模式图鉴</p>
      </div>

      <nav className="flex-1 space-y-8">
        <div>
          <NavLink 
            to="/patterns" 
            end
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-gray-100 dark:bg-gray-800/80 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-200 dark:ring-gray-700' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
              }`
            }
          >
            <Grid size={18} className="transition-transform group-hover:scale-110" />
            <span className="font-medium text-sm">全部模式</span>
          </NavLink>
        </div>

        {categories.map((cat) => (
          <div key={cat.id} className="space-y-3">
            <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-3 flex items-center gap-2">
              <cat.icon size={14} className={cat.color} />
              {cat.name}
            </div>
            <NavLink 
              to={`/category/${cat.id}`}
              className={({ isActive }) => 
                `block px-3 py-2 text-sm rounded-lg transition-all duration-200 ml-2 border-l-2 ${
                  isActive 
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-300 font-medium' 
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:translate-x-1'
                }`
              }
            >
              浏览分类
            </NavLink>
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800/50">
        <div className="text-[10px] text-gray-300 dark:text-gray-600 text-center font-mono">
          v1.0.0 • React & Vite
        </div>
      </div>
    </aside>
  );
}
