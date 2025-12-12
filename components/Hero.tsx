import React from 'react';
import { ArrowRight, Waves } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative bg-ocean-900 text-white overflow-hidden h-[80vh] min-h-[500px] flex items-center">
      <div className="absolute inset-0 opacity-30 bg-[url('https://picsum.photos/1920/1080?random=10')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-900 via-transparent to-transparent opacity-80" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center text-center z-10">
        <div className="mb-6 p-3 bg-white/10 backdrop-blur-sm rounded-full inline-flex items-center border border-white/20 animate-fade-in-up">
          <Waves className="w-5 h-5 mr-2 text-cyan-300" />
          <span className="text-sm font-medium tracking-wide">日本初の海辺特化型寄付プラットフォーム</span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <span className="block">あなたの不要品が、</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200">誰かの最高の夏になる。</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-ocean-50 mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          BeachShareは、家に眠っている本やレジャー用品を海辺へ循環させるサービスです。<br className="hidden md:inline"/>
          日常の片付けが、海を守るアクションに変わります。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button 
            onClick={onStart}
            className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white font-bold rounded-full shadow-lg shadow-cyan-500/30 transform transition hover:scale-105 hover:-translate-y-1 flex items-center justify-center"
          >
            今すぐ寄付する
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;