'use client';

import { motion } from 'framer-motion';
import { Settings, ChevronRight, Trophy, Flame, Star, Calendar, Users, Gift } from 'lucide-react';
import Link from 'next/link';
import { userProfile } from '@/data/mockData';

export default function ProfilePage() {
  const xpProgress = (userProfile.xp / userProfile.xpToNextLevel) * 100;
  const today = new Date();
  const currentDay = today.getDate();

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">프로필</h1>
          <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
            <Settings size={20} className="text-slate-500" />
          </button>
        </div>
      </header>

      {/* Profile Card */}
      <section className="px-5 py-5">
        <div className="card p-5">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-[#3182f6] flex items-center justify-center">
              <span className="text-xl font-bold text-white">{userProfile.initials}</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{userProfile.name}</h2>
              <p className="text-sm text-slate-500">Level {userProfile.level}</p>
            </div>
          </div>

          <div className="mb-5">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-500">경험치</span>
              <span className="font-medium text-slate-900">{userProfile.xp} / {userProfile.xpToNextLevel} XP</span>
            </div>
            <div className="progress-bar">
              <motion.div initial={{ width: 0 }} animate={{ width: `${xpProgress}%` }} className="progress-fill" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-slate-50 rounded-xl">
              <Flame size={18} className="mx-auto mb-1 text-orange-500" />
              <p className="text-lg font-bold text-slate-900">{userProfile.streak}</p>
              <p className="text-[10px] text-slate-400">연속</p>
            </div>
            <div className="text-center p-3 bg-slate-50 rounded-xl">
              <Star size={18} className="mx-auto mb-1 text-amber-400" />
              <p className="text-lg font-bold text-slate-900">{userProfile.totalExperiences}</p>
              <p className="text-[10px] text-slate-400">체험</p>
            </div>
            <div className="text-center p-3 bg-slate-50 rounded-xl">
              <Trophy size={18} className="mx-auto mb-1 text-[#3182f6]" />
              <p className="text-lg font-bold text-slate-900">{userProfile.completedCourses}</p>
              <p className="text-[10px] text-slate-400">코스</p>
            </div>
          </div>
        </div>
      </section>

      {/* Attendance */}
      <section className="px-5 pb-4">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-[#3182f6]" />
              <span className="font-semibold text-slate-900">5월 출석</span>
            </div>
            <span className="text-sm text-slate-500">{userProfile.attendanceThisMonth.filter(Boolean).length}일</span>
          </div>
          
          <div className="grid grid-cols-7 gap-1.5">
            {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
              <div key={day} className="text-center text-[10px] font-medium text-slate-400 py-1">{day}</div>
            ))}
            {[...Array(4)].map((_, i) => <div key={`e-${i}`} className="aspect-square" />)}
            {userProfile.attendanceThisMonth.map((attended, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-lg flex items-center justify-center text-[11px] font-medium ${
                  idx + 1 === currentDay ? 'bg-[#3182f6] text-white' : attended ? 'bg-[#e5f0ff] text-[#3182f6]' : 'bg-slate-100 text-slate-400'
                }`}
              >
                {attended && idx + 1 < currentDay ? '✓' : idx + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-5 pb-4">
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 mb-4">능력치</h3>
          <div className="space-y-4">
            {userProfile.skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-700">{skill.name}</span>
                  <span className="text-slate-400">Lv.{skill.level}/{skill.maxLevel}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(skill.level / skill.maxLevel) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Badges */}
      <section className="px-5 pb-4">
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 mb-4">획득 배지</h3>
          <div className="grid grid-cols-4 gap-3">
            {userProfile.badges.map((badge) => (
              <div key={badge.id} className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#e5f0ff] flex items-center justify-center mb-1">
                  <Trophy size={20} className="text-[#3182f6]" />
                </div>
                <span className="text-[10px] text-slate-500 line-clamp-1">{badge.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Mode */}
      <section className="px-5 pb-4">
        <Link href="/family">
          <div className="card p-5 bg-[#e5f0ff] border-none">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users size={20} className="text-[#3182f6]" />
                <div>
                  <p className="font-semibold text-slate-900">가족 모드</p>
                  <p className="text-sm text-slate-600">{userProfile.familyMembers?.length}명의 가족과 함께</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </div>
          </div>
        </Link>
      </section>

      {/* Menu */}
      <section className="px-5 pb-8">
        <div className="card overflow-hidden">
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <Gift size={18} className="text-slate-500" />
              <span className="font-medium text-slate-800">친구 초대</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="badge badge-primary text-[10px]">+100 XP</span>
              <ChevronRight size={18} className="text-slate-400" />
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-4 border-t border-slate-100 hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <Settings size={18} className="text-slate-500" />
              <span className="font-medium text-slate-800">설정</span>
            </div>
            <ChevronRight size={18} className="text-slate-400" />
          </button>
        </div>
      </section>
    </div>
  );
}
