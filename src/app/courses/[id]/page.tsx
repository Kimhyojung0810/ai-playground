'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Clock, Users, CheckCircle, Play, BookOpen, HelpCircle, ChevronRight, Trophy, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { courses, experienceCards, difficultyLabels, durationLabels } from '@/data/mockData';

export default function CourseDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showCongrats, setShowCongrats] = useState(false);

  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7fa]">
        <p className="text-slate-500">코스를 찾을 수 없습니다</p>
      </div>
    );
  }

  const duration = durationLabels[course.duration];
  const currentStepData = course.steps[currentStep];
  const progress = (completedSteps.length / course.steps.length) * 100;

  const handleCompleteStep = () => {
    if (!completedSteps.includes(currentStepData.id)) {
      setCompletedSteps([...completedSteps, currentStepData.id]);
    }
    
    if (currentStep < course.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowCongrats(true);
    }
  };

  const stepIcons = { read: BookOpen, quiz: HelpCircle, experience: Play };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="sticky top-0 bg-white z-40 px-5 py-3 border-b border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <span className="text-sm font-semibold text-slate-900">{currentStep + 1} / {course.steps.length}</span>
          <button onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
            <X size={20} className="text-slate-600" />
          </button>
        </div>
        
        <div className="progress-bar">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="progress-fill" />
        </div>
      </header>

      {/* Course Info */}
      {currentStep === 0 && !completedSteps.length && (
        <section className="bg-white px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <span className="badge badge-primary">{duration.label}</span>
            <span className="badge badge-level">{difficultyLabels[course.difficulty]}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mb-1">{course.title}</h1>
          <p className="text-sm text-slate-500 mb-3">{course.description}</p>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span className="flex items-center gap-1"><Clock size={14} />{course.steps.length}단계</span>
            <span className="flex items-center gap-1"><Users size={14} />{(course.completedBy / 1000).toFixed(1)}k명</span>
          </div>
        </section>
      )}

      {/* Step Content */}
      <section className="px-5 py-5">
        <AnimatePresence mode="wait">
          <motion.div key={currentStep} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                completedSteps.includes(currentStepData.id) ? 'bg-emerald-500 text-white' : 'bg-[#e5f0ff] text-[#3182f6]'
              }`}>
                {completedSteps.includes(currentStepData.id) 
                  ? <CheckCircle size={20} />
                  : (() => { const Icon = stepIcons[currentStepData.type]; return <Icon size={20} />; })()
                }
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase">{currentStepData.type === 'read' ? 'Reading' : currentStepData.type === 'quiz' ? 'Quiz' : 'Practice'}</span>
                <h2 className="font-bold text-slate-900">{currentStepData.title}</h2>
              </div>
            </div>

            {currentStepData.type === 'read' && (
              <div className="card p-5 mb-5">
                <p className="text-slate-700 leading-relaxed">{currentStepData.content}</p>
              </div>
            )}

            {currentStepData.type === 'quiz' && (
              <div className="space-y-3 mb-5">
                <p className="text-slate-700 font-medium mb-4">다음 중 좋은 프롬프트의 특징은?</p>
                {['짧고 모호하게', '명확하고 구체적으로', '영어로만 작성', '특수문자 많이 사용'].map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuizAnswer(idx)}
                    className={`w-full card p-4 text-left font-medium ${
                      quizAnswer === idx
                        ? idx === 1 ? 'bg-emerald-50 border-emerald-500' : 'bg-red-50 border-red-500'
                        : ''
                    }`}
                  >
                    {option}
                  </button>
                ))}
                {quizAnswer === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-4 bg-emerald-50 border-emerald-200">
                    <p className="text-emerald-700 font-semibold">정답입니다!</p>
                  </motion.div>
                )}
              </div>
            )}

            {currentStepData.type === 'experience' && currentStepData.experienceId && (
              <Link href={`/experience/${currentStepData.experienceId}`} className="block mb-5">
                <div className="card p-5 bg-[#e5f0ff] border-none">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#3182f6] font-medium mb-1">체험하러 가기</p>
                      <p className="font-bold text-slate-900">{experienceCards.find(c => c.id === currentStepData.experienceId)?.title}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-[#3182f6] flex items-center justify-center">
                      <Play size={24} fill="white" className="text-white ml-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {(currentStepData.type !== 'quiz' || quizAnswer === 1) && (
              <button onClick={handleCompleteStep} className="w-full btn btn-primary">
                {currentStep < course.steps.length - 1 ? <>다음 단계<ChevronRight size={18} /></> : <>코스 완료<Trophy size={18} /></>}
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Congrats Modal */}
      <AnimatePresence>
        {showCongrats && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-5">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="card p-8 w-full max-w-sm text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e5f0ff] flex items-center justify-center mb-5">
                <Trophy size={32} className="text-[#3182f6]" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">축하합니다!</h2>
              <p className="text-slate-500 mb-6"><span className="font-semibold text-slate-700">{course.title}</span> 코스를 완료했어요!</p>
              
              <div className="flex justify-center gap-6 mb-6 p-4 bg-slate-50 rounded-xl">
                <div><p className="text-xl font-bold text-[#3182f6]">+50</p><p className="text-xs text-slate-400">XP</p></div>
                <div><p className="text-xl font-bold text-amber-500">+1</p><p className="text-xs text-slate-400">배지</p></div>
              </div>
              
              <div className="space-y-2">
                <Link href="/courses"><button className="w-full btn btn-primary">다른 코스 보기</button></Link>
                <Link href="/"><button className="w-full btn btn-secondary">홈으로</button></Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step Nav */}
      <div className="fixed bottom-20 left-0 right-0 px-5">
        <div className="max-w-lg mx-auto flex gap-1.5 p-2 bg-white rounded-full shadow-lg border border-slate-100">
          {course.steps.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(idx)}
              className={`flex-1 h-1.5 rounded-full ${
                idx === currentStep ? 'bg-[#3182f6]' : completedSteps.includes(step.id) ? 'bg-emerald-400' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
