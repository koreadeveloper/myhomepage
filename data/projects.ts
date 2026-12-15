// 프로젝트 목록 — 이 파일 하나에서 관리합니다.
// 메인에는 featuredRank 1~6인 대표 프로젝트만 노출합니다.
// /projects 에는 대표 프로젝트를 먼저 보여주고, 나머지는 '그 밖의 프로젝트'로 이어서 보여줍니다.
// 배열 순서는 GitHub 저장소의 내용량 순입니다 (코드 파일 수 + 문서 파일 수 + README 천 자 단위, 2026-12-15 기준).
// 새 프로젝트 추가 시: 기존 항목은 유지하고 featuredRank만 조정하세요.
export type CtaKind = 'service' | 'demo' | 'github';

export interface Project {
  id: string;
  title: string;
  oneLiner: string;
  category: string;
  primaryUrl: string;
  ctaKind: CtaKind;
  image: string;
  imageAlt: string;
  credit?: string;
  featuredRank?: number;
  demoNote?: string;
}

export const ctaLabels: Record<CtaKind, string> = {
  service: '서비스 체험',
  demo: '데모 체험',
  github: 'GitHub에서 보기',
};

export const projects: Project[] = [
  {
    id: 'wekid',
    title: '위키드 직업 탐험',
    oneLiner: '아이와 어른이 흥미와 일의 기준을 살펴보는 진로 탐색 서비스',
    category: '팀 프로젝트',
    primaryUrl: 'https://wekid-black.vercel.app/',
    ctaKind: 'service',
    image: '/projects/wekid.webp',
    imageAlt: '위키드 직업 탐험의 시작 화면 — "나는 일에서 무엇이 중요할까요?"라는 질문과 가치 카드들',
    credit: '팀 프로젝트',
    featuredRank: 1,
  },
  {
    id: 'link15',
    title: 'Link15',
    oneLiner: '학생에게 필요한 도움을 15분 대화로 연결하는 경험을 살펴보는 데모',
    category: '시연용 데모',
    primaryUrl: 'https://saitgak.vercel.app/',
    ctaKind: 'demo',
    image: '/projects/link15.webp',
    imageAlt: 'Link15 홈 화면 — 도움 요청 입력창과 지금 만날 수 있는 사람 목록',
    demoNote: '시연용 데모입니다',
    featuredRank: 2,
  },
  {
    id: 'sejong-aerial',
    title: 'SEJONG AERIAL',
    oneLiner: '실제 지도 데이터를 바탕으로 세종대 캠퍼스를 3D로 탐험하는 웹 경험',
    category: '3D 웹',
    primaryUrl: 'https://sejong-aerial.vercel.app/',
    ctaKind: 'service',
    image: '/projects/sejong-aerial.webp',
    imageAlt: 'SEJONG AERIAL 시작 화면 — 세종대 캠퍼스의 3D 지도와 항공 루트 안내 카드',
    featuredRank: 3,
  },
  {
    id: 'contestforge',
    title: 'ContestForge AI',
    oneLiner: '공모전 자료를 제출 초안과 점검 패키지로 정리하는 로컬 도구',
    category: '로컬 도구',
    primaryUrl: 'https://github.com/koreadeveloper/Contestforge',
    ctaKind: 'github',
    image: '/projects/contestforge.webp',
    imageAlt: 'ContestForge AI 작업 공간 — 파일 업로드와 에이전트 실행 단계가 보이는 화면',
    featuredRank: 4,
  },
  {
    id: 'sia-mail',
    title: 'Sia Mail',
    oneLiner: '회원가입 없이 바로 만들어 1시간 동안 쓰는 임시 이메일 서비스',
    category: '임시 메일',
    primaryUrl: 'https://mail.sia.kr/',
    ctaKind: 'service',
    image: '/projects/sia-mail.webp',
    imageAlt: 'Sia Mail 시작 화면 — 원하는 아이디를 입력해 @sia.kr 임시 메일을 만드는 입력창',
    featuredRank: 5,
  },
  {
    id: 'v-core',
    title: 'V-Core',
    oneLiner: 'YouTube 영상을 요약하고 블로그·SNS용 글로 정리하는 AI 영상 분석 도구',
    category: 'AI 영상 분석',
    primaryUrl: 'https://v-core-rose.vercel.app/',
    ctaKind: 'demo',
    image: '/projects/v-core.webp',
    imageAlt: 'V-Core 홈 화면 — YouTube URL 입력창과 분석 시작 버튼',
  },
  {
    id: 'ziprec',
    title: 'ziprec',
    oneLiner: '잊어버린 ZIP·7z·RAR 압축 파일 비밀번호를 내 컴퓨터에서 복구하는 C 도구',
    category: '로컬 도구',
    primaryUrl: 'https://github.com/koreadeveloper/ziprec',
    ctaKind: 'github',
    image: '/projects/ziprec.webp',
    imageAlt: 'ziprec 소개 이미지 — 지퍼와 자물쇠 아이콘, ZIP·7z·RAR 지원 문구',
  },
  {
    id: 'orzu-gallery',
    title: 'ORZU Gallery',
    oneLiner: '코드를 만들고 공유하며 다시 편집하는 협업 갤러리',
    category: '협업 갤러리',
    primaryUrl: 'https://orzu-gallery.vercel.app/',
    ctaKind: 'service',
    image: '/projects/orzu-gallery.webp',
    imageAlt: 'ORZU Gallery 화면 — 일차별 탭과 선반 위에 놓인 작품 카드',
  },
  {
    id: 'photobooth',
    title: '뚝딱 포토부스',
    oneLiner: '복장을 골라 AI 네컷과 키링 사진을 찍고 바로 인화하는 라즈베리파이 포토부스',
    category: '행사 포토부스',
    primaryUrl: 'https://github.com/koreadeveloper/Ddukddak_Photobooth',
    ctaKind: 'github',
    image: '/projects/photobooth.webp',
    imageAlt: '뚝딱 포토부스 결과물 — 네 가지 복장의 네컷 인화물과 아크릴 사진 키링',
    featuredRank: 6,
  },
  {
    id: 'ai-top-100',
    title: 'AI TOP 100 · 2026',
    oneLiner: '대회 예선에서 인터뷰부터 카카오톡 상담 에이전트 구현까지 정리한 참여 기록',
    category: '대회 기록',
    primaryUrl: 'https://github.com/koreadeveloper/ai-top-100-2026-archive',
    ctaKind: 'github',
    image: '/projects/ai-top-100.webp',
    imageAlt: 'AI TOP 100 참여 기록 표지 — 인터뷰 인물 10명, 질문 223개, 지식 문서 28개',
  },
  {
    id: 'manda',
    title: 'Manda AI',
    oneLiner: '목표 하나를 만다라트의 64개 실행 계획으로 나눠 주는 AI 도구',
    category: '목표 계획',
    primaryUrl: 'https://manda.sia.kr/',
    ctaKind: 'service',
    image: '/projects/manda.webp',
    imageAlt: 'Manda AI 화면 — 진행률 카드와 9×9 만다라트 그리드',
  },
  {
    id: 'copy-unbound',
    title: 'Copy Unbound',
    oneLiner: '웹페이지의 일반 텍스트 선택·복사를 돕는 Chrome 확장 프로그램',
    category: 'Chrome 확장',
    primaryUrl: 'https://github.com/koreadeveloper/Copy-Unbound',
    ctaKind: 'github',
    image: '/projects/copy-unbound.webp',
    imageAlt: 'Copy Unbound 배너 — "Select freely. Copy normally." 문구와 선택된 텍스트 일러스트',
  },
];

export const featuredProjects = projects
  .filter((p) => p.featuredRank !== undefined)
  .sort((a, b) => (a.featuredRank ?? 0) - (b.featuredRank ?? 0));

export const otherProjects = projects.filter((p) => p.featuredRank === undefined);
