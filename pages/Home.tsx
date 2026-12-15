
import AuroraBackdrop from './AuroraBackdrop';
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Github, Gamepad2, BarChart3, PenLine } from 'lucide-react';
import { site } from '../data/site';
import { featuredProjects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

const Home: React.FC = () => {
   const location = useLocation();

   // /#projects 진입 시 카드 영역으로 스크롤
   useEffect(() => {
      if (location.hash === '#projects') {
         document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
   }, [location.hash]);

   return (
      <div className="gallery-home min-h-screen bg-paper dark:bg-night">
         {/* ── 히어로 ── */}
         <section className="gallery-hero">
            <AuroraBackdrop />
            <h1>작은 실험이,<br/>쓸 수 있는 서비스가 되도록.</h1>
            <p>아이디어를 만들고, 연결하고, 꾸준히 발전시키는<br/>sia.kr의 프로젝트 갤러리입니다.</p>
            <Link className="gallery-count" to="/projects"><strong>{featuredProjects.length}</strong> 대표 프로젝트 <ArrowRight size={15}/></Link>
         </section>

         {/* ── 프로젝트 6개 ── */}
         <section id="projects" className="scroll-mt-28 max-w-6xl mx-auto px-6 pb-16">
            <h2 className="sr-only">대표 프로젝트</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
               {featuredProjects.map((project, i) => (
                  <ProjectCard key={project.id} project={project} className={`reveal reveal-${Math.min(i + 1, 6)}`} />
               ))}
            </div>

            {/* 전체 목록 CTA */}
            <div className="reveal flex justify-center mt-12">
               <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand text-white text-sm font-bold shadow-[0_8px_24px_rgba(104,70,255,0.35)] hover:shadow-[0_12px_32px_rgba(104,70,255,0.45)] hover:-translate-y-0.5 transition-all"
               >
                  모든 프로젝트 보기 <ArrowRight size={16} />
               </Link>
            </div>
         </section>

         {/* ── 푸터 ── */}
         <footer className="border-t border-slate-100 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
               <span className="text-xs text-muted dark:text-slate-500">© 2026 {site.name}</span>
               <div className="flex items-center gap-5">
                  <a
                     href={site.github}
                     target="_blank"
                     rel="noreferrer"
                     aria-label="GitHub 프로필 (새 탭에서 열기)"
                     className="inline-flex items-center gap-1.5 text-xs font-bold text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white transition-colors"
                  >
                     <Github size={14} /> GitHub
                  </a>
                  <Link
                     to="/gamezone"
                     className="inline-flex items-center gap-1.5 text-xs font-bold text-muted dark:text-slate-400 hover:text-brand transition-colors"
                  >
                     <Gamepad2 size={14} /> 게임존
                  </Link>
                  <Link
                     to="/stats"
                     className="inline-flex items-center gap-1.5 text-xs font-bold text-muted dark:text-slate-400 hover:text-brand transition-colors"
                  >
                     <BarChart3 size={14} /> 통계
                  </Link>
                  <Link
                     to="/guestbook"
                     className="inline-flex items-center gap-1.5 text-xs font-bold text-muted dark:text-slate-400 hover:text-brand transition-colors"
                  >
                     <PenLine size={14} /> 방명록
                  </Link>
               </div>
            </div>
         </footer>
      </div>
   );
};

export default Home;
