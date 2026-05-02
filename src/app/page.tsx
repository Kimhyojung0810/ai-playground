'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, ChevronRight, Clock, Users, Flame, Bell, Play } from 'lucide-react';
import Link from 'next/link';
import { trendItems, experienceCards, courses, userProfile, durationLabels, sourceLabels } from '@/data/mockData';

export default function Home() {
  const today = new Date();
  const formattedDate = `${today.getMonth() + 1}월 ${today.getDate()}일 ${['일', '월', '화', '수', '목', '금', '토'][today.getDay()]}요일`;

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">AI 트렌드</h1>
            <p className="text-sm text-slate-500">{formattedDate}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Bell size={20} className="text-slate-500" />
            </button>
            <Link href="/profile">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-[#3182f6] flex items-center justify-center">
                  <span className="text-sm font-bold text-white">{userProfile.initials}</span>
                </div>
                <div className="absolute -bottom-1 -right-1 flex items-center gap-0.5 px-1.5 py-0.5 bg-orange-500 rounded-full border-2 border-white">
                  <span className="text-[9px] font-bold text-white">{userProfile.streak}</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Streak Banner */}
      <motion.section 
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-5 pt-5"
      >
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
                <Flame size={24} className="text-[#3182f6]" />
              </div>
              <div>
                <p className="text-sm text-slate-500">연속 출석</p>
                <p className="text-2xl font-bold text-slate-900">{userProfile.streak}일째</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">오늘의 미션</p>
              <p className="text-sm font-semibold text-[#3182f6]">1개 남음</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Today's AI Top 5 */}
      <section className="mt-8 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
              <TrendingUp size={18} className="text-[#3182f6]" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">오늘의 AI Top 5</h2>
          </div>
          <Link href="/trends" className="flex items-center text-sm text-[#3182f6] font-medium">
            전체보기 <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="space-y-3">
          {trendItems.slice(0, 3).map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Link href={item.hasDemo ? `/experience/trend-${item.id}` : '/trends'}>
                <div className="card p-4 flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#3182f6] flex items-center justify-center text-white font-bold">
                    {item.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs text-slate-400">{sourceLabels[item.source]}</span>
                      {item.isNew && (
                        <span className="badge badge-new text-[9px] py-0.5">NEW</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-slate-900 truncate">{item.titleKo}</h3>
                    <p className="text-sm text-slate-500 truncate">{item.description}</p>
                  </div>
                  {item.hasDemo && (
                    <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-[#3182f6] flex items-center justify-center">
                      <Play size={14} className="text-white ml-0.5" fill="currentColor" />
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <Link href="/trends">
          <button className="w-full mt-3 btn btn-soft text-sm">
            +2개 더 보기
          </button>
        </Link>
      </section>

      {/* Quick Experience */}
      <section className="mt-10 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
              <Sparkles size={18} className="text-[#3182f6]" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">바로 체험하기</h2>
          </div>
          <Link href="/experience" className="flex items-center text-sm text-[#3182f6] font-medium">
            전체보기 <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-5 px-5">
          {experienceCards.slice(0, 4).map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex-shrink-0 w-36"
            >
              <Link href={`/experience/${card.id}`}>
                <div className="card p-4">
                  <div className="w-9 h-9 rounded-lg bg-[#3182f6] flex items-center justify-center mb-3">
                    <span className="text-[10px] font-bold text-white">{card.creator.initials}</span>
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 line-clamp-2 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {(card.usageCount / 1000).toFixed(1)}k 사용
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Courses */}
      <section className="mt-10 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
              <Clock size={18} className="text-[#3182f6]" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">오늘의 코스</h2>
          </div>
          <Link href="/courses" className="flex items-center text-sm text-[#3182f6] font-medium">
            전체보기 <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="space-y-3">
          {courses.slice(0, 2).map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Link href={`/courses/${course.id}`}>
                <div className="card p-4 flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
                    <Clock size={20} className="text-[#3182f6]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="badge badge-primary text-[10px]">{durationLabels[course.duration].label}</span>
                    </div>
                    <h3 className="font-semibold text-slate-900">{course.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{course.steps.length}단계</span>
                      <span>·</span>
                      <span>{(course.completedBy / 1000).toFixed(1)}k명</span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-slate-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Family Mode Banner */}
      <section className="mt-10 mx-5 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/family">
            <div className="card p-5 bg-[#e5f0ff] border-none">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={18} className="text-[#3182f6]" />
                    <span className="badge badge-primary text-[10px]">가족 모드</span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">부모님과 함께 AI 배우기</h3>
                  <p className="text-sm text-slate-600">3대 출석 도장으로 함께 성장해요</p>
                </div>
                <div className="flex -space-x-2">
                  {userProfile.familyMembers?.slice(0, 2).map((member) => (
                    <div
                      key={member.id}
                      className="w-10 h-10 rounded-xl bg-[#3182f6] border-2 border-[#e5f0ff] flex items-center justify-center"
                    >
                      <span className="text-[10px] font-bold text-white">{member.initials}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
