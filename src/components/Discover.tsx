/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Grid, LayoutPanelTop } from 'lucide-react';

const MOCK_GRID = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  url: `https://images.unsplash.com/photo-${[
    '1614850523296-d8c1af93d400',
    '1620641788421-7a1c342ea42e',
    '1618005182384-a83a8bd57fbe',
    '1633167606207-d840b5070fc2',
    '1614728263952-84ea206f99b6',
    '1550684848-fac1c5b4e853',
    '1451187580459-43490279c0fa',
    '1605810230434-7631ac76ec81'
  ][i % 8]}?auto=format&fit=crop&q=80&w=400&h=400`,
  isLarge: i % 7 === 0
}));

export default function Discover() {
  return (
    <div className="h-full w-full pt-16 overflow-y-auto px-4 relative z-10 no-scrollbar pb-32">
      {/* Search Bar */}
      <div className="mb-6 mt-4">
        <div className="bg-white/5 backdrop-blur-xl flex items-center gap-4 px-6 py-3.5 rounded-[20px] border border-white/10 shadow-lg">
          <Search size={18} className="text-white/30" />
          <input 
            type="text" 
            placeholder="Ask AI or Search Nexus..." 
            className="bg-transparent outline-none flex-1 text-sm text-white/80"
          />
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-semibold text-white/40 tracking-wider">#HOT</span>
            <span className="px-3 py-1 bg-indigo-500/20 rounded-full text-[10px] font-bold text-indigo-300 tracking-wider">TRENDS</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Discovery */}
      <div className="grid grid-cols-3 gap-2">
        {MOCK_GRID.map((item) => (
          <div 
            key={item.id} 
            className={`relative group cursor-pointer aspect-square rounded-2xl overflow-hidden border border-white/5 ${item.isLarge ? 'col-span-2 row-span-2' : ''}`}
          >
            <img 
              src={item.url} 
              alt="discover" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
              <LayoutPanelTop size={24} className="text-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
