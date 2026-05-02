'use client';

import { motion } from 'framer-motion';
import { Star, Download, ArrowUpRight, Play } from 'lucide-react';
import Link from 'next/link';
import { TrendItem, sourceLabels, difficultyLabels } from '@/data/mockData';

interface TrendCardProps {
  item: TrendItem;
  index: number;
}

export default function TrendCard({ item, index }: TrendCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="card p-5"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#3182f6] flex items-center justify-center text-white font-bold text-lg">
          {item.rank}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge badge-level text-[10px]">
              {sourceLabels[item.source]}
            </span>
            {item.isNew && (
              <span className="badge badge-new text-[10px]">NEW</span>
            )}
          </div>
          
          <h3 className="font-bold text-slate-900 mb-1">
            {item.titleKo}
          </h3>
          
          <p className="text-sm text-slate-500 line-clamp-2 mb-3">
            {item.description}
          </p>
          
          <div className="flex items-center gap-3 text-xs text-slate-400">
            {item.stars && (
              <div className="flex items-center gap-1">
                <Star size={12} className="text-amber-400" fill="currentColor" />
                <span>{(item.stars / 1000).toFixed(1)}k</span>
              </div>
            )}
            {item.downloads && (
              <div className="flex items-center gap-1">
                <Download size={12} />
                <span>{(item.downloads / 1000).toFixed(0)}k</span>
              </div>
            )}
            <span className="text-slate-300">·</span>
            <span>{item.category}</span>
            <span className="text-slate-300">·</span>
            <span>{difficultyLabels[item.difficulty]}</span>
          </div>
        </div>
      </div>
      
      <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
        {item.hasDemo ? (
          <Link href={`/experience/trend-${item.id}`} className="flex-1">
            <button className="w-full btn btn-primary text-sm py-3">
              <Play size={16} fill="currentColor" />
              즉시 체험
            </button>
          </Link>
        ) : (
          <button className="flex-1 btn btn-secondary text-sm py-3 opacity-50 cursor-not-allowed">
            곧 체험 가능
          </button>
        )}
        <button className="btn btn-secondary px-4">
          <ArrowUpRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}
