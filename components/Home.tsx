import React from 'react';
import Hero from './Hero';
import { BookOpen, Umbrella, Recycle, HeartHandshake, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col animate-fade-in">
      <Hero onStart={() => navigate('/donate')} />
      
      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-ocean-600 font-bold tracking-wider text-sm uppercase mb-4 block">Our Mission</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">「もったいない」を<br className="md:hidden"/>「ありがとう」へ</h2>
          <p className="max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed">
            読み終わった本、使わなくなったビーチチェア、子供が大きくなって遊ばなくなった砂場セット。<br className="hidden md:inline"/>
            それらはゴミではありません。誰かの海辺の時間を彩る、大切な資源です。<br className="hidden md:inline"/>
            BeachShareは、あなたの「不要」と海辺の「必要」をつなぐ架け橋です。
          </p>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-20 bg-ocean-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">使い方はとてもシンプル</h2>
            <p className="mt-4 text-slate-600">3つのステップで、あなたのアイテムが海へ旅立ちます</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 left-0 w-full h-1 bg-ocean-400"></div>
              <div className="w-16 h-16 bg-ocean-100 text-ocean-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Recycle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">1. アイテムを登録</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                写真をとってアップロード。AIが魅力的な紹介文の作成をサポートするので、わずか1分で登録完了です。
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 left-0 w-full h-1 bg-ocean-500"></div>
              <div className="w-16 h-16 bg-ocean-100 text-ocean-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">2. 寄付先を選ぶ</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                「絵本が欲しい」「パラソルが足りない」など、各ビーチのニーズに合わせて寄付先を選択できます。
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm text-center relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 left-0 w-full h-1 bg-ocean-600"></div>
              <div className="w-16 h-16 bg-ocean-100 text-ocean-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">3. 送る・届ける</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                指定の場所に郵送するか、海に行くついでに専用BOXへ。あなたのアイテムが第二の人生を歩み始めます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature/Categories Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
           <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="md:w-1/2 relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-ocean-100 rounded-full z-0"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-sand-200 rounded-full z-0"></div>
                <img 
                  src="https://picsum.photos/800/600?random=20" 
                  alt="Reading at beach" 
                  className="relative z-10 rounded-2xl shadow-2xl w-full object-cover h-80 md:h-96"
                />
             </div>
             <div className="md:w-1/2">
               <h2 className="text-3xl font-bold text-slate-900 mb-6">こんなものが喜ばれます</h2>
               <div className="space-y-6">
                 <div className="flex group">
                   <div className="mr-4 mt-1 bg-amber-100 p-3 rounded-xl text-amber-600 group-hover:bg-amber-200 transition">
                     <BookOpen className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-slate-800">本・雑誌・絵本</h3>
                     <p className="text-slate-600 mt-2 text-sm">波音を聴きながらの読書は格別です。お子様向けの絵本や図鑑、リラックスできる写真集などが人気です。</p>
                   </div>
                 </div>
                 <div className="flex group">
                   <div className="mr-4 mt-1 bg-cyan-100 p-3 rounded-xl text-cyan-600 group-hover:bg-cyan-200 transition">
                     <Umbrella className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-slate-800">レジャー用品</h3>
                     <p className="text-slate-600 mt-2 text-sm">パラソル、折りたたみチェア、浮き輪など。倉庫で眠っているその道具が、誰かの休日を快適にします。</p>
                   </div>
                 </div>
               </div>
               <div className="mt-10">
                 <button 
                   onClick={() => navigate('/beaches')}
                   className="inline-flex items-center text-ocean-600 font-bold hover:text-ocean-700 transition group"
                 >
                   募集中のリストを見る 
                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </button>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-ocean-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/1920/1080?random=11')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            次の海へのドライブは、<br/>少し荷物を積んでいきませんか？
          </h2>
          <p className="text-ocean-100 text-lg mb-10 max-w-2xl mx-auto">
            あなたの小さなアクションが、持続可能な海の未来を作ります。<br/>
            まずは家の片付けから始めてみましょう。
          </p>
          <button 
            onClick={() => navigate('/donate')}
            className="px-10 py-4 bg-white text-ocean-900 font-bold rounded-full hover:bg-ocean-50 transition shadow-xl transform hover:-translate-y-1 inline-flex items-center"
          >
            無料で寄付をはじめる
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;