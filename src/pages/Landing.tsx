import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Box, Zap } from 'lucide-react';

const floatingIcons = [
  { Icon: Layers, delay: 0, x: -100, y: -50, color: 'text-blue-500' },
  { Icon: Box, delay: 2, x: 100, y: -80, color: 'text-purple-500' },
  { Icon: Zap, delay: 4, x: -50, y: 100, color: 'text-amber-500' },
];

export function Landing() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-50 dark:bg-black selection:bg-blue-100 dark:selection:bg-blue-900/30">
      {/* Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-400/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-blob" />
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-400/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] bg-pink-400/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-blob animation-delay-4000" />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute opacity-20 dark:opacity-30 ${item.color}`}
          initial={{ x: item.x, y: item.y, opacity: 0 }}
          animate={{
            x: [item.x, item.x + 20, item.x],
            y: [item.y, item.y - 20, item.y],
            opacity: 0.2,
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          <item.Icon size={120} strokeWidth={1} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/10 border border-gray-200 dark:border-white/10 backdrop-blur-md text-xs font-medium text-gray-600 dark:text-gray-300 mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            v1.0.0 Now Available
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Design Patterns. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
              Reimagined.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            不再枯燥难懂。通过大白话解释、生动的生活类比和精简的代码示例，
            轻松掌握 16 种经典软件架构模式。
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link
              to="/patterns"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 active:scale-95"
            >
              Start Exploring
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 dark:ring-black/10 group-hover:ring-4 transition-all" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {[
            { title: '大白话解释', desc: '拒绝晦涩难懂的术语，用人话讲清核心概念。', icon: '💡' },
            { title: '生动类比', desc: '饭店点菜、遥控器...用生活场景秒懂代码逻辑。', icon: '🎨' },
            { title: 'TypeScript', desc: '提供现代、类型安全的代码示例与详细注释。', icon: '💻' },
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 backdrop-blur-sm hover:bg-white/60 dark:hover:bg-white/10 transition-colors">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
      
      <div className="absolute bottom-6 text-xs text-gray-400 dark:text-gray-600 font-mono">
        Designed with ❤️ by Trae AI
      </div>
    </div>
  );
}
