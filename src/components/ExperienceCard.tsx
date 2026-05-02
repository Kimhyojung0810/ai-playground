'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Star, Users, Image, MessageSquare, Mic, BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import { ExperienceCard as ExperienceCardType, difficultyLabels } from '@/data/mockData';

interface ExperienceCardProps {
  card: ExperienceCardType;
  index: number;
}

const typeIcons = {
  'text-to-text': MessageSquare,
  'text-to-image': Image,
  'image-to-text': Image,
  'audio': Mic,
};

const typeLabels = {
  'text-to-text': '텍스트 생성',
  'text-to-image': '이미지 생성',
  'image-to-text': '이미지 분석',
  'audio': '음성',
};

export default function ExperienceCard({ card, index }: ExperienceCardProps) {
  const TypeIcon = typeIcons[card.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/experience/${card.id}`} className="block">
        <div className="card p-5">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
              <TypeIcon size={22} className="text-[#3182f6]" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-slate-500">{typeLabels[card.type]}</span>
                <span className="badge badge-level text-[10px]">{difficultyLabels[card.difficulty]}</span>
              </div>
              
              <h3 className="font-bold text-slate-900 mb-1">
                {card.title}
              </h3>
              
              <p className="text-sm text-slate-500 line-clamp-1 mb-3">
                {card.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#3182f6] flex items-center justify-center">
                    <span className="text-[9px] font-bold text-white">{card.creator.initials}</span>
                  </div>
                  <span className="text-sm text-slate-600">{card.creator.name}</span>
                  {card.creator.verified && (
                    <BadgeCheck size={14} className="text-[#3182f6]" />
                  )}
                </div>
                
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-amber-400" fill="currentColor" />
                    <span>{card.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={12} />
                    <span>{(card.usageCount / 1000).toFixed(1)}k</span>
                  </div>
                </div>
              </div>
            </div>
            
            <ChevronRight size={20} className="flex-shrink-0 text-slate-300 mt-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
