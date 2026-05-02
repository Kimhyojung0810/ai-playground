'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Rocket, Trophy, Clock, TrendingUp, Play, Users } from 'lucide-react';
import Link from 'next/link';
import CourseCard from '@/components/CourseCard';
import { courses, durationLabels } from '@/data/mockData';

const durations = [
  { id: 'all', label: '전체' },
  { id: '1min', label: '1분' },
  { id: '5min', label: '5분' },
  { id: '4min', label: '4분' },
];

export default function CoursesPage() {
  const [selectedDuration, setSelectedDuration] = useState('all');

  const filteredCourses = courses.filter((course) => {
    return selectedDuration === 'all' || course.duration === selectedDuration;
  });

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-4 border-b border-slate-100">
        <h1 className="text-xl font-bold text-slate-900 mb-4">학습 코스</h1>
        
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-5 px-5">
          {durations.map((duration) => (
            <button
              key={duration.id}
              onClick={() => setSelectedDuration(duration.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedDuration === duration.id
                  ? 'bg-[#3182f6] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {duration.label}
            </button>
          ))}
        </div>
      </header>

      {/* Stats */}
      <section className="px-5 py-5">
        <div className="grid grid-cols-3 gap-3">
          <div className="card p-4 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-[#e5f0ff] flex items-center justify-center mb-2">
              <Clock size={20} className="text-[#3182f6]" />
            </div>
            <p className="text-xl font-bold text-slate-900">{courses.length}</p>
            <p className="text-xs text-slate-500">전체 코스</p>
          </div>
          <div className="card p-4 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-[#e5f0ff] flex items-center justify-center mb-2">
              <Trophy size={20} className="text-[#3182f6]" />
            </div>
            <p className="text-xl font-bold text-slate-900">3</p>
            <p className="text-xs text-slate-500">완료</p>
          </div>
          <div className="card p-4 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-[#e5f0ff] flex items-center justify-center mb-2">
              <TrendingUp size={20} className="text-[#3182f6]" />
            </div>
            <p className="text-xl font-bold text-slate-900">7일</p>
            <p className="text-xs text-slate-500">연속</p>
          </div>
        </div>
      </section>

      {/* Featured Course */}
      <section className="px-5">
        <Link href={`/courses/${courses[0].id}`}>
          <div className="card p-5 bg-[#3182f6] border-none">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={18} className="text-white" />
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-white/20 text-white rounded-md">
                오늘의 추천
              </span>
            </div>
            <h2 className="text-lg font-bold text-white mb-1">{courses[0].title}</h2>
            <p className="text-sm text-white/80 mb-4">{courses[0].description}</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#3182f6] font-semibold text-sm rounded-lg">
                <Play size={14} fill="currentColor" />
                시작하기
              </div>
              <span className="text-sm text-white/80">{(courses[0].completedBy / 1000).toFixed(1)}k명 완료</span>
            </div>
          </div>
        </Link>
      </section>

      {/* Course List */}
      <section className="px-5 py-5 pb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          {selectedDuration === 'all' ? '전체 코스' : `${durations.find(d => d.id === selectedDuration)?.label} 코스`}
        </h2>
        
        <div className="space-y-4">
          {filteredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
