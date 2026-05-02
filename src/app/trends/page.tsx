'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, RefreshCw, SlidersHorizontal } from 'lucide-react';
import TrendCard from '@/components/TrendCard';
import { trendItems, sourceLabels } from '@/data/mockData';

const sources = [
  { id: 'all', label: '전체' },
  { id: 'github', label: 'GitHub' },
  { id: 'huggingface', label: 'HuggingFace' },
  { id: 'arxiv', label: 'arXiv' },
  { id: 'news', label: 'News' },
];

export default function TrendsPage() {
  const [selectedSource, setSelectedSource] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredItems = trendItems.filter((item) => {
    const matchesSource = selectedSource === 'all' || item.source === selectedSource;
    const matchesSearch = item.titleKo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSource && matchesSearch;
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-slate-900">AI 트렌드</h1>
          <button 
            onClick={handleRefresh}
            className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center"
          >
            <RefreshCw 
              size={18} 
              className={`text-slate-500 ${isRefreshing ? 'animate-spin' : ''}`} 
            />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="트렌드 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-11 pr-11 py-3"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-slate-100">
            <SlidersHorizontal size={16} className="text-slate-400" />
          </button>
        </div>
        
        {/* Source Filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-5 px-5">
          {sources.map((source) => (
            <button
              key={source.id}
              onClick={() => setSelectedSource(source.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedSource === source.id
                  ? 'bg-[#3182f6] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {source.label}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="px-5 py-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-500">
            총 <span className="font-semibold text-slate-900">{filteredItems.length}</span>개
          </span>
          <span className="text-xs text-slate-400">10분 전 업데이트</span>
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedSource + searchQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {filteredItems.map((item, index) => (
              <TrendCard key={item.id} item={item} index={index} />
            ))}
            
            {filteredItems.length === 0 && (
              <div className="card p-12 text-center">
                <Search size={32} className="mx-auto mb-3 text-slate-300" />
                <p className="text-slate-500">검색 결과가 없습니다</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
