import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  PlusCircle, 
  ShoppingBag, 
  CupSoda, 
  Box, 
  Apple, 
  Recycle,
  DollarSign,
  Leaf
} from 'lucide-react';
import { ReusableItem } from '../types';

interface ReusablesTrackerProps {
  reusables: ReusableItem[];
  onLogReuse: (itemId: string) => void;
  onAddReusable: (item: ReusableItem) => void;
}

export const ReusablesTracker: React.FC<ReusablesTrackerProps> = ({
  reusables,
  onLogReuse,
  onAddReusable,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Shopping Bags');
  const [costUSD, setCostUSD] = useState('12.00');
  const [co2Saved, setCo2Saved] = useState('0.15');
  const [plasticSaved, setPlasticSaved] = useState('20');

  const totalMoneySaved = reusables.reduce((acc, item) => acc + (item.timesUsed * (item.costUSD * 0.15)), 0);
  const totalCo2Saved = reusables.reduce((acc, item) => acc + (item.timesUsed * item.co2SavedPerUseKg), 0);
  const totalPlasticGramsSaved = reusables.reduce((acc, item) => acc + (item.timesUsed * item.plasticSavedPerUseGrams), 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const newItem: ReusableItem = {
      id: 'reu_' + Date.now(),
      name,
      category,
      costUSD: parseFloat(costUSD) || 10,
      co2SavedPerUseKg: parseFloat(co2Saved) || 0.1,
      plasticSavedPerUseGrams: parseFloat(plasticSaved) || 15,
      timesUsed: 1,
      dateAdded: new Date().toISOString().split('T')[0],
      iconName: 'Package',
    };

    onAddReusable(newItem);
    setName('');
    setShowAddModal(false);
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-[#4A7C59]" />;
      case 'CupSoda': return <CupSoda className="w-6 h-6 text-[#4A7C59]" />;
      case 'Apple': return <Apple className="w-6 h-6 text-[#7A4B2E]" />;
      case 'Box': return <Box className="w-6 h-6 text-[#4A7C59]" />;
      default: return <Package className="w-6 h-6 text-[#4A7C59]" />;
    }
  };

  return (
    <div className="space-y-6 pb-8">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-xs font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#3D4D41]">
            Zero-Waste Equipment
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A2E1C] dark:text-white mt-1">Reusable Alternatives & ROI Tracker</h2>
          <p className="text-xs sm:text-sm text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">
            Log uses for canvas bags, hydro flasks, glass jars & beeswax wraps to calculate dollar ROI
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Custom Reusable</span>
        </button>
      </div>

      {/* ROI Impact Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs">
          <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold tracking-wider">Total Reusable Swaps Logged</span>
          <span className="block text-2xl font-extrabold text-[#1A2E1C] dark:text-white mt-1">
            {reusables.reduce((a, b) => a + b.timesUsed, 0)} <span className="text-xs font-bold text-[#7A8C7F]">times</span>
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs">
          <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold tracking-wider">Plastic Avoided</span>
          <span className="block text-2xl font-extrabold text-[#4A7C59] dark:text-[#8FB996] mt-1">
            {(totalPlasticGramsSaved / 1000).toFixed(2)} <span className="text-xs font-bold text-[#7A8C7F]">kg</span>
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs">
          <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold tracking-wider">Estimated Dollar Savings</span>
          <span className="block text-2xl font-extrabold text-[#7A4B2E] dark:text-[#F9D4BB] mt-1">
            ${totalMoneySaved.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Reusables List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reusables.map((item) => {
          const estimatedSavingsUSD = (item.timesUsed * 0.15 * item.costUSD).toFixed(2);

          return (
            <div
              key={item.id}
              className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col justify-between space-y-4 hover:border-[#4A7C59] transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="p-3 rounded-2xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41]">
                  {getIcon(item.iconName)}
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#4A7C59]">
                  {item.category}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-base text-[#1A2E1C] dark:text-white">{item.name}</h3>
                <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">
                  Added {item.dateAdded} • Initial cost: ${item.costUSD.toFixed(2)}
                </p>
              </div>

              {/* Stat breakdown */}
              <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-xs">
                <div>
                  <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] font-bold uppercase block">Times Used</span>
                  <span className="font-extrabold text-sm text-[#1A2E1C] dark:text-white">{item.timesUsed}x</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] font-bold uppercase block">Est. ROI Saved</span>
                  <span className="font-extrabold text-sm text-[#7A4B2E] dark:text-[#F9D4BB]">${estimatedSavingsUSD}</span>
                </div>
              </div>

              {/* Log Use Button */}
              <button
                onClick={() => onLogReuse(item.id)}
                className="w-full py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>Log Today's Use (+25 XP)</span>
              </button>

            </div>
          );
        })}
      </div>

      {/* Custom Reusable Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-md bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-6 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl">
            <h3 className="text-lg font-bold mb-4 text-[#1A2E1C] dark:text-white">Add Reusable Alternative</h3>

            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Item Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Stainless Steel Bento Lunch Box"
                  className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                >
                  <option value="Shopping Bags">Shopping Bags</option>
                  <option value="Beverage">Beverage</option>
                  <option value="Kitchen Storage">Kitchen Storage</option>
                  <option value="Produce">Produce</option>
                  <option value="Bulk Storage">Bulk Storage</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Cost ($ USD)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={costUSD}
                    onChange={(e) => setCostUSD(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Plastic Saved/Use (g)</label>
                  <input
                    type="number"
                    value={plasticSaved}
                    onChange={(e) => setPlasticSaved(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F] dark:text-[#8FB996] text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#4A7C59] text-white text-xs font-bold"
                >
                  Save Reusable
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
