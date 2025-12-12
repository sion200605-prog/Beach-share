import React from 'react';
import { BADGES } from '../constants';
import { Trophy, Gift, Heart } from 'lucide-react';

const MOCK_DATA = [
  { name: '4月', donations: 2 },
  { name: '5月', donations: 5 },
  { name: '6月', donations: 3 },
  { name: '7月', donations: 8 },
  { name: '8月', donations: 12 },
  { name: '9月', donations: 4 },
];

const Dashboard: React.FC = () => {
  const maxDonation = Math.max(...MOCK_DATA.map(d => d.donations));

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-ocean-500 to-ocean-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded">Total</span>
          </div>
          <p className="text-ocean-100 text-sm font-medium">これまでの寄付数</p>
          <h3 className="text-4xl font-bold mt-1">34 <span className="text-lg font-normal opacity-80">items</span></h3>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-rose-100 rounded-lg">
              <Heart className="w-6 h-6 text-rose-500" />
            </div>
            <span className="text-xs font-medium bg-rose-50 text-rose-600 px-2 py-1 rounded">Rank</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">地域貢献ランク</p>
          <h3 className="text-4xl font-bold text-slate-800 mt-1">Silver</h3>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-100 rounded-lg">
              <Trophy className="w-6 h-6 text-amber-500" />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium">次のバッジまで</p>
          <div className="mt-2 w-full bg-slate-100 rounded-full h-2.5">
            <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '70%' }}></div>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-right">あと 3 回の寄付</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CSS Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">月別活動レポート</h3>
          <div className="h-64 w-full flex items-end justify-between space-x-2 sm:space-x-4 px-2">
            {MOCK_DATA.map((entry, index) => {
              const heightPercentage = (entry.donations / maxDonation) * 100;
              return (
                <div key={index} className="flex flex-col items-center w-full group relative">
                  {/* Tooltip */}
                  <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs py-1 px-2 rounded mb-1 pointer-events-none whitespace-nowrap z-10">
                    {entry.donations} items
                  </div>
                  
                  {/* Bar */}
                  <div 
                    className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 ease-out hover:brightness-110 ${entry.donations > 5 ? 'bg-ocean-500' : 'bg-slate-300'}`}
                    style={{ height: `${heightPercentage}%` }}
                  ></div>
                  
                  {/* Label */}
                  <span className="text-xs text-slate-400 mt-2 font-medium">{entry.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">獲得バッジコレクション</h3>
          <div className="space-y-4">
            {BADGES.map((badge) => (
              <div key={badge.id} className="flex items-center p-3 rounded-lg hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
                <div className="w-12 h-12 flex items-center justify-center text-2xl bg-slate-100 rounded-full mr-4 shadow-inner">
                  {badge.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{badge.name}</h4>
                  <p className="text-sm text-slate-500">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;