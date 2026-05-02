'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, Plus, Trophy, Flame, ChevronRight, Target, Copy, X, Share2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { userProfile } from '@/data/mockData';

export default function FamilyPage() {
  const router = useRouter();
  const [showInvite, setShowInvite] = useState(false);
  const familyMembers = userProfile.familyMembers || [];
  const familyStreak = Math.min(...familyMembers.map(m => m.streak), userProfile.streak);

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <header className="sticky top-0 bg-white z-40 px-5 py-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <h1 className="font-bold text-slate-900">가족 모드</h1>
          <button onClick={() => setShowInvite(true)} className="w-10 h-10 rounded-xl bg-[#3182f6] flex items-center justify-center">
            <Plus size={20} className="text-white" />
          </button>
        </div>
      </header>

      {/* Family Banner */}
      <section className="px-5 py-5">
        <div className="card p-5 bg-[#3182f6] border-none">
          <div className="flex items-center gap-2 mb-4">
            <Users size={20} className="text-white" />
            <span className="font-semibold text-white">우리 가족</span>
          </div>
          
          <div className="flex justify-center gap-2 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <span className="text-lg font-bold text-white">{userProfile.initials}</span>
            </div>
            {familyMembers.map((m) => (
              <div key={m.id} className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <span className="text-lg font-bold text-white">{m.initials}</span>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-white/10 rounded-xl">
              <Flame size={16} className="mx-auto mb-1 text-white" />
              <p className="text-lg font-bold text-white">{familyStreak}</p>
              <p className="text-[10px] text-white/70">가족 연속</p>
            </div>
            <div className="text-center p-3 bg-white/10 rounded-xl">
              <Users size={16} className="mx-auto mb-1 text-white" />
              <p className="text-lg font-bold text-white">{familyMembers.length + 1}</p>
              <p className="text-[10px] text-white/70">가족 수</p>
            </div>
            <div className="text-center p-3 bg-white/10 rounded-xl">
              <Trophy size={16} className="mx-auto mb-1 text-white" />
              <p className="text-lg font-bold text-white">{familyMembers.reduce((s, m) => s + m.level, 0) + userProfile.level}</p>
              <p className="text-[10px] text-white/70">합산 레벨</p>
            </div>
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="px-5 pb-4">
        <h2 className="font-semibold text-slate-900 mb-3">가족 구성원</h2>
        <div className="space-y-3">
          <div className="card p-4 flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-[#3182f6] flex items-center justify-center">
                <span className="font-bold text-white">{userProfile.initials}</span>
              </div>
              <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-orange-500 rounded-full border-2 border-white">
                <span className="text-[8px] font-bold text-white">{userProfile.streak}</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">{userProfile.name}</span>
                <span className="badge badge-primary text-[9px]">나</span>
              </div>
              <p className="text-sm text-slate-500">Level {userProfile.level}</p>
            </div>
          </div>
          
          {familyMembers.map((m) => (
            <div key={m.id} className="card p-4 flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-[#3182f6] flex items-center justify-center">
                  <span className="font-bold text-white">{m.initials}</span>
                </div>
                <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-orange-500 rounded-full border-2 border-white">
                  <span className="text-[8px] font-bold text-white">{m.streak}</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900">{m.name}</span>
                  <span className="text-sm text-slate-500">{m.relation}</span>
                </div>
                <p className="text-sm text-slate-500">Level {m.level}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section className="px-5 pb-4">
        <h2 className="font-semibold text-slate-900 mb-3">가족 목표</h2>
        <div className="card p-4 bg-[#e5f0ff] border-none mb-3">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <Flame size={20} className="text-orange-500" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">7일 연속 출석</p>
              <p className="text-sm text-slate-600">가족 모두 7일 연속 출석하기</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 progress-bar">
              <div className="progress-fill" style={{ width: `${(familyStreak / 7) * 100}%` }} />
            </div>
            <span className="text-sm font-semibold text-[#3182f6]">{familyStreak}/7</span>
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section className="px-5 pb-8">
        <h2 className="font-semibold text-slate-900 mb-3">추천 코스</h2>
        <div className="card overflow-hidden">
          <button className="w-full flex items-center gap-4 p-4 hover:bg-slate-50">
            <div className="w-10 h-10 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
              <Users size={18} className="text-[#3182f6]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-slate-900">부모님께 AI 설명하기</p>
              <p className="text-sm text-slate-500">세대 간 AI 격차 줄이기</p>
            </div>
            <ChevronRight size={18} className="text-slate-400" />
          </button>
        </div>
      </section>

      {/* Invite Modal */}
      {showInvite && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowInvite(false)}>
          <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} className="w-full bg-white rounded-t-3xl p-5 pb-8" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-900">가족 초대</h2>
              <button onClick={() => setShowInvite(false)} className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
                <X size={18} className="text-slate-600" />
              </button>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-100 rounded-xl mb-5">
              <p className="flex-1 font-mono text-sm text-slate-600 truncate">aitrend.kr/family/invite/abc123</p>
              <button className="p-2 rounded-lg bg-white shadow-sm"><Copy size={16} className="text-slate-600" /></button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="btn btn-secondary"><Copy size={16} />링크 복사</button>
              <button className="btn btn-primary"><Share2 size={16} />공유하기</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
