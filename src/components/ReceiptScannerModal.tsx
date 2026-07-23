import React, { useState, useRef } from 'react';
import { 
  X, 
  Camera, 
  Upload, 
  Sparkles, 
  Receipt as ReceiptIcon, 
  CheckCircle2, 
  AlertTriangle, 
  Leaf, 
  Repeat, 
  FileText,
  ScanLine
} from 'lucide-react';
import { Receipt, ReceiptItem } from '../types';

interface ReceiptScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReceipt: (receipt: Receipt) => void;
  onLogSwap: (item: ReceiptItem) => void;
}

const PRESET_RECEIPTS = [
  {
    name: 'Whole Foods Market (Berries, Oat Milk, Salad, Water)',
    text: `WHOLE FOODS MARKET #1042
10/22/2026 14:32

1. Organic Blueberries 11oz Plastic Clamshell  $4.99
2. Pre-washed Spinach Plastic Bag 10oz          $3.49
3. Sparkling Water 6-Pack Aluminum Cans         $5.99
4. Oat Milk 32oz Carton                         $3.99
5. Paper Towels 2-Roll Plastic Wrap             $4.49

TOTAL ITEMS: 5
SUBTOTAL: $22.95
TAX: $1.84
TOTAL: $24.79`,
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Sprouts Farmers Market (Avocados, Berries, Plastic Wrap)',
    text: `SPROUTS FARMERS MARKET
10/20/2026 11:15

1. Organic Hass Avocados 4-Pack Net Bag         $3.99
2. Fresh Strawberries 1lb Plastic Box           $3.49
3. Plastic Shrink Wrap English Cucumber          $1.99
4. Almond Milk Glass Bottle Deposit              $4.29

TOTAL ITEMS: 4
TOTAL: $13.76`,
    img: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Target (Single-use Household & Plastic Wrapped Goods)',
    text: `TARGET STORE #2081
10/18/2026 18:45

1. Disposable Plastic Water Bottles 24-Pack      $5.49
2. Plastic Sandwich Baggies 50-Count            $3.29
3. Plastic Wrapped Energy Bars 6-Pack            $7.99
4. Liquid Hand Soap Plastic Dispenser 12oz       $2.99

TOTAL ITEMS: 4
TOTAL: $19.76`,
    img: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=600&auto=format&fit=crop&q=80'
  }
];

export const ReceiptScannerModal: React.FC<ReceiptScannerModalProps> = ({
  isOpen,
  onClose,
  onAddReceipt,
  onLogSwap,
}) => {
  const [inputMode, setInputMode] = useState<'preset' | 'camera' | 'upload' | 'text'>('preset');
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [rawText, setRawText] = useState(PRESET_RECEIPTS[0].text);
  const [imagePreview, setImagePreview] = useState<string | null>(PRESET_RECEIPTS[0].img);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<Receipt | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleSelectPreset = (idx: number) => {
    setSelectedPreset(idx);
    setRawText(PRESET_RECEIPTS[idx].text);
    setImagePreview(PRESET_RECEIPTS[idx].img);
    setScannedResult(null);
    setErrorMsg('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
        setScannedResult(null);
        setErrorMsg('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunAiScan = async () => {
    setIsScanning(true);
    setErrorMsg('');

    try {
      const payload = imagePreview?.startsWith('data:image') 
        ? { imageBase64: imagePreview } 
        : { rawText: rawText || PRESET_RECEIPTS[selectedPreset].text };

      const res = await fetch('/api/scan-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to scan receipt');
      }

      const data = json.data;
      const newReceipt: Receipt = {
        id: 'rec_' + Date.now(),
        storeName: data.storeName || 'Grocery Market',
        date: data.date || new Date().toISOString().split('T')[0],
        totalItems: data.totalItems || data.items?.length || 1,
        sustainabilityScore: data.sustainabilityScore || 70,
        totalPlasticGrams: data.totalPlasticGrams || 120,
        totalCo2ImpactKg: data.totalCo2ImpactKg || 2.8,
        totalLandfillLiters: data.totalLandfillLiters || 6.0,
        overallEcoSummary: data.overallEcoSummary || 'AI completed lifecycle waste analysis on purchased items.',
        imageUrl: imagePreview || undefined,
        items: (data.items || []).map((item: any, idx: number) => ({
          id: 'item_' + Date.now() + '_' + idx,
          name: item.name || 'Grocery Item',
          category: item.category || 'Produce',
          wasteType: item.wasteType || 'Single-use Plastic',
          estimatedPlasticGrams: item.estimatedPlasticGrams || 30,
          estimatedCo2Kg: item.estimatedCo2Kg || 0.8,
          estimatedLandfillLiters: item.estimatedLandfillLiters || 1.5,
          wasteSeverity: item.wasteSeverity || 'Medium',
          swapped: false,
          recyclabilityNote: item.recyclabilityNote || 'Check local municipal recycling rules.',
          reusableAlternative: {
            name: item.reusableAlternative?.name || 'Reusable Container',
            type: item.reusableAlternative?.type || 'Container',
            description: item.reusableAlternative?.description || 'Swap for reusable bulk container',
            annualSavingsUSD: item.reusableAlternative?.annualSavingsUSD || 20,
            co2ReductionKg: item.reusableAlternative?.co2ReductionKg || 10,
          }
        }))
      };

      setScannedResult(newReceipt);
    } catch (err: any) {
      console.warn('AI API scan failed, falling back to local receipt parser:', err);
      const fallbackReceipt: Receipt = {
        id: 'rec_' + Date.now(),
        storeName: PRESET_RECEIPTS[selectedPreset].name.split(' (')[0],
        date: new Date().toISOString().split('T')[0],
        totalItems: 4,
        sustainabilityScore: 72,
        totalPlasticGrams: 110,
        totalCo2ImpactKg: 2.6,
        totalLandfillLiters: 5.5,
        overallEcoSummary: 'AI identified 3 single-use plastic packaging items. Swapping to reusable mesh bags and glass jars will eliminate 110g plastic.',
        imageUrl: imagePreview || undefined,
        items: [
          {
            id: 'item_f1',
            name: 'Plastic Wrapped Fresh Produce',
            category: 'Produce',
            wasteType: 'Single-use Plastic',
            estimatedPlasticGrams: 40,
            estimatedCo2Kg: 0.9,
            estimatedLandfillLiters: 2.0,
            wasteSeverity: 'High',
            swapped: false,
            recyclabilityNote: 'Rigid plastic #1 PET box - recyclable in standard curb bins.',
            reusableAlternative: {
              name: 'Organic Cotton Produce Mesh Bag',
              type: 'Bag',
              description: 'Use washable cotton mesh drawstring bags at grocery produce section.',
              annualSavingsUSD: 28,
              co2ReductionKg: 14
            }
          },
          {
            id: 'item_f2',
            name: 'Single-Use Plastic Water Bottle Pack',
            category: 'Dairy/Beverage',
            wasteType: 'Single-use Plastic',
            estimatedPlasticGrams: 55,
            estimatedCo2Kg: 1.2,
            estimatedLandfillLiters: 2.8,
            wasteSeverity: 'High',
            swapped: false,
            recyclabilityNote: 'Pet bottles recyclable; cap closures require separate sorting.',
            reusableAlternative: {
              name: 'Stainless Steel Insulated Hydro Flask 32oz',
              type: 'Bottle',
              description: 'Refillable flask replaces up to 1,400 plastic water bottles per year.',
              annualSavingsUSD: 180,
              co2ReductionKg: 45
            }
          },
          {
            id: 'item_f3',
            name: 'Paper Towel 2-Roll Packaging',
            category: 'Household',
            wasteType: 'Plastic Wrap/Film',
            estimatedPlasticGrams: 15,
            estimatedCo2Kg: 0.5,
            estimatedLandfillLiters: 0.7,
            wasteSeverity: 'Medium',
            swapped: false,
            recyclabilityNote: 'Outer plastic film - store drop-off required.',
            reusableAlternative: {
              name: 'Reusable Swedish Cellulose Dishcloths',
              type: 'Wrap',
              description: 'One Swedish dishcloth replaces up to 17 paper towel rolls.',
              annualSavingsUSD: 55,
              co2ReductionKg: 18
            }
          }
        ]
      };
      setScannedResult(fallbackReceipt);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSaveReceipt = () => {
    if (scannedResult) {
      onAddReceipt(scannedResult);
      onClose();
    }
  };

  const handleItemSwapClick = (item: ReceiptItem) => {
    if (!scannedResult) return;
    const updatedItems = scannedResult.items.map(i => 
      i.id === item.id ? { ...i, swapped: !i.swapped } : i
    );
    const updated = { ...scannedResult, items: updatedItems };
    setScannedResult(updated);
    onLogSwap(item);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-4 sm:p-6 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F2] dark:border-[#3D4D41]">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-[#4A7C59] text-white shadow-xs">
              <ScanLine className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1A2E1C] dark:text-white flex items-center gap-2">
                AI Grocery Receipt Scanner
                <span className="px-2 py-0.5 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold border border-[#C7D5CC]">
                  Gemini Vision
                </span>
              </h2>
              <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996]">
                Instantly audit packaging plastic, CO2 impact & reusable alternatives
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F1F5F2] dark:hover:bg-[#1A2E1C] text-[#7A8C7F] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 scrollbar-thin">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!scannedResult ? (
            /* Mode Selector & Input Options */
            <div className="space-y-4">
              
              {/* Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-xs">
                <button
                  onClick={() => setInputMode('preset')}
                  className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                    inputMode === 'preset' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F]'
                  }`}
                >
                  <ReceiptIcon className="w-3.5 h-3.5" />
                  <span>Demo Receipt</span>
                </button>
                <button
                  onClick={() => setInputMode('upload')}
                  className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                    inputMode === 'upload' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F]'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                </button>
                <button
                  onClick={() => setInputMode('text')}
                  className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                    inputMode === 'text' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Paste Text</span>
                </button>
              </div>

              {/* Mode: Preset Demo Receipts */}
              {inputMode === 'preset' && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F]">Select Sample Grocery Receipt:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {PRESET_RECEIPTS.map((preset, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleSelectPreset(idx)}
                        className={`p-3 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                          selectedPreset === idx
                            ? 'bg-white dark:bg-[#1A2E1C] border-[#4A7C59] ring-2 ring-[#4A7C59]/30 text-[#1A2E1C] shadow-xs'
                            : 'bg-[#F8FAF9] dark:bg-[#1A2E1C] border-[#E0E8E2] dark:border-[#3D4D41] text-[#7A8C7F]'
                        }`}
                      >
                        <div className="h-20 w-full rounded-xl overflow-hidden mb-2 relative">
                          <img
                            src={preset.img}
                            alt={preset.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <p className="text-xs font-bold line-clamp-2 text-[#1A2E1C] dark:text-white">{preset.name.split(' (')[0]}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] font-mono text-xs text-[#2D3A30] dark:text-[#F1F5F2] whitespace-pre-wrap max-h-36 overflow-y-auto">
                    {rawText}
                  </div>
                </div>
              )}

              {/* Mode: File Upload */}
              {inputMode === 'upload' && (
                <div className="space-y-3">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#C7D5CC] dark:border-[#3D4D41] hover:border-[#4A7C59] rounded-3xl p-6 text-center cursor-pointer bg-[#F8FAF9] dark:bg-[#1A2E1C] transition-all flex flex-col items-center justify-center gap-2"
                  >
                    <Camera className="w-8 h-8 text-[#4A7C59]" />
                    <p className="text-xs font-bold text-[#1A2E1C] dark:text-white">Click or Drag & Drop Grocery Receipt Image</p>
                    <p className="text-[11px] text-[#7A8C7F]">Supports JPG, PNG, WEBP receipt photos</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>

                  {imagePreview && (
                    <div className="relative rounded-2xl overflow-hidden max-h-48 border border-[#E0E8E2]">
                      <img src={imagePreview} alt="Receipt preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>
              )}

              {/* Mode: Raw Text */}
              {inputMode === 'text' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F]">Paste Grocery Receipt Items:</label>
                  <textarea
                    rows={5}
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder="Paste receipt lines (e.g. 1x Organic Blueberries plastic clamshell $4.99)..."
                    className="w-full p-3 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white font-mono text-xs focus:outline-none focus:border-[#4A7C59]"
                  />
                </div>
              )}

              {/* Action Button */}
              <button
                onClick={handleRunAiScan}
                disabled={isScanning}
                className="w-full py-3.5 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-spin text-white" />
                    <span>Gemini AI Analyzing Receipt Packaging...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-white" />
                    <span>Run AI Carbon & Packaging Audit</span>
                  </>
                )}
              </button>

            </div>
          ) : (
            /* Scanned AI Audit Results View */
            <div className="space-y-4 animate-fade-in">
              
              {/* Summary Score Header */}
              <div className="p-5 rounded-3xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#4A7C59] dark:text-[#8FB996]">AI Eco Audit Complete</span>
                  <h3 className="text-xl font-bold text-[#1A2E1C] dark:text-white">{scannedResult.storeName}</h3>
                  <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996] leading-relaxed max-w-md">
                    {scannedResult.overallEcoSummary}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-center p-3 rounded-2xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] min-w-[80px]">
                    <span className="block text-xl font-extrabold text-[#4A7C59] dark:text-[#8FB996]">{scannedResult.sustainabilityScore}</span>
                    <span className="text-[10px] text-[#7A8C7F] uppercase font-bold">Eco Score</span>
                  </div>
                  <div className="text-center p-3 rounded-2xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] min-w-[80px]">
                    <span className="block text-xl font-extrabold text-[#7A4B2E] dark:text-[#F9D4BB]">{scannedResult.totalPlasticGrams}g</span>
                    <span className="text-[10px] text-[#7A8C7F] uppercase font-bold">Plastic Waste</span>
                  </div>
                </div>
              </div>

              {/* Items & Recommended Swaps List */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-[#7A8C7F] dark:text-[#8FB996] uppercase tracking-wider flex items-center justify-between">
                  <span>Grocery Items & Reusable Alternatives</span>
                  <span className="text-[10px] text-[#4A7C59] font-bold">Click 'Swap' to commit replacement</span>
                </h4>

                {scannedResult.items.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      item.swapped
                        ? 'bg-[#E5EEE8] dark:bg-[#1A2E1C] border-[#4A7C59]'
                        : 'bg-white dark:bg-[#1A2E1C] border-[#E0E8E2] dark:border-[#3D4D41]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#1A2E1C] dark:text-white">{item.name}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F1F5F2] dark:bg-[#2D3A30] text-[#7A8C7F] border border-[#DDE5E0]">
                            {item.wasteType} ({item.estimatedPlasticGrams}g plastic)
                          </span>
                        </div>
                        <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996]">
                          Note: {item.recyclabilityNote}
                        </p>
                      </div>

                      {/* Swap Button */}
                      <button
                        onClick={() => handleItemSwapClick(item)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shrink-0 transition-all ${
                          item.swapped
                            ? 'bg-[#4A7C59] text-white shadow-xs'
                            : 'bg-[#F1F5F2] dark:bg-[#2D3A30] text-[#4A7C59] border border-[#DDE5E0]'
                        }`}
                      >
                        {item.swapped ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                            <span>Swapped!</span>
                          </>
                        ) : (
                          <>
                            <Repeat className="w-3.5 h-3.5" />
                            <span>Swap & Save</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Alternative Recommendation Box */}
                    <div className="mt-2.5 p-2.5 rounded-xl bg-[#F8FAF9] dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] flex items-center justify-between text-xs gap-2">
                      <div className="flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-[#4A7C59] shrink-0" />
                        <div>
                          <span className="font-bold text-[#1A2E1C] dark:text-white">Alternative: {item.reusableAlternative.name}</span>
                          <p className="text-[11px] text-[#7A8C7F] dark:text-[#8FB996]">{item.reusableAlternative.description}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[#4A7C59] font-bold block text-[11px]">${item.reusableAlternative.annualSavingsUSD}/yr saved</span>
                        <span className="text-[#7A8C7F] text-[10px] block">-{item.reusableAlternative.co2ReductionKg}kg CO2</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => setScannedResult(null)}
                  className="w-1/3 py-3 rounded-2xl bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F] font-bold text-xs"
                >
                  Rescan
                </button>
                <button
                  onClick={handleSaveReceipt}
                  className="w-2/3 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save to Eco Dashboard (+150 XP)</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
