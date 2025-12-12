import React, { useState } from 'react';
import { ItemCategory, ItemCondition } from '../types';
import { generateItemDescription } from '../services/geminiService';
import { Sparkles, Camera, Loader2, Send } from 'lucide-react';

interface DonationFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const DonationForm: React.FC<DonationFormProps> = ({ onSuccess, onCancel }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>(ItemCategory.BOOKS);
  const [condition, setCondition] = useState<ItemCondition>(ItemCondition.GOOD);
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGenerateDescription = async () => {
    if (!title) return;
    setIsGenerating(true);
    const text = await generateItemDescription(title, category);
    setDescription(text);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden max-w-2xl mx-auto border border-ocean-100">
      <div className="bg-ocean-500 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center">
          <Sparkles className="w-6 h-6 mr-2" />
          寄付アイテムを登録
        </h2>
        <p className="text-ocean-100 mt-1">AIが魅力的な紹介文を作成をお手伝いします</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Image Upload Simulation */}
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 transition cursor-pointer">
          <Camera className="w-10 h-10 mb-2 text-ocean-500" />
          <span className="text-sm font-medium">写真をアップロード</span>
          <span className="text-xs text-slate-400 mt-1">またはドラッグ＆ドロップ</span>
          <input type="file" className="hidden" accept="image/*" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">アイテム名</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition"
            placeholder="例: 海辺のカフカ（文庫本）、折りたたみチェア"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">カテゴリ</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ItemCategory)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-500 outline-none bg-white"
            >
              {Object.values(ItemCategory).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">状態</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as ItemCondition)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-500 outline-none bg-white"
            >
              {Object.values(ItemCondition).map((cond) => (
                <option key={cond} value={cond}>{cond}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-medium text-slate-700">説明・エピソード</label>
            <button
              type="button"
              onClick={handleGenerateDescription}
              disabled={!title || isGenerating}
              className="text-xs flex items-center text-ocean-600 hover:text-ocean-800 font-medium disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Sparkles className="w-3 h-3 mr-1" />}
              AIで自動作成
            </button>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-500 outline-none transition"
            placeholder="アイテムの状態や、おすすめの使い方などを記入してください。"
            required
          />
        </div>

        <div className="flex gap-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition"
          >
            キャンセル
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 px-4 py-3 bg-ocean-600 hover:bg-ocean-700 text-white font-bold rounded-lg shadow-md transition flex justify-center items-center"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                登録中...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                寄付リストに登録
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DonationForm;