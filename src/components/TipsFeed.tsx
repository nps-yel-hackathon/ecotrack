import React, { useState } from 'react';
import { 
  Sparkles, 
  ThumbsUp, 
  Plus, 
  Lightbulb, 
  X, 
  Send 
} from 'lucide-react';
import { EcoTip } from '../types';

interface TipsFeedProps {
  tips: EcoTip[];
  onVoteTip: (tipId: string) => void;
  onAddTip: (tip: EcoTip) => void;
  recentItems?: string[];
}

export const TipsFeed: React.FC<TipsFeedProps> = ({
  tips,
  onVoteTip,
  onAddTip,
  recentItems,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Kitchen' | 'Shopping' | 'Bathroom' | 'Food Waste' | 'On the Go'>('Kitchen');
  const [newDescription, setNewDescription] = useState('');

  const filteredTips = selectedCategory === 'All'
    ? tips
    : tips.filter(t => t.category === selectedCategory);

  const handleGenerateAiTips = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/eco-tips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory === 'All' ? 'Kitchen' : selectedCategory,
          recentItems: recentItems || ['Organic Blueberries', 'Paper Towels', 'Water Bottles'],
        }),
      });

      const json = await res.json();
      if (json.success && json.tips && json.tips.length > 0) {
        json.tips.forEach((t: any) => {
          const aiTip: EcoTip = {
            id: 'tip_ai_' + Date.now() + '_' + Math.random(),
            title: t.title || 'Smart Zero-Waste Hack',
            category: (t.category as any) || 'Kitchen',
            description: t.description || 'Reduce single-use plastic waste.',
            difficulty: t.difficulty || 'Easy',
            impactRating: t.impactRating || 'High Impact',
            estimatedCo2SavedKgYearly: t.estimatedCo2SavedKgYearly || 15,
            votesCount: 12,
            hasVoted: false,
            author: 'Gemini Eco AI',
            date: new Date().toISOString().split('T')[0],
          };
          onAddTip(aiTip);
        });
      }
    } catch (e) {
      console.error('Failed to generate AI tips', e);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSubmitTip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) return;

    const customTip: EcoTip = {
      id: 'tip_' + Date.now(),
      title: newTitle,
      category: newCategory,
      description: newDescription,
      difficulty: 'Easy',
      impactRating: 'High Impact',
      estimatedCo2SavedKgYearly: 20,
      votesCount: 1,
      hasVoted: true,
      author: 'Maya Lin (You)',
      date: new Date().toISOString().split('T')[0],
    };

    onAddTip(customTip);
    setNewTitle('');
    setNewDescription('');
    setShowSubmitModal(false);
  };

  return (
    <div className="space-y-6 pb-8">
      
      {/* Header & AI Generator Trigger */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-xs font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#3D4D41] flex items-center gap-1 w-max mb-1">
            <Lightbulb className="w-3.5 h-3.5 text-[#7A4B2E] dark:text-[#F9D4BB]" />
            Community Knowledge Hub
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A2E1C] dark:text-white">Zero-Waste Reduction Hacks & Tips</h2>
          <p className="text-xs sm:text-sm text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">
            Discover community-tested eco tips or request personalized AI hacks from Gemini
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={handleGenerateAiTips}
            disabled={isGeneratingAi}
            className="flex-1 md:flex-none px-4 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isGeneratingAi ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAi ? 'Generating AI Hacks...' : 'Ask AI for Tips'}</span>
          </button>
          
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-3 rounded-2xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#2D3A30] dark:text-[#F1F5F2] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-[#E5EEE8]"
          >
            <Plus className="w-4 h-4" />
            <span>Share Tip</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
        {['All', 'Kitchen', 'Shopping', 'Bathroom', 'Food Waste', 'On the Go'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-2xl font-bold uppercase tracking-wider text-[11px] whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#4A7C59] text-white shadow-xs'
                : 'bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tips Cards Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTips.map((tip) => (
          <div
            key={tip.id}
            className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col justify-between space-y-4 hover:border-[#4A7C59] transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-0.5 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#4A7C59]">
                  {tip.category}
                </span>
                <span className="text-[11px] text-[#7A8C7F] dark:text-[#8FB996] font-semibold">
                  By {tip.author} • {tip.date}
                </span>
              </div>

              <h3 className="font-bold text-base text-[#1A2E1C] dark:text-white">{tip.title}</h3>
              <p className="text-xs text-[#2D3A30] dark:text-[#F1F5F2] leading-relaxed">
                {tip.description}
              </p>
            </div>

            {/* Impact Badge & Upvote button */}
            <div className="flex items-center justify-between pt-3 border-t border-[#F1F5F2] dark:border-[#3D4D41] text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAF9] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold uppercase tracking-wider border border-[#E0E8E2] dark:border-[#3D4D41]">
                  ⚡ {tip.impactRating} (-{tip.estimatedCo2SavedKgYearly}kg CO2/yr)
                </span>
              </div>

              <button
                onClick={() => onVoteTip(tip.id)}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                  tip.hasVoted
                    ? 'bg-[#F9D4BB] text-[#7A4B2E] border border-[#F0C4A5]'
                    : 'bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F] dark:text-[#8FB996] border border-[#DDE5E0] dark:border-[#3D4D41] hover:bg-[#E5EEE8]'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{tip.votesCount} {tip.hasVoted ? 'Upvoted!' : 'Upvote'}</span>
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Submit Tip Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-md bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-6 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1A2E1C] dark:text-white">Share Your Eco Tip</h3>
              <button onClick={() => setShowSubmitModal(false)}>
                <X className="w-5 h-5 text-[#7A8C7F]" />
              </button>
            </div>

            <form onSubmit={handleSubmitTip} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Tip Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Save Berries with Vinegar Bath Rinse"
                  className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                >
                  <option value="Kitchen">Kitchen</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bathroom">Bathroom</option>
                  <option value="Food Waste">Food Waste</option>
                  <option value="On the Go">On the Go</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Tip Details</label>
                <textarea
                  rows={4}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Explain your zero-waste technique step-by-step..."
                  className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F] dark:text-[#8FB996] text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Tip (+50 XP)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
