import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { User, Layout, Search, PlusCircle, Menu, X, Waves, AlertTriangle } from 'lucide-react';
import Home from './components/Home';
import DonationForm from './components/DonationForm';
import BeachList from './components/BeachList';
import Dashboard from './components/Dashboard';
import ChatAssistant from './components/ChatAssistant';

// Layout component to handle navigation and common structure
const AppLayout: React.FC<{ children: React.ReactNode; showNotification: (msg: string) => void }> = ({ children, showNotification }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const NavItem = ({ to, label, icon: Icon }: { to: string; label: string; icon: any }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        onClick={() => setIsMobileMenuOpen(false)}
        className={`flex items-center px-4 py-2 rounded-lg transition text-sm font-medium w-full sm:w-auto
          ${isActive 
            ? 'bg-ocean-50 text-ocean-600' 
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
      >
        <Icon className="w-4 h-4 mr-2" />
        {label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <Link to="/" className="flex items-center cursor-pointer">
              <div className="bg-ocean-500 p-1.5 rounded-lg mr-2">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-ocean-600 to-cyan-500">
                BeachShare
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center space-x-1">
              <NavItem to="/beaches" label="ビーチを探す" icon={Search} />
              <NavItem to="/dashboard" label="マイページ" icon={Layout} />
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              <Link
                to="/donate"
                className="ml-2 flex items-center px-4 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition shadow-md shadow-ocean-200 text-sm font-bold"
              >
                <PlusCircle className="w-4 h-4 mr-2" />
                寄付する
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="sm:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-slate-600 hover:text-slate-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-4 space-y-1 shadow-lg animate-fade-in-up">
            <NavItem to="/" label="ホーム" icon={Waves} />
            <NavItem to="/beaches" label="ビーチを探す" icon={Search} />
            <NavItem to="/dashboard" label="マイページ" icon={Layout} />
            <NavItem to="/donate" label="寄付する" icon={PlusCircle} />
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-4">
                <Waves className="w-6 h-6 text-ocean-500 mr-2" />
                <span className="font-bold text-xl text-slate-800">BeachShare</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                海と人をつなぐ、新しい循環のカタチ。<br/>
                不要品を資源に変えて、<br/>
                美しいビーチを未来へ。
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-4">サービス</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link to="/beaches" className="hover:text-ocean-600">ビーチを探す</Link></li>
                <li><Link to="/donate" className="hover:text-ocean-600">寄付する</Link></li>
                <li><Link to="/dashboard" className="hover:text-ocean-600">マイページ</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-4">サポート</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-ocean-600">よくある質問</a></li>
                <li><a href="#" className="hover:text-ocean-600">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-ocean-600">利用規約</a></li>
                <li><a href="#" className="hover:text-ocean-600">プライバシーポリシー</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-4">運営</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-ocean-600">運営会社</a></li>
                <li><a href="#" className="hover:text-ocean-600">採用情報</a></li>
                <li><a href="#" className="hover:text-ocean-600">ニュース</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-8 text-center">
             <p className="text-slate-400 text-sm">
              &copy; 2024 BeachShare Project. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Chat Bot */}
      <ChatAssistant />
    </div>
  );
};

// NotFound Component
const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="p-4 bg-amber-50 rounded-full mb-4">
        <AlertTriangle className="w-12 h-12 text-amber-500" />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">ページが見つかりません</h2>
      <p className="text-slate-500 mb-6">お探しのページは削除されたか、URLが間違っている可能性があります。</p>
      <Link 
        to="/"
        className="px-6 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition"
      >
        ホームに戻る
      </Link>
    </div>
  );
};

// Inner component to use navigation hooks
const AppRoutes: React.FC<{ showNotification: (msg: string) => void }> = ({ showNotification }) => {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route 
        path="/donate" 
        element={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full animate-fade-in">
             <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-900">アイテムを寄付する</h1>
                <p className="mt-2 text-slate-500">あなたの不要品が、誰かの楽しい思い出に変わります。</p>
              </div>
            <DonationForm 
              onSuccess={() => {
                showNotification('寄付の登録が完了しました！ありがとうございます🎉');
                navigate('/dashboard');
              }}
              onCancel={() => navigate('/')}
            />
          </div>
        } 
      />
      <Route 
        path="/beaches" 
        element={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full animate-fade-in">
            <BeachList 
              onSelectBeach={(id) => {
                 showNotification('寄付先を選択しました。アイテム情報を入力してください。');
                 navigate('/donate');
              }}
            />
          </div>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full animate-fade-in">
            <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mr-4">
                  <User className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">ようこそ、ゲストさん</h1>
                  <p className="text-slate-500 text-sm">現在のランク: <span className="font-bold text-ocean-600">シルバー</span></p>
                </div>
              </div>
            <Dashboard />
          </div>
        } 
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App: React.FC = () => {
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <HashRouter>
      <AppLayout showNotification={showNotification}>
        <AppRoutes showNotification={showNotification} />
      </AppLayout>
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-20 right-4 bg-ocean-600 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-bounce-in flex items-center">
          <PlusCircle className="w-5 h-5 mr-2" />
          {notification}
        </div>
      )}
    </HashRouter>
  );
};

export default App;