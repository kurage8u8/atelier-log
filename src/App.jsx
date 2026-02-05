import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  LineChart, List, Package, RefreshCw, Settings, Plus, X, Camera, ChevronRight, 
  Calculator, Trash2, CheckCircle, Receipt, Image as ImageIcon, 
  Search, Pencil, ArrowLeft, Download, Target,  
  Calendar as CalendarIcon, ChevronDown, Layers, Tag, PieChart, Grid, 
  ChevronLeft, ChevronRight as ChevronRightIcon, Home, FileText, BarChart3, ShoppingBag, ExternalLink, MessageSquare, AlertCircle, Info, Save, Minus, Upload
} from 'lucide-react';

// --- 定数 ---
const PLATFORM_RATES = {
  'イベント・対面': 0.0,
  'minne': 10.56,
  'Creema': 11.0,
  'BASE': 6.6, 
  'iichi': 20.0,
  'Pinkoi': 15.0,
  '委託販売': 30.0,
  'Instagram/DM': 0.0,
  'その他': 0.0
};

const DEFAULT_CATEGORIES = ['ピアス/イヤリング', '指輪', 'ネックレス', 'ヘアアクセ', 'バッグ/ポーチ', 'スマホケース', '文房具', '雑貨', 'その他'];

const INITIAL_PRODUCTS = [
  { id: 1, name: '新作ピアス', price: 2500, cost: 400, shipping: 120, packing: 50, stock: 5, image: null, category: 'ピアス/イヤリング' },
  { id: 2, name: 'ビーズ指輪', price: 800, cost: 100, shipping: 120, packing: 30, stock: 12, image: null, category: '指輪' },
];

const INITIAL_SALES_DATA = [
    { id: 101, name: '新作ピアス', price: 2500, purchasePrice: 400, shipping: 120, packing: 50, otherCost: 0, fee: 264, soldDate: new Date().toISOString().split('T')[0].replace(/-/g, '/'), listingDate: '-', platform: 'minne', type: 'sales', image: null, productId: 1, category: 'ピアス/イヤリング' },
];

// --- ヘルパー関数 ---
const safeParse = (val) => {
    const parsed = parseInt(val);
    return isNaN(parsed) ? 0 : parsed;
};

const formatDateForInput = (dateStr) => {
    if (!dateStr) return new Date().toISOString().split('T')[0];
    if (dateStr.includes('-')) return dateStr;
    return dateStr.replace(/\//g, '-');
};

// --- コンポーネント定義 ---

const Header = ({ title, onBack, rightContent }) => (
    <header className="sticky top-0 bg-stone-50 border-b border-stone-200 z-10 px-4 h-16 flex items-center justify-between shadow-sm">
        <div className="flex items-center w-24">
            {onBack && (
                <button 
                    onClick={onBack} 
                    className="flex items-center text-stone-600 font-bold bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200 active:bg-stone-100"
                >
                    <Home size={18} className="mr-1 text-orange-500" />
                    <span className="text-xs">ホーム</span>
                </button>
            )}
        </div>
        
        <h1 className="text-lg font-bold text-stone-700 absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            {title}
        </h1>
        
        <div className="flex items-center justify-end w-24">
            {rightContent}
        </div>
    </header>
);

const HomeMenu = ({ totalSales, monthlyGoal, onNavigate, onOpenEntryForm }) => {
    const goal = typeof monthlyGoal === 'number' ? monthlyGoal : 50000;
    const sales = typeof totalSales === 'number' ? totalSales : 0;
    const progress = Math.min((sales / (goal || 1)) * 100, 100);
    const remaining = Math.max(0, goal - sales);
    
    return (
        <div className="p-4 bg-stone-100 min-h-screen pb-24 font-sans text-stone-700">
            <div className="flex justify-center mb-6 mt-2">
                <h1 className="text-2xl font-light tracking-widest text-stone-600">Atelier Log</h1>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 text-center border border-orange-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-orange-400"></div>
                <h2 className="text-stone-400 text-sm mb-1 font-bold">今月の売上</h2>
                <div className="text-4xl font-bold text-stone-800 mb-2 font-mono tracking-tight">
                    ¥{sales.toLocaleString()}
                </div>
                <div className="flex items-center justify-center text-xs text-stone-400 mb-3 bg-stone-50 py-1 px-3 rounded-full mx-auto w-fit">
                   <Target size={12} className="mr-1"/> 目標: ¥{goal.toLocaleString()} まで あと ¥{remaining.toLocaleString()}
                </div>
                <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden">
                    <div className="bg-orange-400 h-3 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button 
                    onClick={onOpenEntryForm}
                    className="col-span-2 bg-orange-500 text-white rounded-2xl p-6 shadow-md flex items-center justify-center active:scale-95 transition-transform group"
                >
                    <div className="bg-white/20 p-3 rounded-full mr-4 group-hover:bg-white/30 transition-colors">
                        <Plus size={32} />
                    </div>
                    <div className="text-left">
                        <span className="block text-xl font-bold">売上を入力する</span>
                        <span className="text-xs opacity-90">商品が売れたらここ！</span>
                    </div>
                </button>

                <button 
                    onClick={() => onNavigate('register')}
                    className="bg-white text-stone-700 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center active:bg-orange-50 transition-colors border-b-4 border-stone-200 active:border-b-0 active:translate-y-1 h-32"
                >
                    <Calculator size={32} className="mb-2 text-orange-400" />
                    <span className="font-bold">イベントレジ</span>
                    <span className="text-[10px] text-stone-400 mt-1">電卓がわりに</span>
                </button>

                <button 
                    onClick={() => onNavigate('list')}
                    className="bg-white text-stone-700 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center active:bg-orange-50 transition-colors border-b-4 border-stone-200 active:border-b-0 active:translate-y-1 h-32"
                >
                    <FileText size={32} className="mb-2 text-blue-400" />
                    <span className="font-bold">売上ノート</span>
                    <span className="text-[10px] text-stone-400 mt-1">履歴を確認</span>
                </button>

                <button 
                    onClick={() => onNavigate('inventory')}
                    className="bg-white text-stone-700 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center active:bg-orange-50 transition-colors border-b-4 border-stone-200 active:border-b-0 active:translate-y-1 h-32"
                >
                    <ShoppingBag size={32} className="mb-2 text-green-400" />
                    <span className="font-bold">作品リスト</span>
                    <span className="text-[10px] text-stone-400 mt-1">在庫・マスタ</span>
                </button>
                
                <button 
                    onClick={() => onNavigate('analysis')}
                    className="bg-white text-stone-700 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center active:bg-orange-50 transition-colors border-b-4 border-stone-200 active:border-b-0 active:translate-y-1 h-32"
                >
                    <BarChart3 size={32} className="mb-2 text-purple-400" />
                    <span className="font-bold">成績表</span>
                    <span className="text-[10px] text-stone-400 mt-1">グラフで分析</span>
                </button>

                 <button 
                    onClick={() => onNavigate('settings')}
                    className="bg-stone-200 text-stone-500 rounded-2xl p-4 shadow-inner flex flex-col items-center justify-center active:bg-stone-300 transition-colors h-32"
                >
                    <Settings size={28} className="mb-2" />
                    <span className="font-bold text-sm">設定</span>
                </button>
            </div>
            
            <div className="mt-8 text-center text-xs text-stone-400">
                今日も一日、楽しく創作しましょう♪
            </div>
        </div>
    );
};

const CalendarView = ({ salesData, onSelectDate }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    
    const daysInMonth = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const days = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();
        
        const dateArray = [];
        for (let i = 0; i < firstDay; i++) {
            dateArray.push(null); 
        }
        for (let i = 1; i <= days; i++) {
            dateArray.push(new Date(year, month, i));
        }
        return dateArray;
    }, [currentDate]);

    const dailyStats = useMemo(() => {
        const stats = {};
        salesData.forEach(item => {
            const dateStr = item.soldDate.replace(/\//g, '-');
            const d = new Date(dateStr);
            const key = d.toLocaleDateString(); 
            
            if (!stats[key]) stats[key] = { sales: false, expense: false, total: 0 };
            
            if (item.type === 'expense') {
                stats[key].expense = true;
                stats[key].total -= (safeParse(item.otherCost) || 0);
            } else {
                stats[key].sales = true;
                stats[key].total += (safeParse(item.price) || 0);
            }
        });
        return stats;
    }, [salesData]);

    const changeMonth = (offset) => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
    };

    const monthlyTotal = useMemo(() => {
        let sales = 0;
        let expense = 0;
        salesData.forEach(item => {
            const dateStr = item.soldDate.replace(/\//g, '-');
            const itemDate = new Date(dateStr);
            if (itemDate.getMonth() === currentDate.getMonth() && itemDate.getFullYear() === currentDate.getFullYear()) {
                if (item.type === 'expense') expense += safeParse(item.otherCost);
                else sales += safeParse(item.price);
            }
        });
        return { sales, expense };
    }, [salesData, currentDate]);

    return (
        <div className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm mx-4 mt-4">
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => changeMonth(-1)} className="p-2 bg-stone-100 rounded-full text-stone-600"><ChevronLeft size={24}/></button>
                <span className="font-bold text-xl text-stone-700">{currentDate.getFullYear()}年 {currentDate.getMonth() + 1}月</span>
                <button onClick={() => changeMonth(1)} className="p-2 bg-stone-100 rounded-full text-stone-600"><ChevronRightIcon size={24}/></button>
            </div>

            <div className="flex justify-around mb-4 text-xs bg-gray-50 p-2 rounded">
                <div className="text-center">
                    <span className="text-gray-500 block">売上</span>
                    <span className="font-bold text-blue-500">¥{monthlyTotal.sales.toLocaleString()}</span>
                </div>
                <div className="text-center">
                    <span className="text-gray-500 block">経費</span>
                    <span className="font-bold text-red-500">¥{monthlyTotal.expense.toLocaleString()}</span>
                </div>
            </div>

            <div className="grid grid-cols-7 text-center text-sm font-bold text-stone-400 mb-2">
                <div className="text-red-400">日</div>
                <div>月</div><div>火</div><div>水</div><div>木</div><div>金</div>
                <div className="text-blue-400">土</div>
            </div>

            <div className="grid grid-cols-7 gap-1">
                {daysInMonth.map((date, idx) => {
                    if (!date) return <div key={idx} className="h-16"></div>;
                    
                    const dateKey = date.toLocaleDateString();
                    const stat = dailyStats[dateKey];
                    const isToday = new Date().toDateString() === date.toDateString();

                    return (
                        <div 
                            key={idx} 
                            onClick={() => onSelectDate(dateKey)} 
                            className={`h-16 border border-stone-100 rounded flex flex-col items-center justify-start pt-1 cursor-pointer transition-colors ${isToday ? 'bg-orange-50 border-orange-200' : 'hover:bg-stone-50'}`}
                        >
                            <span className={`text-sm ${isToday ? 'font-bold text-orange-500' : 'text-stone-600'}`}>{date.getDate()}</span>
                            <div className="flex space-x-1 mt-1">
                                {stat?.sales && <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>}
                                {stat?.expense && <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>}
                            </div>
                            {stat && (
                                <span className={`text-[9px] mt-auto mb-1 font-bold ${stat.total >= 0 ? 'text-blue-500' : 'text-red-500'}`}>
                                    {stat.total > 0 ? '+' : ''}{Math.abs(stat.total) > 9999 ? Math.floor(stat.total/1000)+'k' : stat.total.toLocaleString()}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const Dashboard = ({ salesData, monthlyGoal, setMonthlyGoal, onBack }) => {
  const totalSales = salesData.reduce((sum, item) => {
      if (item.type === 'expense') return sum;
      return sum + safeParse(item.price);
  }, 0);
  
  const totalCost = salesData.reduce((sum, item) => {
    const cost = safeParse(item.purchasePrice) + safeParse(item.shipping) + safeParse(item.packing) + safeParse(item.otherCost) + safeParse(item.fee);
    return sum + cost;
  }, 0);

  const netProfit = totalSales - totalCost;
  const profitMargin = totalSales > 0 ? ((netProfit / totalSales) * 100).toFixed(1) : "0.0";
  const currentDate = new Date();
  const yearMonth = `${currentDate.getFullYear()}年${currentDate.getMonth() + 1}月`;
  const maxVal = Math.max(totalSales, totalCost, 1);
  const salesWidth = (totalSales / maxVal) * 100;
  const costWidth = (totalCost / maxVal) * 100;

  const platformStats = useMemo(() => {
      const stats = {};
      let total = 0;
      salesData.forEach(item => {
          if (item.type === 'sales') {
              const p = item.platform || 'その他';
              stats[p] = (stats[p] || 0) + safeParse(item.price);
              total += safeParse(item.price);
          }
      });
      return Object.entries(stats).sort(([, a], [, b]) => b - a).map(([name, amount]) => ({ name, amount, percent: total > 0 ? (amount / total) * 100 : 0 }));
  }, [salesData]);

  const categoryStats = useMemo(() => {
      const stats = {};
      let total = 0;
      salesData.forEach(item => {
          if (item.type === 'sales') {
              const c = item.category || '未分類';
              stats[c] = (stats[c] || 0) + safeParse(item.price);
              total += safeParse(item.price);
          }
      });
      return Object.entries(stats).sort(([, a], [, b]) => b - a).map(([name, amount]) => ({ name, amount, percent: total > 0 ? (amount / total) * 100 : 0 }));
  }, [salesData]);

  return (
    <div className="bg-stone-50 min-h-screen pb-24 relative overflow-y-auto">
      <Header title={`成績表 (${yearMonth})`} onBack={onBack} />

      <div className="p-4 grid grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
              <div className="text-xs text-stone-500 mb-1 font-bold">売上合計</div>
              <div className="text-xl font-bold text-blue-600">¥{totalSales.toLocaleString()}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
              <div className="text-xs text-stone-500 mb-1 font-bold">経費・原価</div>
              <div className="text-xl font-bold text-red-500">¥{totalCost.toLocaleString()}</div>
          </div>
          <div className="col-span-2 bg-orange-50 p-5 rounded-xl border border-orange-100 flex justify-between items-center shadow-sm">
              <div>
                  <div className="text-xs text-stone-500 mb-1 font-bold">純利益 (手残り)</div>
                  <div className="text-3xl font-bold text-stone-700">¥{netProfit.toLocaleString()}</div>
              </div>
              <div className="text-right">
                  <div className="text-xs text-stone-500 font-bold">利益率</div>
                  <div className="text-xl font-bold text-stone-600">{profitMargin}%</div>
              </div>
          </div>
      </div>

      <div className="px-6 pb-6 border-b border-stone-200">
          <h3 className="text-sm font-bold text-stone-600 mb-3">売上と経費のバランス</h3>
          <div className="space-y-4">
              <div>
                  <div className="w-full bg-stone-200 rounded-full h-8 overflow-hidden relative">
                      <div className="bg-blue-400 h-8 rounded-full flex items-center justify-end px-3 text-xs text-white font-bold" style={{ width: `${salesWidth}%` }}>{salesWidth > 15 && '売上'}</div>
                  </div>
              </div>
              <div>
                  <div className="w-full bg-stone-200 rounded-full h-8 overflow-hidden relative">
                      <div className="bg-red-400 h-8 rounded-full flex items-center justify-end px-3 text-xs text-white font-bold" style={{ width: `${costWidth}%` }}>{costWidth > 15 && '経費'}</div>
                  </div>
              </div>
          </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-200">
            <div className="flex items-center mb-4 text-stone-700 font-bold text-base border-l-4 border-orange-400 pl-3">
                どこで売れた？ (販路別)
            </div>
            {platformStats.length > 0 ? (
                <div className="space-y-3">
                    {platformStats.map((item, idx) => (
                        <div key={idx} className="flex items-center">
                            <div className="w-28 text-sm text-stone-600 truncate mr-2 font-medium">{item.name}</div>
                            <div className="flex-1 bg-stone-100 rounded-full h-3 mr-3 overflow-hidden">
                                <div className="bg-orange-400 h-3 rounded-full" style={{ width: `${item.percent}%` }}></div>
                            </div>
                            <div className="text-sm font-bold text-stone-700 w-20 text-right">¥{item.amount.toLocaleString()}</div>
                        </div>
                    ))}
                </div>
            ) : <div className="text-center text-sm text-stone-400 py-4">データがありません</div>}
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-200">
            <div className="flex items-center mb-4 text-stone-700 font-bold text-base border-l-4 border-blue-400 pl-3">
                何が売れた？ (カテゴリ別)
            </div>
            {categoryStats.length > 0 ? (
                <div className="space-y-3">
                    {categoryStats.map((item, idx) => (
                        <div key={idx} className="flex items-center">
                            <div className="w-28 text-sm text-stone-600 truncate mr-2 font-medium">{item.name}</div>
                            <div className="flex-1 bg-stone-100 rounded-full h-3 mr-3 overflow-hidden">
                                <div className="bg-blue-400 h-3 rounded-full" style={{ width: `${item.percent}%` }}></div>
                            </div>
                            <div className="text-sm font-bold text-stone-700 w-20 text-right">¥{item.amount.toLocaleString()}</div>
                        </div>
                    ))}
                </div>
            ) : <div className="text-center text-sm text-stone-400 py-4">データがありません</div>}
        </div>
      </div>
    </div>
  );
};

const SalesList = ({ salesData, onAddClick, onEditClick, onDeleteClick, onBack }) => {
  const [viewMode, setViewMode] = useState('list'); 
  const [filterDate, setFilterDate] = useState(null); 

  const sortedData = useMemo(() => {
      let data = [...salesData].sort((a, b) => {
          const dateA = new Date(a.soldDate.replace(/\//g, '-'));
          const dateB = new Date(b.soldDate.replace(/\//g, '-'));
          return dateB - dateA;
      });
      if (viewMode === 'calendar' && filterDate) {
          data = data.filter(item => {
              const d = new Date(item.soldDate.replace(/\//g, '-'));
              return d.toLocaleDateString() === filterDate;
          });
      }
      return data;
  }, [salesData, viewMode, filterDate]);

  const handleExportCSV = () => {
      const headers = ['ID', '日付', '種別', '商品名/項目', 'カテゴリ', 'プラットフォーム', '売上', '材料費', '送料', '梱包費', '手数料', 'その他経費', 'メモ'];
      const rows = sortedData.map(item => [
          item.id, item.soldDate, item.type === 'expense' ? '経費' : '売上', item.name, item.category || '-', item.platform || '-',
          item.price || 0, item.purchasePrice || 0, item.shipping || 0, item.packing || 0, item.fee || 0, item.otherCost || 0, `"${item.note || ''}"`
      ]);
      const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
      const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' }); 
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `sales_data.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-24 relative overflow-y-auto">
      <Header 
        title="売上ノート" 
        onBack={onBack}
        rightContent={
           <button onClick={handleExportCSV} className="text-stone-500 text-xs flex items-center border border-stone-300 rounded px-2 py-1 bg-white hover:bg-stone-100">
                <Download size={12} className="mr-1"/>保存
            </button>
        }
      />

      <div className="px-4 py-3 flex items-center justify-center">
        <div className="bg-white p-1 rounded-lg border border-stone-200 flex">
            <button 
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-md text-sm font-bold flex items-center ${viewMode === 'list' ? 'bg-orange-100 text-orange-600' : 'text-stone-400'}`}
            >
                <List size={16} className="mr-2"/>リスト
            </button>
            <button 
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 rounded-md text-sm font-bold flex items-center ${viewMode === 'calendar' ? 'bg-orange-100 text-orange-600' : 'text-stone-400'}`}
            >
                <CalendarIcon size={16} className="mr-2"/>カレンダー
            </button>
        </div>
      </div>

      {viewMode === 'calendar' && (
          <CalendarView 
            salesData={salesData} 
            onSelectDate={(date) => setFilterDate(date === filterDate ? null : date)} 
          />
      )}

      {viewMode === 'calendar' && filterDate && (
          <div className="bg-orange-100 px-4 py-3 text-sm font-bold text-orange-700 flex justify-between items-center mx-4 rounded-lg mb-2">
              <span>{filterDate} の記録</span>
              <button onClick={() => setFilterDate(null)} className="bg-white px-3 py-1 rounded text-xs border border-orange-200 shadow-sm text-stone-600">すべて表示</button>
          </div>
      )}

      {sortedData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-stone-400">
          <p className="text-lg mb-2">まだ記録がありません</p>
          <p className="text-sm">ホームの「売上を入力」から登録できます</p>
        </div>
      ) : (
        <div className="px-4 space-y-3">
           {sortedData.map((item) => {
             const DeleteButton = () => (
                 <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteClick(item.id); }}
                    className="p-3 bg-stone-100 rounded-lg text-stone-400 hover:text-red-500 hover:bg-red-50 ml-2"
                 >
                     <Trash2 size={20} />
                 </button>
             );

             if (item.type === 'expense') {
                return (
                 <div 
                    key={item.id} 
                    onClick={() => onEditClick(item)}
                    className="bg-white p-4 rounded-xl border-l-4 border-l-stone-400 shadow-sm flex justify-between items-center active:bg-stone-50 transition-colors border border-stone-100"
                 >
                    <div className="flex-1">
                        <div className="text-xs text-stone-400 mb-1">{item.soldDate}</div>
                        <div className="font-bold text-stone-700 text-lg flex items-center">
                             <Receipt size={18} className="mr-2 text-stone-400"/>
                             {item.name || '経費'}
                        </div>
                        <div className="text-sm text-stone-500 mt-1">{item.note}</div>
                    </div>
                    <div className="flex items-center">
                        <div className="text-right mr-2">
                            <div className="text-xs text-stone-400 font-bold">支出</div>
                            <div className="text-xl font-bold text-red-500">-¥{safeParse(item.otherCost).toLocaleString()}</div>
                        </div>
                        <DeleteButton />
                    </div>
                 </div>
                );
             }

             return (
             <div 
                key={item.id} 
                onClick={() => onEditClick(item)}
                className="bg-white p-4 rounded-xl border-l-4 border-l-blue-400 shadow-sm flex justify-between items-center active:bg-stone-50 transition-colors border border-stone-100"
             >
                <div className="flex-1">
                    <div className="text-xs text-stone-400 mb-1">{item.soldDate}</div>
                    <div className="flex items-center mb-1">
                        {item.image ? (
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover mr-3 border border-stone-100" />
                        ) : (
                            <div className="w-12 h-12 rounded-lg bg-stone-100 flex items-center justify-center mr-3 text-stone-300"><ImageIcon size={20} /></div>
                        )}
                        <div>
                            <div className="font-bold text-stone-700 text-lg line-clamp-1">{item.name}</div>
                            <div className="flex gap-1 mt-1">
                                <span className="text-[10px] text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">{item.platform}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center">
                    <div className="text-right mr-2">
                        <div className="text-xs text-stone-400 font-bold">売上</div>
                        <div className="text-xl font-bold text-blue-600">¥{safeParse(item.price).toLocaleString()}</div>
                    </div>
                    <DeleteButton />
                </div>
             </div>
           )})}
        </div>
      )}
    </div>
  );
};

const ProductForm = ({ product, onClose, onSave, onDelete, categories }) => {
    const [formData, setFormData] = useState(
        product || { name: '', price: '', cost: '', shipping: '', packing: '', stock: 0, image: null, category: 'その他' }
    );
    const fileInputRef = useRef(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleChange = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleImageSelect = () => { fileInputRef.current.click(); };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => { setFormData(prev => ({ ...prev, image: reader.result })); };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => { setFormData(prev => ({ ...prev, image: null })); };

    const handleSubmit = () => {
        if (!formData.name) return;
        onSave({
            ...formData,
            price: safeParse(formData.price),
            cost: safeParse(formData.cost),
            shipping: safeParse(formData.shipping),
            packing: safeParse(formData.packing),
            stock: safeParse(formData.stock),
        });
    };

    return (
        <div className="fixed inset-0 bg-stone-50 z-50 overflow-y-auto animate-slide-up flex flex-col font-sans">
            <div className="sticky top-0 bg-white border-b border-stone-200 flex justify-between items-center px-4 h-16 shadow-sm z-10 shrink-0">
                <button onClick={onClose} className="p-2 bg-stone-100 rounded-full text-stone-600"><X size={24} /></button>
                <h2 className="font-bold text-lg text-stone-700">{product ? '作品を編集' : '作品を登録'}</h2>
                <button onClick={handleSubmit} className="px-6 py-2 bg-orange-500 text-white font-bold rounded-full shadow-md text-sm">保存</button>
            </div>

            <div className="p-4 flex-1">
                <div className="bg-white border-2 border-dashed border-stone-300 rounded-xl p-6 flex flex-col items-center justify-center mb-6 cursor-pointer hover:bg-stone-50" onClick={handleImageSelect}>
                     <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                     {formData.image ? (
                         <div className="relative w-32 h-32">
                             <img src={formData.image} alt="preview" className="w-full h-full object-cover rounded-lg shadow-md" />
                             <button onClick={(e) => {e.stopPropagation(); handleRemoveImage();}} className="absolute -top-2 -right-2 bg-stone-600 text-white rounded-full p-1"><X size={12}/></button>
                         </div>
                     ) : (
                         <>
                            <Camera size={40} className="text-stone-300 mb-2"/>
                            <span className="text-sm text-stone-400 font-bold">写真を撮る / 選ぶ</span>
                         </>
                     )}
                </div>

                <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-stone-200">
                    <div>
                        <label className="block text-sm font-bold text-stone-600 mb-2">作品名</label>
                        <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-lg text-stone-800 focus:border-orange-400" placeholder="例：春色ピアス" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-bold text-stone-600 mb-2">カテゴリ</label>
                        <div className="relative">
                            <select 
                                className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-stone-800 appearance-none"
                                value={formData.category || 'その他'}
                                onChange={(e) => handleChange('category', e.target.value)}
                            >
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                            <ChevronDown size={20} className="absolute right-4 top-3.5 text-stone-400 pointer-events-none"/>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-stone-600 mb-2">販売価格</label>
                            <input type="number" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-lg text-stone-800 text-right" placeholder="0" value={formData.price} onChange={(e) => handleChange('price', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-stone-600 mb-2">材料費 (原価)</label>
                            <input type="number" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-lg text-stone-800 text-right" placeholder="0" value={formData.cost} onChange={(e) => handleChange('cost', e.target.value)} />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-stone-600 mb-2">想定送料</label>
                            <input type="number" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-lg text-stone-800 text-right" placeholder="0" value={formData.shipping} onChange={(e) => handleChange('shipping', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-stone-600 mb-2">梱包費</label>
                            <input type="number" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-lg text-stone-800 text-right" placeholder="0" value={formData.packing} onChange={(e) => handleChange('packing', e.target.value)} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-stone-600 mb-2">現在の在庫数</label>
                        <div className="flex items-center">
                            <input type="number" className="w-32 bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 outline-none text-lg text-stone-800 text-center mr-4" placeholder="0" value={formData.stock} onChange={(e) => handleChange('stock', e.target.value)} />
                            <span className="text-stone-500">個</span>
                        </div>
                    </div>
                </div>

                {product && (
                    <div className="mt-8 mb-8">
                        {!isDeleting ? (
                            <button onClick={() => setIsDeleting(true)} className="w-full py-4 text-red-500 font-bold border-2 border-red-100 rounded-xl bg-white hover:bg-red-50 flex items-center justify-center">
                                <Trash2 size={20} className="mr-2"/> この作品を削除
                            </button>
                        ) : (
                            <div className="bg-red-50 p-4 rounded-xl border border-red-100 text-center">
                                <p className="text-red-600 font-bold mb-4">本当に削除しますか？</p>
                                <div className="flex space-x-3">
                                    <button onClick={() => setIsDeleting(false)} className="flex-1 bg-white border border-stone-300 text-stone-600 py-3 rounded-lg font-bold">キャンセル</button>
                                    <button onClick={() => onDelete(product.id)} className="flex-1 bg-red-500 text-white py-3 rounded-lg font-bold shadow-md">削除を実行</button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const SettingsScreen = ({ monthlyGoal, setMonthlyGoal, categories, setCategories, onResetData, onExportData, onImportData, onBack }) => {
    const [newCategory, setNewCategory] = useState('');
    const [isResetConfirming, setIsResetConfirming] = useState(false); 

    const handleAddCategory = () => {
        if (newCategory && !categories.includes(newCategory)) {
            setCategories([...categories, newCategory]);
            setNewCategory('');
        }
    };

    const handleDeleteCategory = (cat) => {
        setCategories(categories.filter(c => c !== cat));
    };

    return (
        <div className="bg-stone-50 min-h-screen pb-24 overflow-y-auto">
            <Header title="設定・その他" onBack={onBack} />

            <div className="p-4 space-y-6">
                
                <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                    <h2 className="text-base font-bold text-stone-700 mb-4 flex items-center">
                        <Target size={20} className="mr-2 text-orange-500"/>
                        月間売上目標
                    </h2>
                    <div className="flex items-center bg-stone-50 rounded-lg px-4 py-2 border border-stone-200">
                        <span className="text-stone-500 mr-2 text-lg">¥</span>
                        <input 
                            type="number" 
                            className="flex-1 bg-transparent outline-none text-xl font-bold text-stone-800"
                            value={monthlyGoal}
                            onChange={(e) => setMonthlyGoal(safeParse(e.target.value))}
                        />
                    </div>
                    <p className="text-xs text-stone-400 mt-2">ホーム画面のグラフに反映されます。</p>
                </div>

                <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                    <h2 className="text-base font-bold text-stone-700 mb-4 flex items-center">
                        <Grid size={20} className="mr-2 text-blue-500"/>
                        作品カテゴリ編集
                    </h2>
                    <div className="flex mb-4">
                        <input 
                            type="text" 
                            className="flex-1 border border-stone-300 rounded-l-lg px-4 py-3 text-sm outline-none"
                            placeholder="新しいカテゴリを追加"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                        />
                        <button 
                            onClick={handleAddCategory}
                            className="bg-blue-500 text-white px-6 py-2 rounded-r-lg text-sm font-bold hover:bg-blue-600"
                        >
                            追加
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <div key={cat} className="flex items-center bg-stone-100 border border-stone-200 rounded-full px-3 py-1.5 text-sm text-stone-700">
                                {cat}
                                <button onClick={() => handleDeleteCategory(cat)} className="ml-2 text-stone-400 hover:text-red-500 p-1">
                                    <X size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                    <h2 className="text-base font-bold text-stone-700 mb-4 flex items-center">
                        <Save size={20} className="mr-2 text-green-500"/>
                        バックアップ・復元
                    </h2>
                    <div className="space-y-3">
                        <button 
                            onClick={onExportData}
                            className="w-full flex items-center justify-center py-3 border border-stone-300 rounded-lg text-stone-600 font-bold hover:bg-stone-50"
                        >
                            <Download size={18} className="mr-2"/> データを保存 (書き出し)
                        </button>
                        <p className="text-xs text-stone-400 mb-2">
                            現在のデータをファイルとして保存します。機種変更時などに使います。
                        </p>
                        
                        <label className="w-full flex items-center justify-center py-3 bg-stone-100 border border-stone-300 rounded-lg text-stone-600 font-bold hover:bg-stone-200 cursor-pointer">
                            <Upload size={18} className="mr-2"/> データを復元 (読み込み)
                            <input type="file" accept=".json" onChange={onImportData} className="hidden"/>
                        </label>
                        <p className="text-xs text-stone-400">
                            保存したファイルを読み込んでデータを復元します。現在のデータは上書きされます。
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                    <h2 className="text-base font-bold text-stone-700 mb-4 flex items-center">
                        <RefreshCw size={20} className="mr-2 text-stone-500"/>
                        データ管理
                    </h2>
                    
                    {!isResetConfirming ? (
                        <button 
                            onClick={() => setIsResetConfirming(true)}
                            className="w-full border-2 border-red-100 text-red-500 py-4 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors flex items-center justify-center"
                        >
                            <Trash2 size={18} className="mr-2"/> 全データを削除 (リセット)
                        </button>
                    ) : (
                        <div className="bg-red-50 p-4 rounded-xl border border-red-100 text-center">
                            <p className="text-red-600 text-sm font-bold mb-4">本当に全てのデータを削除しますか？<br/>この操作は取り消せません。</p>
                            <div className="flex space-x-3">
                                <button 
                                    onClick={() => setIsResetConfirming(false)}
                                    className="flex-1 bg-white border border-stone-300 text-stone-600 py-3 rounded-lg text-sm font-bold"
                                >
                                    キャンセル
                                </button>
                                <button 
                                    onClick={() => {
                                        onResetData();
                                        setIsResetConfirming(false);
                                    }}
                                    className="flex-1 bg-red-500 text-white py-3 rounded-lg text-sm font-bold"
                                >
                                    削除を実行
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                    <h2 className="text-base font-bold text-stone-700 mb-4 flex items-center">
                        <Info size={20} className="mr-2 text-blue-400"/>
                        サポート・規約
                    </h2>
                    <div className="space-y-3">
                        <div className="p-3 bg-orange-50 rounded-lg text-xs text-orange-800 border border-orange-100 flex items-start">
                            <AlertCircle size={16} className="mr-2 mt-0.5 flex-shrink-0 text-orange-500"/>
                            <div>
                                <strong>免責事項：</strong><br/>
                                本アプリのデータは、ブラウザのLocalStorageに保存されます。
                                ブラウザの履歴削除や機種変更を行うとデータは消失します。重要なデータは定期的にCSV保存してください。
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-8 mb-4">
                    <p className="text-xs text-stone-400 mb-2">バージョン: v1.1.0</p>
                    <a 
                        href="https://lit.link/shiraji_inn" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-orange-400 hover:text-orange-500 underline decoration-orange-200 underline-offset-2 flex items-center justify-center"
                    >
                        Project kurage <ExternalLink size={10} className="ml-1"/>
                    </a>
                </div>
            </div>
        </div>
    );
};

const EntryForm = ({ onClose, onSave, products, initialData, categories, onDelete }) => {
  const [inputType, setInputType] = useState(initialData?.type || 'sales');
  const [isProductSelectMode, setIsProductSelectMode] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); 
  const [customPlatform, setCustomPlatform] = useState('');

  const [formData, setFormData] = useState(initialData || {
    name: '', productId: null, price: '', purchasePrice: '', shipping: '', packing: '', otherCost: '', feeRate: 0, fee: 0, status: '取引完了', platform: 'その他', type: 'sales', note: '', image: null, category: '',
    soldDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
      if (initialData) {
          setFormData({
              ...initialData,
              soldDate: formatDateForInput(initialData.soldDate)
          });
          setInputType(initialData.type);
          if (initialData.platform && !Object.keys(PLATFORM_RATES).includes(initialData.platform) && initialData.platform !== 'その他') {
              setCustomPlatform(initialData.platform);
          }
      }
  }, [initialData]);

  const calculatedFee = useMemo(() => {
    if (inputType === 'expense') return 0;
    if (!formData.price) return 0;
    return Math.floor(safeParse(formData.price) * (safeParse(formData.feeRate) / 100));
  }, [formData.price, formData.feeRate, inputType]);

  const profit = useMemo(() => {
    if (inputType === 'expense') return 0; 
    const p = safeParse(formData.price);
    const cost = safeParse(formData.purchasePrice) + 
                 safeParse(formData.shipping) + 
                 safeParse(formData.packing) + 
                 safeParse(formData.otherCost) + 
                 calculatedFee;
    return p - cost;
  }, [formData, calculatedFee, inputType]);

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handlePlatformChange = (e) => {
    const newPlatform = e.target.value;
    const newRate = PLATFORM_RATES[newPlatform] !== undefined ? PLATFORM_RATES[newPlatform] : 0;
    const isEvent = newPlatform === 'イベント・対面';
    
    setFormData(prev => ({
        ...prev, 
        platform: newPlatform, 
        feeRate: newRate, 
        shipping: isEvent ? 0 : prev.shipping, 
        packing: isEvent ? 0 : prev.packing 
    }));
    setCustomPlatform('');
  };
  
  const handleCustomPlatformChange = (e) => {
      const val = e.target.value;
      setCustomPlatform(val);
      setFormData(prev => ({ ...prev, platform: val }));
  };

  const handleSelectProduct = (product) => {
      setFormData(prev => ({
          ...prev, 
          name: product.name, 
          productId: product.id, 
          price: product.price, 
          purchasePrice: product.cost, 
          shipping: product.shipping || '', 
          packing: product.packing || '',   
          image: product.image, 
          category: product.category
      }));
      setIsProductSelectMode(false);
  };

  const handleClearProduct = () => {
      setFormData(prev => ({ ...prev, name: '', productId: null, price: '', purchasePrice: '', shipping: '', packing: '', image: null, category: '' }));
  };

  const expenseTags = ['材料費', '梱包資材', '交通費', '出店料', '発送費'];
  const handleExpenseTagClick = (tag) => {
      setFormData(prev => ({ ...prev, name: tag }));
  };

  const appendDoubleZero = (field) => {
      const currentVal = formData[field] ? String(formData[field]) : '';
      setFormData(prev => ({ ...prev, [field]: currentVal + '00' }));
  };

  const handleSave = () => {
    const saveDate = formData.soldDate.replace(/-/g, '/');
    setShowSuccess(true);
    setTimeout(() => {
        if (inputType === 'sales') {
            onSave({ ...formData, type: 'sales', fee: calculatedFee, soldDate: saveDate });
        } else {
            onSave({ ...formData, price: 0, purchasePrice: 0, shipping: 0, packing: 0, otherCost: formData.otherCost, fee: 0, status: '取引完了', platform: '-', type: 'expense', note: formData.note, soldDate: saveDate });
        }
    }, 1000); 
  };

  if (showSuccess) {
      return (
          <div className="fixed inset-0 bg-white z-[70] flex flex-col items-center justify-center animate-slide-up font-sans">
              <CheckCircle size={80} className="text-green-500 mb-4 animate-bounce" />
              <h2 className="text-2xl font-bold text-stone-700">🌸 登録しました！</h2>
              <p className="text-stone-400 mt-2">おつかれさまでした</p>
          </div>
      );
  }

  if (isProductSelectMode) {
      return (
        <div className="fixed inset-0 bg-stone-50 z-[60] overflow-y-auto animate-slide-up flex flex-col">
            <div className="sticky top-0 bg-white border-b border-stone-200 flex items-center px-4 h-16 shadow-sm z-10 shrink-0">
                <button onClick={() => setIsProductSelectMode(false)} className="mr-4 text-stone-500"><ArrowLeft size={28} /></button>
                <h2 className="font-bold text-lg text-stone-700">登録済の作品から選ぶ</h2>
            </div>
            <div className="p-4 space-y-3">
                {products.length === 0 ? (
                    <div className="text-center text-stone-400 mt-20"><Package size={48} className="mx-auto mb-2 opacity-20"/><p>登録されている作品がありません。</p></div>
                ) : (
                    products.map(p => (
                        <div key={p.id} onClick={() => handleSelectProduct(p)} className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex items-center active:bg-stone-50 active:scale-[0.99] transition-all cursor-pointer">
                            <div className="w-16 h-16 rounded-lg bg-stone-100 flex items-center justify-center mr-4 text-stone-300 overflow-hidden border border-stone-100 shrink-0">
                                {p.image ? <img src={p.image} alt={p.name} className="w-full h-full object-cover" /> : <ImageIcon size={28} />}
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-stone-800 text-base mb-1">{p.name}</div>
                                <div className="flex justify-between items-end"><div className="text-xs text-stone-500">在庫: {p.stock}</div><div className="text-base font-bold text-orange-500">¥{parseInt(p.price).toLocaleString()}</div></div>
                            </div>
                            <ChevronRight size={24} className="text-stone-300 ml-2" />
                        </div>
                    ))
                )}
            </div>
        </div>
      );
  }

  const currentSelectValue = Object.keys(PLATFORM_RATES).includes(formData.platform) 
      ? formData.platform 
      : (formData.platform && formData.platform !== 'その他' ? 'その他' : 'その他'); 
      
  const showDetailInput = 
      currentSelectValue === 'その他' || 
      formData.platform === 'イベント・対面' || 
      (!Object.keys(PLATFORM_RATES).includes(formData.platform) && formData.platform !== 'その他');

  return (
    <div className="fixed inset-0 bg-stone-50 z-50 overflow-y-auto animate-slide-up font-sans">
      <div className="sticky top-0 bg-white border-b border-stone-200 flex justify-between items-center px-4 h-16 shadow-sm z-10">
        <button onClick={onClose}><X size={28} className="text-stone-400" /></button>
        <h2 className="font-bold text-lg text-stone-700">{initialData ? '内容の編集' : '新しく登録'}</h2>
        <button onClick={handleSave} className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm active:bg-orange-600">保存する</button>
      </div>

      <div className="pb-32">
        <div className="bg-white border-b border-stone-200 px-4 py-3">
            <div className="flex justify-between items-center">
                <span className="text-stone-600 font-bold text-sm">いつの記録？</span>
                <input 
                    type="date" 
                    className="text-right text-stone-700 text-lg font-bold bg-transparent outline-none" 
                    value={formData.soldDate} 
                    onChange={(e) => handleChange('soldDate', e.target.value)} 
                />
            </div>
        </div>

        <div className="mt-4 bg-white border-y border-stone-200 px-4">
           <div className="py-4 flex justify-between items-center relative">
              <span className="text-stone-600 font-bold text-sm">何を入力する？</span>
              <div className="flex items-center text-stone-700 text-lg font-bold">
                  {inputType === 'sales' ? '売上（入金）' : '経費（支出）'} 
                  <ChevronRight size={20} className="text-stone-300 ml-1"/>
              </div>
              <select className="absolute inset-0 w-full opacity-0 cursor-pointer" value={inputType} onChange={(e) => setInputType(e.target.value)} disabled={!!initialData}>
                  <option value="sales">売上</option>
                  <option value="expense">経費</option>
              </select>
           </div>
        </div>

        {inputType === 'sales' && (
            <>
                <div className="mt-6 px-4 py-2 text-sm text-stone-500 font-bold">どこで売れましたか？</div>
                <div className="bg-white border-y border-stone-200 pl-4">
                    <div className="py-4 pr-4 flex justify-between items-center relative border-b border-stone-100">
                        <span className="text-stone-600 font-bold text-sm">販売場所</span>
                        <div className="flex items-center text-stone-700 text-base font-medium">
                            {Object.keys(PLATFORM_RATES).includes(formData.platform) ? formData.platform : 'その他'} 
                            <span className="ml-2 text-xs text-stone-400">({formData.feeRate}%)</span>
                            <ChevronRight size={20} className="text-stone-300 ml-1"/>
                        </div>
                        <select 
                            className="absolute inset-0 w-full opacity-0 cursor-pointer" 
                            value={Object.keys(PLATFORM_RATES).includes(formData.platform) ? formData.platform : 'その他'} 
                            onChange={handlePlatformChange}
                        >
                            {Object.keys(PLATFORM_RATES).map(p => (<option key={p} value={p}>{p}</option>))}
                        </select>
                    </div>

                    {showDetailInput && (
                        <div className="py-4 pr-4 flex justify-between items-center">
                            <span className="text-stone-600 font-bold text-sm pl-4 border-l-2 border-stone-300">
                                {formData.platform === 'イベント・対面' ? 'イベント名' : '詳細を入力'}
                            </span>
                            <input 
                                type="text" 
                                className="text-right outline-none text-stone-700 w-48 text-base bg-stone-50 px-2 py-1 rounded" 
                                placeholder={formData.platform === 'イベント・対面' ? "例：デザフェス" : "例：〇〇マルシェ"}
                                value={customPlatform || (Object.keys(PLATFORM_RATES).includes(formData.platform) ? '' : formData.platform)} 
                                onChange={handleCustomPlatformChange}
                            />
                        </div>
                    )}
                </div>

                <div className="mt-6 px-4 py-2 text-sm text-stone-500 font-bold">どの作品ですか？</div>
                <div className="bg-white border-y border-stone-200 p-4">
                    {formData.productId ? (
                        <div className="bg-green-50 border border-green-200 rounded-xl p-4 relative">
                            <button onClick={handleClearProduct} className="absolute top-2 right-2 text-stone-400 hover:text-red-500 bg-white rounded-full p-1.5 shadow-sm"><X size={16} /></button>
                            <div className="flex items-center mb-2"><CheckCircle size={18} className="text-green-500 mr-2" /><span className="text-sm font-bold text-green-700">作品リストから引用中</span></div>
                            <div className="font-bold text-stone-800 text-lg mb-1">{formData.name}</div>
                            <div className="text-xs text-stone-500">登録価格: ¥{formData.price} (原価: ¥{formData.purchasePrice})</div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <button onClick={() => setIsProductSelectMode(true)} className="w-full py-4 bg-orange-50 border-2 border-orange-100 rounded-xl flex items-center justify-center text-orange-500 font-bold text-lg hover:bg-orange-100 transition-colors"><Search size={24} className="mr-2" /> リストから選ぶ</button>
                            <div className="text-center text-xs text-stone-400">- または手入力 -</div>
                            <div className="border-b border-stone-200 pb-2">
                                <label className="block text-xs text-stone-500 mb-1">作品名</label>
                                <input type="text" placeholder="作品名を入力してください" className="w-full outline-none text-stone-700 placeholder-stone-300 text-base py-2" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-6 px-4 py-2 text-sm text-stone-500 font-bold">金額の詳細</div>
                <div className="bg-white border-y border-stone-200 pl-4">
                    <div className="py-3 pr-4 border-b border-stone-100 flex justify-between items-center">
                        <span className="text-stone-600 font-bold text-sm">販売価格</span>
                        <div className="flex items-center">
                            <input type="number" className="text-right outline-none text-stone-700 w-32 mr-2 text-xl font-bold" placeholder="0" value={formData.price} onChange={(e) => handleChange('price', e.target.value)} />
                            <button onClick={() => appendDoubleZero('price')} className="bg-stone-100 text-stone-500 text-xs px-2 py-1 rounded font-bold mr-1 hover:bg-stone-200">00</button>
                            <span className="text-stone-400">円</span>
                        </div>
                    </div>
                    <div className="py-3 pr-4 border-b border-stone-100 flex justify-between items-center">
                        <span className="text-stone-600 font-bold text-sm">材料費</span>
                        <div className="flex items-center">
                             <input type="number" className="text-right outline-none text-stone-700 w-32 mr-2 text-lg" placeholder="0" value={formData.purchasePrice} onChange={(e) => handleChange('purchasePrice', e.target.value)} />
                             <button onClick={() => appendDoubleZero('purchasePrice')} className="bg-stone-100 text-stone-500 text-xs px-2 py-1 rounded font-bold hover:bg-stone-200">00</button>
                        </div>
                    </div>
                    <div className="py-3 pr-4 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
                        <span className="text-stone-600 font-bold text-sm">その他経費</span>
                         <div className="flex items-center">
                            <input type="number" className="text-right outline-none text-stone-700 w-32 mr-2 bg-transparent text-lg" placeholder="0" value={formData.otherCost} onChange={(e) => handleChange('otherCost', e.target.value)} />
                            <button onClick={() => appendDoubleZero('otherCost')} className="bg-stone-100 text-stone-500 text-xs px-2 py-1 rounded font-bold hover:bg-stone-200">00</button>
                        </div>
                    </div>
                </div>

                <div className="bg-white border-t border-stone-200 p-4 mt-4 sticky bottom-0 text-center">
                    <div className="text-sm text-stone-500 mb-1">純利益（手残り）</div>
                    <div className="text-orange-500 font-bold text-3xl">
                        ¥{profit.toLocaleString()}
                    </div>
                </div>
            </>
        )}

        {inputType === 'expense' && (
            <>
                <div className="mt-6 px-4 py-2 text-sm text-stone-500 font-bold">よく使う項目</div>
                <div className="px-4 pb-2 flex flex-wrap gap-2">
                    {expenseTags.map(tag => (
                        <button key={tag} onClick={() => handleExpenseTagClick(tag)} className="px-4 py-2 bg-stone-200 text-stone-700 rounded-full text-sm font-bold hover:bg-stone-300 active:bg-stone-400">{tag}</button>
                    ))}
                </div>

                <div className="mt-4 px-4 py-2 text-sm text-stone-500 font-bold">内容と金額</div>
                <div className="bg-white border-y border-stone-200 pl-4">
                    <div className="py-4 pr-4 border-b border-stone-100 flex justify-between items-center">
                        <span className="text-stone-600 font-bold text-sm w-24">何に使った？</span>
                        <input type="text" placeholder="例: 交通費、材料購入" className="flex-1 text-right outline-none text-stone-700 placeholder-stone-300 text-lg" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
                    </div>
                    <div className="py-4 pr-4 border-b border-stone-100 flex justify-between items-center">
                        <span className="text-stone-600 font-bold text-sm">金額</span>
                        <div className="flex items-center">
                            <input type="number" className="text-right outline-none text-stone-700 w-32 mr-2 text-2xl font-bold" placeholder="0" value={formData.otherCost} onChange={(e) => handleChange('otherCost', e.target.value)} />
                            <button onClick={() => appendDoubleZero('otherCost')} className="bg-stone-100 text-stone-500 text-xs px-2 py-1 rounded font-bold hover:bg-stone-200 mr-1">00</button>
                            <span className="text-stone-400">円</span>
                        </div>
                    </div>
                </div>
            </>
        )}

        <div className="p-4 flex space-x-4 bg-stone-100 mt-8">
             <button onClick={onClose} className="flex-1 bg-white border border-stone-300 text-stone-600 py-3 rounded-xl font-bold text-lg">やめる</button>
             <button onClick={handleSave} className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold text-lg shadow-md">保存する</button>
        </div>
      </div>
    </div>
  );
};

// --- レジモード・作品リストコンポーネントの補完 ---

const RegisterMode = ({ products, onCheckout, onBack }) => {
    const [cart, setCart] = useState([]);
    
    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const removeFromCart = (index) => {
        setCart(cart.filter((_, i) => i !== index));
    };

    const total = cart.reduce((sum, item) => sum + safeParse(item.price), 0);

    return (
        <div className="bg-stone-50 min-h-screen flex flex-col overflow-y-auto">
            <Header title="イベントレジ" onBack={onBack} />
            <div className="flex-1 p-4 grid grid-cols-2 gap-4 auto-rows-min overflow-y-auto">
                {products.map(p => (
                    <button 
                        key={p.id} 
                        onClick={() => addToCart(p)}
                        className="bg-white p-3 rounded-xl shadow-sm border border-stone-200 flex flex-col items-center"
                    >
                        <div className="w-full aspect-square bg-stone-100 rounded-lg mb-2 overflow-hidden flex items-center justify-center">
                            {p.image ? <img src={p.image} className="w-full h-full object-cover"/> : <ImageIcon className="text-stone-300"/>}
                        </div>
                        <span className="text-sm font-bold line-clamp-1">{p.name}</span>
                        <span className="text-orange-500 font-bold">¥{safeParse(p.price).toLocaleString()}</span>
                    </button>
                ))}
            </div>
            <div className="bg-white p-4 border-t border-stone-200 shadow-lg sticky bottom-0">
                <div className="mb-4 max-h-32 overflow-y-auto flex flex-wrap gap-2">
                    {cart.map((item, i) => (
                        <div key={i} className="bg-stone-100 px-3 py-1 rounded-full text-xs flex items-center">
                            {item.name} <button onClick={() => removeFromCart(i)} className="ml-1 text-stone-400"><X size={14}/></button>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between items-center mb-4">
                    <span className="text-stone-500 font-bold">合計点数: {cart.length}点</span>
                    <span className="text-2xl font-bold text-stone-800">¥{total.toLocaleString()}</span>
                </div>
                <button 
                    onClick={() => { if(cart.length > 0) { onCheckout(cart); setCart([]); } }}
                    disabled={cart.length === 0}
                    className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold text-xl shadow-md disabled:bg-stone-300"
                >
                    お会計確定
                </button>
            </div>
        </div>
    );
};

const InventoryMode = ({ products, onUpdateStock, onEditProduct, onAddProduct, onBack }) => {
    return (
        <div className="bg-stone-50 min-h-screen pb-24 overflow-y-auto">
            <Header title="作品リスト" onBack={onBack} />
            <div className="p-4 space-y-4">
                <button 
                    onClick={onAddProduct}
                    className="w-full bg-white border-2 border-dashed border-stone-300 py-6 rounded-2xl flex flex-col items-center justify-center text-stone-400"
                >
                    <Plus size={32} className="mb-1"/>
                    <span className="font-bold">新しい作品を登録</span>
                </button>
                {products.map(p => (
                    <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-100 flex items-center">
                        <div className="w-16 h-16 bg-stone-100 rounded-xl mr-4 overflow-hidden flex items-center justify-center shrink-0">
                            {p.image ? <img src={p.image} className="w-full h-full object-cover"/> : <ImageIcon className="text-stone-300"/>}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-stone-800 truncate">{p.name}</h3>
                            <p className="text-xs text-stone-400 mb-1">{p.category}</p>
                            <div className="flex items-center">
                                <span className="text-orange-500 font-bold mr-3">¥{safeParse(p.price).toLocaleString()}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${p.stock <= 3 ? 'bg-red-50 text-red-500' : 'bg-stone-100 text-stone-500'}`}>
                                    在庫: {p.stock}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 ml-2">
                            <button onClick={() => onEditProduct(p)} className="p-2 bg-stone-50 rounded-lg text-stone-400"><Pencil size={18}/></button>
                            <div className="flex items-center bg-stone-50 rounded-lg">
                                <button onClick={() => onUpdateStock(p.id, -1)} className="p-1 text-stone-400"><Minus size={16}/></button>
                                <button onClick={() => onUpdateStock(p.id, 1)} className="p-1 text-stone-400"><Plus size={16}/></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- メインアプリケーション ---
export default function App() {
  const [currentTab, setCurrentTab] = useState('home'); 
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSale, setEditingSale] = useState(null); 

  const [isProductFormOpen, setIsProductFormOpen] = useState(false); 
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [saleToDelete, setSaleToDelete] = useState(null);

  const [products, setProducts] = useState(() => {
      try {
          const saved = localStorage.getItem('atelier_products');
          return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
      } catch (e) {
          return INITIAL_PRODUCTS;
      }
  });

  const [salesData, setSalesData] = useState(() => {
      try {
          const saved = localStorage.getItem('atelier_salesData');
          return saved ? JSON.parse(saved) : INITIAL_SALES_DATA;
      } catch (e) {
          return INITIAL_SALES_DATA;
      }
  });

  const [categories, setCategories] = useState(() => {
      try {
          const saved = localStorage.getItem('atelier_categories');
          return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
      } catch (e) {
           return DEFAULT_CATEGORIES;
      }
  });

  const [monthlyGoal, setMonthlyGoal] = useState(() => {
      try {
          const saved = localStorage.getItem('atelier_monthlyGoal');
          const parsed = saved ? JSON.parse(saved) : 50000;
          return typeof parsed === 'number' ? parsed : 50000;
      } catch (e) {
          return 50000;
      }
  });

  useEffect(() => {
      localStorage.setItem('atelier_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
      localStorage.setItem('atelier_salesData', JSON.stringify(salesData));
  }, [salesData]);

  useEffect(() => {
      localStorage.setItem('atelier_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
      localStorage.setItem('atelier_monthlyGoal', JSON.stringify(monthlyGoal));
  }, [monthlyGoal]);

  const handleAddClick = () => {
    setEditingSale(null); 
    setIsFormOpen(true);
  };

  const handleEditSale = (sale) => {
      setEditingSale(sale); 
      setIsFormOpen(true);
  };

  const handleDeleteSaleRequest = (saleId) => {
      setSaleToDelete(saleId); 
  };

  const executeDeleteSale = () => {
      if (saleToDelete !== null) {
        setSalesData(prev => prev.filter(item => item.id !== saleToDelete));
        setSaleToDelete(null);
      }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  const handleSaveData = (newData) => {
    if (editingSale) {
        setSalesData(prev => prev.map(item => item.id === editingSale.id ? { ...newData, id: editingSale.id } : item));
    } else {
        const dateToSave = newData.soldDate || new Date().toLocaleDateString();
        setSalesData(prev => [...prev, { ...newData, id: Date.now(), soldDate: dateToSave, listingDate: new Date().toLocaleDateString() }]);
        if (newData.productId) {
            setProducts(prev => prev.map(p => {
                if (p.id === newData.productId) {
                    return { ...p, stock: Math.max(0, safeParse(p.stock) - 1) };
                }
                return p;
            }));
        }
    }
    setIsFormOpen(false);
  };

  const handleCheckoutData = (cartItems) => {
      const newSales = cartItems.map((item, index) => ({
          id: Date.now() + index,
          name: item.name, price: item.price, purchasePrice: item.cost, shipping: item.shipping || 0, packing: item.packing || 0, otherCost: 0, feeRate: 0, fee: 0, status: '取引完了', platform: 'イベント・対面', soldDate: new Date().toLocaleDateString(), listingDate: new Date().toLocaleDateString(), type: 'sales', image: item.image, productId: item.id, category: item.category
      }));
      setSalesData(prev => [...prev, ...newSales]);

      const itemCounts = {};
      cartItems.forEach(item => { itemCounts[item.id] = (itemCounts[item.id] || 0) + 1; });

      setProducts(prevProducts => prevProducts.map(p => {
          if (itemCounts[p.id]) { return { ...p, stock: Math.max(0, safeParse(p.stock) - itemCounts[p.id]) }; }
          return p;
      }));
      
      setCurrentTab('home');
  };

  const handleUpdateStock = (productId, delta) => {
      setProducts(prev => prev.map(p => {
          if (p.id === productId) { const newStock = Math.max(0, safeParse(p.stock) + delta); return { ...p, stock: newStock }; }
          return p;
      }));
  };

  const handleEditProduct = (product) => {
      setEditingProduct(product);
      setIsProductFormOpen(true);
  };

  const handleAddProduct = () => {
      setEditingProduct(null); 
      setIsProductFormOpen(true);
  };

  const handleSaveProduct = (productData) => {
      if (editingProduct) {
          setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...productData, id: p.id } : p));
      } else {
          setProducts(prev => [...prev, { ...productData, id: Date.now() }]);
      }
      setIsProductFormOpen(false);
  };
  
  const handleDeleteProduct = (productId) => {
      setProducts(prev => prev.filter(p => p.id !== productId));
      setIsProductFormOpen(false);
  };

  const handleResetData = () => {
      setSalesData([]);
      setProducts(INITIAL_PRODUCTS); 
      setCategories(DEFAULT_CATEGORIES);
      setMonthlyGoal(50000);
      localStorage.clear();
  };

  const handleExportData = () => {
    const dataToSave = {
        products,
        salesData,
        categories,
        monthlyGoal,
        version: '1.0.0',
        timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(dataToSave, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `atelier_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const importedData = JSON.parse(event.target.result);
            // Basic validation
            if (!importedData.products || !importedData.salesData) {
                alert('無効なバックアップファイルです。');
                return;
            }
            
            if (window.confirm('現在のデータを上書きして復元しますか？この操作は取り消せません。')) {
                setProducts(importedData.products || []);
                setSalesData(importedData.salesData || []);
                setCategories(importedData.categories || DEFAULT_CATEGORIES);
                setMonthlyGoal(importedData.monthlyGoal || 50000);
                alert('データを復元しました！');
            }
        } catch (error) {
            console.error(error);
            alert('ファイルの読み込みに失敗しました。');
        }
    };
    reader.readAsText(file);
    // Reset input value to allow same file selection again if needed
    e.target.value = '';
  };

  const totalSalesCurrentMonth = useMemo(() => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    return salesData.reduce((sum, item) => {
        if (item.type === 'expense') return sum;
        const dateStr = item.soldDate.replace(/\//g, '-');
        const itemDate = new Date(dateStr);
        if (itemDate.getFullYear() === currentYear && itemDate.getMonth() === currentMonth) {
            return sum + safeParse(item.price);
        }
        return sum;
    }, 0);
  }, [salesData]);

  return (
    <div className="font-sans text-stone-700 bg-stone-50 h-screen overflow-hidden flex flex-col mx-auto max-w-md shadow-2xl relative">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>

      {saleToDelete !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl animate-slide-up">
                <h3 className="text-lg font-bold mb-4 text-stone-700">削除しますか？</h3>
                <p className="text-sm text-stone-500 mb-6">この売上データを削除してもよろしいですか？</p>
                <div className="flex justify-end space-x-2">
                    <button onClick={() => setSaleToDelete(null)} className="px-4 py-2 text-stone-500 font-medium">キャンセル</button>
                    <button onClick={executeDeleteSale} className="px-6 py-2 bg-red-500 text-white rounded font-bold shadow-md hover:bg-red-600">削除する</button>
                </div>
            </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {currentTab === 'home' && <HomeMenu totalSales={totalSalesCurrentMonth} monthlyGoal={monthlyGoal} onNavigate={setCurrentTab} onOpenEntryForm={handleAddClick} />}
        {currentTab === 'analysis' && <Dashboard salesData={salesData} monthlyGoal={monthlyGoal} setMonthlyGoal={setMonthlyGoal} onBack={() => setCurrentTab('home')} />}
        {currentTab === 'list' && <SalesList salesData={salesData} onAddClick={handleAddClick} onEditClick={handleEditSale} onDeleteClick={handleDeleteSaleRequest} onBack={() => setCurrentTab('home')} />}
        {currentTab === 'register' && <RegisterMode products={products} onCheckout={handleCheckoutData} onBack={() => setCurrentTab('home')} />}
        {currentTab === 'inventory' && <InventoryMode products={products} onUpdateStock={handleUpdateStock} onEditProduct={handleEditProduct} onAddProduct={handleAddProduct} onBack={() => setCurrentTab('home')} />}
        {currentTab === 'settings' && 
            <SettingsScreen 
                monthlyGoal={monthlyGoal} 
                setMonthlyGoal={setMonthlyGoal} 
                categories={categories} 
                setCategories={setCategories}
                onResetData={handleResetData}
                onExportData={handleExportData}
                onImportData={handleImportData}
                onBack={() => setCurrentTab('home')}
            />
        }
      </div>

      {isFormOpen && <EntryForm onClose={handleCloseForm} onSave={handleSaveData} products={products} initialData={editingSale} categories={categories} onDelete={handleDeleteSaleRequest} />}
      {isProductFormOpen && <ProductForm product={editingProduct} onClose={() => setIsProductFormOpen(false)} onSave={handleSaveProduct} onDelete={handleDeleteProduct} categories={categories} />}

    </div>
  );
}