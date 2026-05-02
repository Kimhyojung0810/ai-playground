'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, SlidersHorizontal, Star, Users, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import ExperienceCard from '@/components/ExperienceCard';
import { experienceCards } from '@/data/mockData';

const categories = [
  { id: 'all', label: '전체' },
  { id: '글쓰기', label: '글쓰기' },
  { id: '이미지', label: '이미지' },
  { id: '번역', label: '번역' },
  { id: '개발', label: '개발' },
  { id: '업무', label: '업무' },
];

export default function ExperiencePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = experienceCards.filter((card) => {
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredCard = experienceCards[1];

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-slate-900">즉시 체험</h1>
          <Link href="/upload">
            <button className="flex items-center gap-1.5 px-4 py-2 bg-[#3182f6] text-white text-sm font-semibold rounded-xl">
              <Plus size={16} />
              업로드
            </button>
          </Link>
        </div>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="체험 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-11 pr-11 py-3"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-slate-100">
            <SlidersHorizontal size={16} className="text-slate-400" />
          </button>
        </div>
        
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-5 px-5">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-[#3182f6] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </header>

      {/* Featured */}
      <section className="px-5 py-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link href={`/experience/${featuredCard.id}`}>
            <div className="card p-5 bg-[#3182f6] border-none">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 text-[10px] font-semibold bg-white/20 text-white rounded-md">
                  인기 체험
                </span>
              </div>
              <h2 className="text-lg font-bold text-white mb-1">{featuredCard.title}</h2>
              <p className="text-sm text-white/80 mb-4">{featuredCard.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-white/80">
                  <span className="flex items-center gap-1">
                    <Star size={14} fill="currentColor" />
                    {featuredCard.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {(featuredCard.usageCount / 1000).toFixed(1)}k
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#3182f6] text-sm font-semibold rounded-lg">
                  체험하기
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </section>

      {/* Card List */}
      <section className="px-5 pb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-500">
            총 <span className="font-semibold text-slate-900">{filteredCards.length}</span>개
          </span>
        </div>
        
        <div className="space-y-4">
          {filteredCards.map((card, index) => (
            <ExperienceCard key={card.id} card={card} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
