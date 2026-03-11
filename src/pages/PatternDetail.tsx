import { useParams, Link } from 'react-router-dom';
import { patterns } from '../data/patterns';
import { ArrowLeft, Code, Lightbulb, MonitorPlay, BookOpen, Layers, Box, Zap } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

export function PatternDetail() {
  const { id } = useParams();
  const pattern = patterns.find((p) => p.id === id);

  if (!pattern) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">未找到该模式</h2>
        <p className="text-gray-500 mb-6">可能该模式尚未收录或链接错误。</p>
        <Link to="/" className="text-blue-600 hover:underline">返回首页</Link>
      </div>
    );
  }

  const TypeIcon = pattern.type === 'creational' ? Layers : pattern.type === 'structural' ? Box : Zap;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <Link 
        to="/patterns" 
        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-8 transition-colors group px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 w-fit"
      >
        <ArrowLeft size={16} className="mr-1.5 transition-transform group-hover:-translate-x-1" />
        返回列表
      </Link>

      <header className="mb-12 relative">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider w-fit border
            ${pattern.type === 'creational' ? 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800/30' : 
              pattern.type === 'structural' ? 'bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800/30' : 
              'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800/30'}`}>
            <TypeIcon size={12} />
            {pattern.type} Pattern
          </div>
          <span className="text-gray-400 text-sm font-mono tracking-wide hidden sm:inline-block">|</span>
          <span className="text-gray-400 text-sm font-mono tracking-wide">{pattern.englishName}</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
          {pattern.name}
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed font-light border-l-4 border-gray-200 dark:border-gray-700 pl-6">
          {pattern.description}
        </p>
      </header>

      <div className="grid gap-8 lg:gap-12">
        <div className="grid md:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-gray-900/50 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-lg font-bold flex items-center gap-2.5 mb-4 text-gray-900 dark:text-white">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-600 dark:text-yellow-400">
                <Lightbulb size={20} />
              </div>
              大白话解释
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-8 text-[15px]">{pattern.analogy}</p>
          </section>

          <section className="bg-white dark:bg-gray-900/50 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-lg font-bold flex items-center gap-2.5 mb-4 text-gray-900 dark:text-white">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                <MonitorPlay size={20} />
              </div>
              适用场景
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-8 text-[15px]">{pattern.scenario}</p>
          </section>
        </div>

        <section className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900/50 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <h2 className="ml-4 text-sm font-semibold text-gray-400 flex items-center gap-2">
                <Code size={14} />
                Implementation
              </h2>
            </div>
            <span className="text-xs font-mono text-gray-500">TypeScript</span>
          </div>
          
          <div className="relative group">
            <SyntaxHighlighter 
              language="typescript" 
              style={oneDark} 
              customStyle={{ margin: 0, padding: '2rem', background: 'transparent', fontSize: '14px', lineHeight: '1.6' }}
              showLineNumbers={true}
              wrapLines={true}
            >
              {pattern.code}
            </SyntaxHighlighter>
          </div>

          <div className="bg-gray-800/50 border-t border-gray-800 p-6 md:p-8 backdrop-blur-sm">
            <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2 uppercase tracking-wider">
              <BookOpen size={16} />
              Code Analysis
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base opacity-90">
              {pattern.explanation}
            </p>
          </div>
        </section>
      </div>
      
      <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-400 text-sm">
        <p>设计模式图鉴 • Design Patterns Gallery</p>
      </div>
    </div>
  );
}
