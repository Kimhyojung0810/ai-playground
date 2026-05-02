export interface TrendItem {
  id: string;
  rank: number;
  title: string;
  titleKo: string;
  description: string;
  source: 'github' | 'huggingface' | 'arxiv' | 'news';
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  stars?: number;
  downloads?: number;
  isNew: boolean;
  hasDemo: boolean;
  tags: string[];
  publishedAt: string;
}

export interface ExperienceCard {
  id: string;
  title: string;
  description: string;
  type: 'text-to-text' | 'text-to-image' | 'image-to-text' | 'audio';
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  creator: {
    name: string;
    initials: string;
    verified: boolean;
  };
  usageCount: number;
  rating: number;
  tags: string[];
  placeholder?: string;
  exampleInput?: string;
  exampleOutput?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: '1min' | '5min' | '4min';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  steps: CourseStep[];
  completedBy: number;
}

export interface CourseStep {
  id: string;
  type: 'read' | 'quiz' | 'experience';
  title: string;
  content?: string;
  experienceId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  totalExperiences: number;
  completedCourses: number;
  skills: Skill[];
  badges: Badge[];
  attendanceThisMonth: boolean[];
  familyMembers?: FamilyMember[];
}

export interface Skill {
  name: string;
  level: number;
  maxLevel: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  earnedAt?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  initials: string;
  streak: number;
  level: number;
}

export const trendItems: TrendItem[] = [
  {
    id: '1',
    rank: 1,
    title: 'DeepSeek-R1',
    titleKo: '딥시크 R1',
    description: '오픈소스 추론 모델. GPT-4급 성능을 무료로 사용 가능.',
    source: 'github',
    category: 'LLM',
    difficulty: 'intermediate',
    stars: 45200,
    isNew: true,
    hasDemo: true,
    tags: ['LLM', '오픈소스', '추론'],
    publishedAt: '2026-05-02',
  },
  {
    id: '2',
    rank: 2,
    title: 'Flux 1.2 Pro',
    titleKo: '플럭스 1.2 프로',
    description: 'Black Forest Labs의 최신 이미지 생성 모델.',
    source: 'huggingface',
    category: '이미지 생성',
    difficulty: 'beginner',
    downloads: 128000,
    isNew: true,
    hasDemo: true,
    tags: ['이미지', '생성AI'],
    publishedAt: '2026-05-01',
  },
  {
    id: '3',
    rank: 3,
    title: 'Claude 4 Opus',
    titleKo: '클로드 4 오퍼스',
    description: 'Anthropic의 최신 모델. 코딩, 분석, 창작 최고 수준.',
    source: 'news',
    category: 'LLM',
    difficulty: 'beginner',
    isNew: false,
    hasDemo: true,
    tags: ['LLM', '추론', '코딩'],
    publishedAt: '2026-04-30',
  },
  {
    id: '4',
    rank: 4,
    title: 'Whisper v4',
    titleKo: '위스퍼 v4',
    description: 'OpenAI 음성 인식. 한국어 인식률 99% 돌파.',
    source: 'arxiv',
    category: '음성',
    difficulty: 'intermediate',
    isNew: true,
    hasDemo: true,
    tags: ['음성', 'STT'],
    publishedAt: '2026-05-02',
  },
  {
    id: '5',
    rank: 5,
    title: 'Sora 2.0',
    titleKo: '소라 2.0',
    description: 'AI 영상 제작 새 시대. 최대 3분 고품질 영상 생성.',
    source: 'news',
    category: '영상 생성',
    difficulty: 'intermediate',
    isNew: true,
    hasDemo: false,
    tags: ['영상', '생성AI'],
    publishedAt: '2026-05-01',
  },
];

export const experienceCards: ExperienceCard[] = [
  {
    id: 'exp-1',
    title: '블로그 글 자동 작성',
    description: 'SEO 최적화된 블로그 글을 자동으로 작성합니다.',
    type: 'text-to-text',
    category: '글쓰기',
    difficulty: 'beginner',
    creator: { name: '정민호', initials: 'MH', verified: true },
    usageCount: 15420,
    rating: 4.8,
    tags: ['블로그', 'SEO', '콘텐츠'],
    placeholder: '블로그 주제를 입력하세요',
    exampleInput: '초보자를 위한 주식 투자 가이드',
    exampleOutput: '# 초보자를 위한 주식 투자 완벽 가이드\n\n주식 투자를 처음 시작하시나요?...',
  },
  {
    id: 'exp-2',
    title: 'AI 프로필 사진',
    description: '프로페셔널한 프로필 사진을 AI로 생성합니다.',
    type: 'text-to-image',
    category: '이미지',
    difficulty: 'beginner',
    creator: { name: '김예진', initials: 'YJ', verified: true },
    usageCount: 28930,
    rating: 4.9,
    tags: ['프로필', '이미지'],
    placeholder: '원하는 프로필 스타일을 설명하세요',
    exampleInput: '전문적이고 따뜻한 비즈니스 프로필',
  },
  {
    id: 'exp-3',
    title: '비즈니스 영어 번역',
    description: '한글을 비즈니스 영어로 자연스럽게 번역합니다.',
    type: 'text-to-text',
    category: '번역',
    difficulty: 'beginner',
    creator: { name: '이수민', initials: 'SM', verified: false },
    usageCount: 9840,
    rating: 4.7,
    tags: ['번역', '영어', '비즈니스'],
    placeholder: '번역할 한글을 입력하세요',
    exampleInput: '다음 미팅 일정을 조율하고 싶습니다.',
    exampleOutput: 'I would like to coordinate the schedule for our next meeting...',
  },
  {
    id: 'exp-4',
    title: '코드 리뷰 AI',
    description: 'Python, JavaScript 코드를 분석하고 개선점을 제안합니다.',
    type: 'text-to-text',
    category: '개발',
    difficulty: 'intermediate',
    creator: { name: '박준영', initials: 'JY', verified: true },
    usageCount: 7230,
    rating: 4.6,
    tags: ['코딩', '리뷰'],
    placeholder: '리뷰받고 싶은 코드를 붙여넣으세요',
  },
  {
    id: 'exp-5',
    title: '감성 이미지 생성',
    description: '인스타그램 감성의 이미지를 생성합니다.',
    type: 'text-to-image',
    category: '이미지',
    difficulty: 'beginner',
    creator: { name: '최서연', initials: 'SY', verified: false },
    usageCount: 34210,
    rating: 4.8,
    tags: ['인스타', '감성'],
    placeholder: '원하는 분위기와 장면을 설명하세요',
    exampleInput: '카페에서 라떼아트, 따뜻한 오후 햇살',
  },
  {
    id: 'exp-6',
    title: '회의록 AI 요약',
    description: '긴 회의록을 핵심만 정리. 액션 아이템 자동 추출.',
    type: 'text-to-text',
    category: '업무',
    difficulty: 'beginner',
    creator: { name: '강민수', initials: 'MS', verified: true },
    usageCount: 12450,
    rating: 4.7,
    tags: ['회의록', '요약'],
    placeholder: '회의 내용을 붙여넣으세요',
  },
];

export const courses: Course[] = [
  {
    id: 'course-1',
    title: 'AI 이메일 10배 빠르게',
    description: '바쁜 직장인을 위한 AI 이메일 작성법',
    duration: '1min',
    difficulty: 'beginner',
    category: '업무 효율',
    completedBy: 15420,
    steps: [
      { id: 's1', type: 'read', title: 'AI 메일이란?', content: 'AI를 활용하면 메일 작성 시간을 90% 줄일 수 있습니다.' },
      { id: 's2', type: 'experience', title: '직접 해보기', experienceId: 'exp-3' },
    ],
  },
  {
    id: 'course-2',
    title: '프롬프트 엔지니어링',
    description: '원하는 답을 얻는 질문법 마스터',
    duration: '5min',
    difficulty: 'intermediate',
    category: '프롬프트',
    completedBy: 8930,
    steps: [
      { id: 's1', type: 'read', title: '좋은 프롬프트란?', content: '명확하고 구체적인 지시가 좋은 결과를 만듭니다.' },
      { id: 's2', type: 'quiz', title: '이해도 체크' },
      { id: 's3', type: 'experience', title: '실습', experienceId: 'exp-1' },
      { id: 's4', type: 'read', title: '고급 기법', content: '역할 부여, 예시 제공, 단계별 사고 요청...' },
    ],
  },
  {
    id: 'course-3',
    title: 'AI 이미지 생성 기초',
    description: '상상을 현실로! 이미지 생성 첫걸음',
    duration: '4min',
    difficulty: 'beginner',
    category: '이미지',
    completedBy: 21340,
    steps: [
      { id: 's1', type: 'read', title: 'AI 이미지 생성이란?', content: '텍스트로 원하는 이미지를 만들 수 있습니다.' },
      { id: 's2', type: 'experience', title: '첫 이미지 만들기', experienceId: 'exp-2' },
      { id: 's3', type: 'read', title: '좋은 프롬프트 쓰기', content: '스타일, 조명, 구도를 명시하세요.' },
      { id: 's4', type: 'quiz', title: '이해도 체크' },
      { id: 's5', type: 'experience', title: '심화 실습', experienceId: 'exp-5' },
    ],
  },
  {
    id: 'course-4',
    title: '부모님께 AI 설명하기',
    description: '세대 간 AI 격차를 줄이는 대화법',
    duration: '5min',
    difficulty: 'beginner',
    category: '가족',
    completedBy: 5670,
    steps: [
      { id: 's1', type: 'read', title: 'AI 쉽게 설명하기', content: 'AI는 똑똑한 비서라고 생각하면 됩니다...' },
      { id: 's2', type: 'read', title: '부모님이 좋아할 AI', content: '건강 정보 검색, 레시피 추천, 사진 정리...' },
      { id: 's3', type: 'experience', title: '함께 해보기', experienceId: 'exp-1' },
    ],
  },
];

export const userProfile: UserProfile = {
  id: 'user-1',
  name: '김지원',
  initials: 'JW',
  level: 12,
  xp: 2450,
  xpToNextLevel: 3000,
  streak: 7,
  totalExperiences: 45,
  completedCourses: 8,
  skills: [
    { name: '프롬프트', level: 4, maxLevel: 5 },
    { name: '이미지 생성', level: 3, maxLevel: 5 },
    { name: '글쓰기', level: 4, maxLevel: 5 },
    { name: '코딩', level: 2, maxLevel: 5 },
    { name: '데이터 분석', level: 1, maxLevel: 5 },
  ],
  badges: [
    { id: 'b1', name: '7일 연속', description: '7일 연속 출석', earnedAt: '2026-05-01' },
    { id: 'b2', name: '이미지 마스터', description: '이미지 생성 50회', earnedAt: '2026-04-28' },
    { id: 'b3', name: '코스 완주', description: '5개 코스 완료', earnedAt: '2026-04-25' },
    { id: 'b4', name: '얼리어답터', description: '초기 가입', earnedAt: '2026-04-01' },
  ],
  attendanceThisMonth: [
    true, true, false, true, true, true, true, true, false, false,
    true, true, true, false, true, true, true, true, true, false,
    true, true, true, true, true, true, true, true, true, true, false,
  ],
  familyMembers: [
    { id: 'f1', name: '박영자', relation: '어머니', initials: 'YJ', streak: 3, level: 4 },
    { id: 'f2', name: '김민준', relation: '아버지', initials: 'MJ', streak: 1, level: 2 },
  ],
};

export const sourceLabels: Record<string, string> = {
  github: 'GitHub',
  huggingface: 'HuggingFace',
  arxiv: 'arXiv',
  news: 'News',
};

export const difficultyLabels: Record<string, string> = {
  beginner: '입문',
  intermediate: '중급',
  advanced: '고급',
};

export const durationLabels: Record<string, { label: string; minutes: number }> = {
  '1min': { label: '1분', minutes: 1 },
  '5min': { label: '5분', minutes: 5 },
  '4min': { label: '4분', minutes: 4 },
};
