'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, Users, BadgeCheck, Share2, Heart, Copy, Loader2, Sparkles, Image as ImageIcon, RefreshCw, Check } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { experienceCards, trendItems, difficultyLabels, ExperienceCard } from '@/data/mockData';

const mockResponses = [
  '# 초보자를 위한 주식 투자 완벽 가이드\n\n주식 투자를 처음 시작하시나요? 걱정하지 마세요.\n\n## 1. 기본 개념 이해하기\n\n주식이란 기업의 소유권 일부를 나타내는 증서입니다. 주식을 구매하면 해당 기업의 주주가 됩니다.\n\n## 2. 투자 시작하기\n\n- 증권 계좌 개설\n- 투자 금액 설정\n- 분산 투자 원칙\n\n## 3. 주의사항\n\n- 여유 자금으로 투자하세요\n- 장기 투자 관점을 유지하세요',
  'Dear [Name],\n\nI hope this email finds you well.\n\nI am writing to follow up on our recent discussion regarding the project timeline. I would like to schedule a meeting to discuss the next steps.\n\nPlease let me know your availability this week.\n\nBest regards',
];

export default function ExperienceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const isTrendExperience = id?.startsWith('trend-');
  const actualId = isTrendExperience ? id.replace('trend-', '') : id;
  
  const card: ExperienceCard | null | undefined = isTrendExperience
    ? ((): ExperienceCard | null => {
        const trend = trendItems.find(t => t.id === actualId);
        if (!trend) return null;
        return {
          id: id,
          title: trend.titleKo,
          description: trend.description,
          type: 'text-to-text',
          category: trend.category,
          difficulty: trend.difficulty,
          creator: { name: 'AI Trend', initials: 'AT', verified: true },
          usageCount: trend.stars || 10000,
          rating: 4.8,
          tags: trend.tags,
          placeholder: `${trend.titleKo}를 체험해보세요`,
        };
      })()
    : experienceCards.find(c => c.id === id);

  if (!card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7fa]">
        <p className="text-slate-500">체험을 찾을 수 없습니다</p>
      </div>
    );
  }

  const isImageType = card.type === 'text-to-image';

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setIsGenerating(true);
    setOutput('');
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
    setOutput(mockResponses[Math.floor(Math.random() * mockResponses.length)]);
    setIsGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isLiked ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'
              }`}
            >
              <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Share2 size={20} className="text-slate-500" />
            </button>
          </div>
        </div>
      </header>

      {/* Card Info */}
      <section className="bg-white px-5 py-5 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-2">
          <span className="badge badge-level">{difficultyLabels[card.difficulty]}</span>
          <span className="badge badge-level">{card.category}</span>
        </div>
        
        <h1 className="text-xl font-bold text-slate-900 mb-1">{card.title}</h1>
        <p className="text-sm text-slate-500 mb-4">{card.description}</p>
        
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#3182f6] flex items-center justify-center">
              <span className="text-xs font-bold text-white">{card.creator.initials}</span>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-medium text-slate-800">{card.creator.name}</span>
                {card.creator.verified && <BadgeCheck size={14} className="text-[#3182f6]" />}
              </div>
              <span className="text-xs text-slate-500">Creator</span>
            </div>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <div className="text-center">
              <div className="flex items-center gap-1 text-slate-900">
                <Star size={14} className="text-amber-400" fill="currentColor" />
                <span className="font-semibold">{card.rating}</span>
              </div>
              <span className="text-[10px] text-slate-400">평점</span>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 text-slate-900">
                <Users size={14} />
                <span className="font-semibold">{(card.usageCount / 1000).toFixed(1)}k</span>
              </div>
              <span className="text-[10px] text-slate-400">사용</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Area */}
      <section className="px-5 py-5">
        <div className="card p-5">
          <label className="block text-sm font-semibold text-slate-700 mb-2">입력</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={card.placeholder || '내용을 입력하세요'}
            rows={4}
            className="input resize-none mb-2"
          />
          
          {card.exampleInput && !input && (
            <button 
              onClick={() => setInput(card.exampleInput || '')}
              className="text-sm text-[#3182f6] font-medium"
            >
              예시 입력 사용하기 →
            </button>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={handleGenerate}
            disabled={!input.trim() || isGenerating}
            className="flex-1 btn btn-primary disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                생성 중...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                {isImageType ? '이미지 생성' : '생성하기'}
              </>
            )}
          </button>
          {output && (
            <button onClick={() => { setInput(''); setOutput(''); }} className="btn btn-secondary px-4">
              <RefreshCw size={18} />
            </button>
          )}
        </div>

        {/* Output */}
        <AnimatePresence mode="wait">
          {(isGenerating || output) && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-4"
            >
              <div className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-slate-700">결과</label>
                  {output && !isImageType && (
                    <button onClick={handleCopy} className="flex items-center gap-1 text-sm font-medium text-[#3182f6]">
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? '복사됨' : '복사'}
                    </button>
                  )}
                </div>
                
                {isGenerating ? (
                  <div className="py-8 text-center">
                    <div className="w-14 h-14 mx-auto rounded-xl bg-[#e5f0ff] flex items-center justify-center mb-3 animate-pulse">
                      <Sparkles size={24} className="text-[#3182f6]" />
                    </div>
                    <p className="text-slate-500">AI가 생성 중...</p>
                  </div>
                ) : isImageType ? (
                  <div className="rounded-xl bg-slate-100 aspect-square flex items-center justify-center">
                    <div className="text-center text-slate-400">
                      <ImageIcon size={40} className="mx-auto mb-2" />
                      <p>AI 생성 이미지 (데모)</p>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-sm max-w-none text-slate-700">
                    {output.split('\n').map((line, i) => {
                      if (line.startsWith('# ')) return <h1 key={i} className="text-lg font-bold mt-4 first:mt-0 text-slate-900">{line.slice(2)}</h1>;
                      if (line.startsWith('## ')) return <h2 key={i} className="text-base font-semibold mt-3 text-slate-800">{line.slice(3)}</h2>;
                      if (line.startsWith('- ')) return <li key={i} className="ml-4">{line.slice(2)}</li>;
                      if (line.trim() === '') return <br key={i} />;
                      return <p key={i}>{line}</p>;
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
