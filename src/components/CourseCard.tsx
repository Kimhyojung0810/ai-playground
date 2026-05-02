'use client';

import { motion } from 'framer-motion';
import { Clock, Users, ChevronRight, Zap, Target, Rocket } from 'lucide-react';
import Link from 'next/link';
import { Course, difficultyLabels, durationLabels } from '@/data/mockData';

interface CourseCardProps {
  course: Course;
  index: number;
}

const durationIcons = {
  '1min': Zap,
  '5min': Target,
  '4min': Rocket,
};

export default function CourseCard({ course, index }: CourseCardProps) {
  const duration = durationLabels[course.duration];
  const DurationIcon = durationIcons[course.duration];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <Link href={`/courses/${course.id}`} className="block">
        <div className="card p-5">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#e5f0ff] flex items-center justify-center">
              <DurationIcon size={22} className="text-[#3182f6]" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="badge badge-primary text-[10px]">{duration.label}</span>
                <span className="badge badge-level text-[10px]">{difficultyLabels[course.difficulty]}</span>
              </div>
              
              <h3 className="font-bold text-slate-900 mb-1">
                {course.title}
              </h3>
              
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>{course.steps.length}단계</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={12} />
                  <span>{(course.completedBy / 1000).toFixed(1)}k명 완료</span>
                </div>
              </div>
            </div>
            
            <ChevronRight size={20} className="flex-shrink-0 text-slate-300" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
