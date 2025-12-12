import React from 'react';
import { MOCK_BEACHES } from '../constants';
import { MapPin, BookOpen, Umbrella, AlertCircle } from 'lucide-react';
import { ItemCategory } from '../types';

interface BeachListProps {
  onSelectBeach: (id: string) => void;
}

const BeachList: React.FC<BeachListProps> = ({ onSelectBeach }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">寄付を待っているビーチ</h2>
          <p className="text-slate-500 text-sm mt-1">近くの海岸や、応援したい地域を探してみましょう</p>
        </div>
        {/* Simple filter mock */}
        <div className="hidden sm:flex gap-2">
          <span className="px-3 py-1 bg-ocean-100 text-ocean-700 rounded-full text-xs font-medium cursor-pointer">すべて</span>
          <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-medium cursor-pointer hover:bg-slate-50">本・雑誌</span>
          <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-medium cursor-pointer hover:bg-slate-50">レジャー</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_BEACHES.map((beach) => (
          <div key={beach.id} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={beach.imageUrl} 
                alt={beach.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                {beach.distance}
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-slate-900 mb-1">{beach.name}</h3>
              <p className="text-sm text-slate-500 mb-3">{beach.location}</p>
              
              <div className="mb-4">
                <p className="text-xs font-bold text-ocean-600 uppercase tracking-wide mb-2">Needs</p>
                <div className="flex flex-wrap gap-2">
                  {beach.needs.map((need, idx) => (
                    <span 
                      key={idx} 
                      className={`
                        inline-flex items-center px-2 py-1 rounded text-xs font-medium
                        ${need === ItemCategory.BOOKS ? 'bg-amber-100 text-amber-800' : 
                          need === ItemCategory.LEISURE ? 'bg-green-100 text-green-800' : 
                          'bg-slate-100 text-slate-800'}
                      `}
                    >
                      {need === ItemCategory.BOOKS && <BookOpen className="w-3 h-3 mr-1" />}
                      {need === ItemCategory.LEISURE && <Umbrella className="w-3 h-3 mr-1" />}
                      {need}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-1">
                {beach.description}
              </p>

              <button 
                onClick={() => onSelectBeach(beach.id)}
                className="w-full mt-auto py-2 bg-white border border-ocean-500 text-ocean-600 font-medium rounded-lg hover:bg-ocean-50 transition flex items-center justify-center"
              >
                このビーチに寄付する
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-ocean-50 border border-ocean-200 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-ocean-600 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold text-ocean-900 text-sm">配送について</h4>
          <p className="text-xs text-ocean-700 mt-1">
            各ビーチには「BeachShare集荷BOX」が設置されています。直接持ち込むか、指定の住所へ郵送（元払い）をお願いします。
            マッチング後に詳細な送付先が表示されます。
          </p>
        </div>
      </div>
    </div>
  );
};

export default BeachList;