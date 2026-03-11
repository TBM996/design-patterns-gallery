import { Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { PatternDetail } from './pages/PatternDetail';
import { ThemeToggle } from './components/ThemeToggle';
import { Landing } from './pages/Landing';

function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="flex min-h-screen bg-gray-50/50 dark:bg-black transition-colors duration-300 font-sans antialiased selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-blue-100">
      {/* 仅在非 Landing Page 显示 Sidebar */}
      {!isLanding && <Sidebar />}
      
      <main className={`flex-1 relative overflow-x-hidden min-h-screen ${!isLanding ? '' : 'w-full'}`}>
        <div className="fixed top-6 right-6 z-50">
          <ThemeToggle />
        </div>
        <div className={!isLanding ? "pb-20 pt-6" : ""}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/patterns" element={<Home />} />
            <Route path="/category/:category" element={<Home />} />
            <Route path="/pattern/:id" element={<PatternDetail />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
