'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Upload, Image, MessageSquare, Mic, Code, Eye, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const experienceTypes = [
  { id: 'text-to-text', label: '텍스트 생성', icon: MessageSquare, description: 'LLM 기반' },
  { id: 'text-to-image', label: '이미지 생성', icon: Image, description: '이미지 AI' },
  { id: 'audio', label: '음성', icon: Mic, description: '음성 인식/합성' },
  { id: 'code', label: '코드', icon: Code, description: '코드 생성' },
];

const categories = ['글쓰기', '이미지', '번역', '개발', '업무', '교육', '기타'];

export default function UploadPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [formData, setFormData] = useState({
    type: '', title: '', description: '', category: '', difficulty: '', placeholder: '', systemPrompt: '', tags: '',
  });

  const handleSubmit = async () => {
    setIsUploading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUploading(false);
    setUploadComplete(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <header className="sticky top-0 bg-white z-40 px-5 py-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <button onClick={() => step > 1 ? setStep(step - 1) : router.back()} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <h1 className="font-bold text-slate-900">체험 만들기</h1>
          <div className="w-10" />
        </div>
        <div className="flex gap-2 mt-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex-1 h-1 rounded-full ${s <= step ? 'bg-[#3182f6]' : 'bg-slate-200'}`} />
          ))}
        </div>
      </header>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.section key="step1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="px-5 py-5">
            <h2 className="text-xl font-bold text-slate-900 mb-1">유형 선택</h2>
            <p className="text-slate-500 text-sm mb-5">AI 체험의 유형을 선택하세요</p>
            <div className="space-y-3">
              {experienceTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button key={type.id} onClick={() => { setFormData({ ...formData, type: type.id }); setStep(2); }}
                    className={`w-full card p-4 flex items-center gap-4 text-left ${formData.type === type.id ? 'ring-2 ring-[#3182f6]' : ''}`}>
                    <div className="w-12 h-12 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
                      <Icon size={22} className="text-[#3182f6]" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{type.label}</p>
                      <p className="text-sm text-slate-500">{type.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.section>
        )}

        {step === 2 && (
          <motion.section key="step2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="px-5 py-5">
            <h2 className="text-xl font-bold text-slate-900 mb-5">체험 정보</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">제목</label>
                <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="예: 블로그 글 자동 작성" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">설명</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="체험 설명" rows={3} className="input resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">카테고리</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => setFormData({ ...formData, category: cat })}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium ${formData.category === cat ? 'bg-[#3182f6] text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">난이도</label>
                <div className="grid grid-cols-3 gap-2">
                  {['beginner', 'intermediate', 'advanced'].map((d) => (
                    <button key={d} onClick={() => setFormData({ ...formData, difficulty: d })}
                      className={`py-2.5 rounded-xl text-sm font-medium ${formData.difficulty === d ? 'bg-[#3182f6] text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {d === 'beginner' ? '입문' : d === 'intermediate' ? '중급' : '고급'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => setStep(3)} disabled={!formData.title || !formData.description || !formData.category || !formData.difficulty}
              className="w-full btn btn-primary mt-6 disabled:opacity-50">다음</button>
          </motion.section>
        )}

        {step === 3 && !uploadComplete && (
          <motion.section key="step3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="px-5 py-5">
            <h2 className="text-xl font-bold text-slate-900 mb-5">AI 설정</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">입력 플레이스홀더</label>
                <input type="text" value={formData.placeholder} onChange={(e) => setFormData({ ...formData, placeholder: e.target.value })} placeholder="예: 블로그 주제를 입력하세요" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">시스템 프롬프트</label>
                <textarea value={formData.systemPrompt} onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })} placeholder="AI 지시사항..." rows={5} className="input resize-none font-mono text-sm" />
              </div>
              <div className="card p-4 bg-[#e5f0ff] border-none">
                <div className="flex items-start gap-3">
                  <AlertCircle size={18} className="text-[#3182f6] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#3182f6] text-sm">자동 검수</p>
                    <p className="text-sm text-slate-600">업로드 후 AI가 안전성을 검수합니다.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button className="flex-1 btn btn-secondary"><Eye size={18} />미리보기</button>
              <button onClick={handleSubmit} disabled={!formData.systemPrompt || isUploading} className="flex-1 btn btn-primary disabled:opacity-50">
                {isUploading ? <><Loader2 size={18} className="animate-spin" />업로드 중...</> : <><Upload size={18} />업로드</>}
              </button>
            </div>
          </motion.section>
        )}

        {uploadComplete && (
          <motion.section key="complete" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 py-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 flex items-center justify-center mb-5">
              <CheckCircle size={32} className="text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">업로드 완료!</h2>
            <p className="text-slate-500 mb-6">AI 검수 후 1분 내 공개됩니다</p>
            <div className="card p-4 mb-6 text-left">
              <p className="text-sm text-slate-400">업로드된 체험</p>
              <p className="font-semibold text-slate-900">{formData.title}</p>
            </div>
            <div className="space-y-2">
              <button onClick={() => router.push('/experience')} className="w-full btn btn-primary">체험 목록 보기</button>
              <button onClick={() => { setStep(1); setUploadComplete(false); setFormData({ type: '', title: '', description: '', category: '', difficulty: '', placeholder: '', systemPrompt: '', tags: '' }); }} className="w-full btn btn-secondary">새 체험 만들기</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
