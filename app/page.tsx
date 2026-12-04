'use client';

import { useTranslation } from '@/app/providers';
import { mainTechStack, otherTechStack } from '@/data/tech-stack';
import { projects } from '@/data/projects';
import { TerminalLog } from '@/app/components/terminal-log';
import Link from 'next/link';

function CornerBrackets() {
  return (
    <>
      <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amethyst/50 pointer-events-none" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-amethyst/50 pointer-events-none" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-amethyst/50 pointer-events-none" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amethyst/50 pointer-events-none" />
    </>
  );
}

function CommitGrid() {
  return (
    <div className="flex gap-[3px] h-8 items-end opacity-40 pointer-events-none absolute bottom-4 right-4">
      {[0, 1, 2].map((col) => (
        <div key={col} className="flex flex-col gap-[3px]">
          {[0, 1, 2, 3, 4, 5, 6].map((row) => {
            const isActive = (col + row) % 3 === 0;
            const isMedium = (col + row) % 2 === 0;
            return (
              <div
                key={row}
                className={`w-[6px] h-[6px] rounded-[1px] ${isActive ? 'bg-amethyst' : isMedium ? 'bg-amethyst/50' : 'bg-white/5'
                  }`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const { t, locale } = useTranslation();
  const previewProjects = projects.slice(0, 4);
  const allTechs = [...mainTechStack, ...otherTechStack];

  return (
    <div className="relative max-w-[1800px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-8 overflow-hidden">
      {/* Background Dot Matrix Pattern (32px, tactical radar screen feel) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--color-bone) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* PANEL 001 — HERO (12-Column HUD Split: Title + Diagnostics)   */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative flex flex-col justify-between p-6 sm:p-10 lg:p-12 bg-surface/60 backdrop-blur-md border border-white/10 shadow-[inset_0_0_20px_rgba(143,124,255,0.05)] hover:border-amethyst/50 hover:shadow-[0_0_30px_rgba(143,124,255,0.15)] transition-colors duration-200 rounded-sm overflow-hidden fade-up">
        <CornerBrackets />

        {/* Hero Telemetry: Vertical text on left edge (Cockpit HUD feel) */}
        <div
          className="hidden lg:flex flex-col absolute left-4 top-1/2 -translate-y-1/2 text-[9px] font-mono text-ash/40 uppercase tracking-[0.3em] gap-6 pointer-events-none z-10"
          style={{ writingMode: 'vertical-rl' }}
        >
          <span>SYS_INIT: OK</span>
          <span>MEM_ALLOC: 4.2GB</span>
          <span>NET_UPLINK: SECURE</span>
          <span>CPU_LOAD: 12%</span>
        </div>

        {/* Radar Circle SVG behind the text (HUD upgrade) */}
        <svg
          className="absolute w-[600px] h-[600px] pointer-events-none opacity-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          viewBox="0 0 200 200"
          fill="none"
          stroke="var(--color-amethyst)"
        >
          <circle cx="100" cy="100" r="90" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="60" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="30" strokeWidth="0.5" />
          <line x1="100" y1="0" x2="100" y2="200" strokeWidth="0.5" />
          <line x1="0" y1="100" x2="200" y2="100" strokeWidth="0.5" />
        </svg>

        {/* Subtle radial glow behind the hero right side */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute -right-20 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-amethyst/15 blur-3xl pointer-events-none"
        />

        {/* Top Row: Panel ID & Status Line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[10px] tracking-[0.2em] uppercase font-mono pb-4 border-b border-white/10 relative z-10 gap-3">
          <span className="text-ash">001 // HOME</span>
          <div className="flex items-center gap-2 text-ash">
            {/* Primary Accent Pulse Dot */}
            <span className="flex h-2 w-2 rounded-full bg-amethyst animate-pulse" />
            <span>{t.home.status}</span>
            <span className="inline-block w-1.5 h-2.5 bg-amethyst animate-[blink_1s_step-end_infinite]" />
            <span className="text-ash/60 text-[9px] font-mono">[coffee]</span>
            <span className="text-ash/60 text-[9px] font-mono">·</span>
            <span className="text-ash/60 text-[9px] font-mono">[00:00:00]</span>
          </div>
        </div>

        {/* Center 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-8 lg:py-12 relative z-10">
          {/* Left Column (lg:col-span-7): H1, Role & CTAs */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl 2xl:text-8xl font-bold leading-[0.95] tracking-tight text-bone drop-shadow-[0_0_15px_rgba(143,124,255,0.4)]">
              {(() => {
                const words = t.home.title.split(' ');
                const last = words.pop();
                return (
                  <>
                    {words.join(' ')}{' '}
                    <span className="text-amethyst drop-shadow-[0_0_20px_rgba(143,124,255,0.8)]">
                      {last}
                    </span>
                  </>
                );
              })()}
            </h1>

            <hr className="border-white/10 max-w-xl" />

            <p className="text-ash text-base sm:text-lg leading-relaxed max-w-2xl">
              {t.home.role}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* ONE amethyst moment for Panel 001 */}
              <Link
                href="/projects"
                className="text-sm font-bold px-5 py-2.5 bg-amethyst text-[#09080F] rounded-sm hover:opacity-90 transition-opacity"
              >
                {t.home.cta} →
              </Link>
              <Link
                href="/services"
                className="text-sm font-medium px-5 py-2.5 border border-ash/30 text-ash rounded-sm hover:border-bone hover:text-bone transition-colors"
              >
                {t.home.contact}
              </Link>
            </div>
          </div>

          {/* Right Column (lg:col-span-5): System Diagnostics Mini-Panel */}
          <div className="lg:col-span-5">
            <div className="bg-surface/30 border border-amethyst/30 p-6 rounded-sm space-y-5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase font-mono pb-3 border-b border-white/10">
                <span className="text-amethyst font-bold">SYS_DIAGNOSTICS</span>
                <span className="text-ash">NODE // RM-01</span>
              </div>

              {/* Telemetry Stats Grid */}
              <div className="grid grid-cols-3 gap-3 font-mono">
                <div className="p-3 bg-void/40 border border-white/10 rounded-sm">
                  <div className="text-[9px] text-ash tracking-widest uppercase">CPU_LOAD</div>
                  <div className="text-sm sm:text-base font-bold text-bone mt-1">12.4%</div>
                </div>
                <div className="p-3 bg-void/40 border border-white/10 rounded-sm">
                  <div className="text-[9px] text-ash tracking-widest uppercase">MEMORY</div>
                  <div className="text-sm sm:text-base font-bold text-bone mt-1">4.2GB</div>
                </div>
                <div className="p-3 bg-void/40 border border-white/10 rounded-sm">
                  <div className="text-[9px] text-ash tracking-widest uppercase">UPTIME</div>
                  <div className="text-sm sm:text-base font-bold text-bone mt-1">14d 02h</div>
                </div>
              </div>

              {/* System Load bar (dynamic pulse animation) */}
              <div className="flex items-center justify-between gap-3 text-[10px] font-mono text-ash py-2 border-y border-white/10">
                <span>SYS.LOAD</span>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[65%] h-full bg-amethyst animate-pulse"></div>
                </div>
                <span className="text-amethyst font-bold animate-pulse">65%</span>
              </div>

              {/* Dynamic Terminal Log */}
              <div>
                <div className="text-[9px] tracking-[0.2em] uppercase font-mono text-ash/70">
                  $ tail -f /var/log/activity.log
                </div>
                <TerminalLog />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Location & Coordinates */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-white/10 relative z-10 text-ash text-xs font-mono tracking-wider">
          <span>{t.home.location}</span>
          <span className="text-[10px] text-ash/60 uppercase tracking-[0.2em]">
            LAT -23.22° // LON -45.90°
          </span>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* HUD DASHBOARD BENTO GRID                                      */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* PANEL 002 (col-span-12 md:col-span-8) — STACK */}
        <article className="relative md:col-span-8 p-6 bg-surface/60 backdrop-blur-md border border-white/10 shadow-[inset_0_0_20px_rgba(143,124,255,0.05)] hover:border-amethyst/50 hover:shadow-[0_0_30px_rgba(143,124,255,0.15)] transition-colors duration-200 rounded-sm flex flex-col justify-between overflow-hidden">
          <CornerBrackets />
          <CommitGrid />
          <div>
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase font-mono pb-3 border-b border-white/10">
              {/* ONE amethyst moment for Panel 002 */}
              <span className="text-amethyst font-bold">002</span>
              <span className="text-ash">$ tech-stack --list</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-4 relative z-10">
              {allTechs.map((tech) => (
                <div
                  key={tech.name}
                  className="px-2.5 py-1.5 bg-void/50 border border-white/10 rounded-sm text-bone font-mono text-[11px] flex items-center justify-between hover:border-amethyst transition-colors"
                >
                  <span>{tech.name}</span>
                  <span className="text-ash/40 text-[9px]">//</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* PANEL 003 (col-span-12 md:col-span-4) — SYSTEM STATUS (NOW) */}
        <article className="relative md:col-span-4 p-6 bg-surface/60 backdrop-blur-md border border-white/10 shadow-[inset_0_0_20px_rgba(143,124,255,0.05)] hover:border-amethyst/50 hover:shadow-[0_0_30px_rgba(143,124,255,0.15)] transition-colors duration-200 rounded-sm flex flex-col justify-between overflow-hidden">
          <CommitGrid />
          <div>
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase font-mono pb-3 border-b border-white/10">
              <span className="text-ash">003</span>
              <span className="text-ash">SYS_STATUS // ONLINE</span>
            </div>

            <ul className="pt-4 space-y-3 font-mono text-xs relative z-10">
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-ash">Education</span>
                <span className="text-bone">FATEC (2024–2026)</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-ash">Research</span>
                <span className="text-bone">PNT · ITA</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-ash">Location</span>
                <span className="text-bone">Caçapava, SP</span>
              </li>
              <li className="flex items-center gap-2 pt-1 text-[11px] text-ash">
                {/* ONE amethyst moment for Panel 003 */}
                <span className="flex h-2 w-2 rounded-full bg-amethyst animate-pulse" />
                <span>All telemetry pipelines nominal</span>
              </li>
            </ul>
          </div>
        </article>


        {/* PANEL 004 (col-span-12 md:col-span-7) — RECENT MISSIONS */}
        <article className="relative md:col-span-7 p-6 bg-surface/60 backdrop-blur-md border border-white/10 shadow-[inset_0_0_20px_rgba(143,124,255,0.05)] hover:border-amethyst/50 hover:shadow-[0_0_30px_rgba(143,124,255,0.15)] transition-colors duration-200 rounded-sm flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase font-mono pb-3 border-b border-white/10">
              <span className="text-ash">004</span>
              <Link href="/projects" className="text-ash hover:text-bone transition-colors">
                $ ls projects/ →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 relative z-10">
              {previewProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={p.hasCaseStudy ? `/projects/${p.slug}` : '/projects'}
                  className="p-3 bg-void/40 border border-white/10 hover:border-amethyst/50 rounded-sm transition-colors flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-ash">
                    <span className="text-amethyst/70">{p.year}</span>
                    <span className="uppercase">{p.category}</span>
                  </div>
                  <div className="text-sm font-bold text-bone group-hover:text-amethyst transition-colors mt-1.5">
                    {p.title}
                  </div>
                  <p className="text-[11px] text-ash/80 font-mono line-clamp-1 mt-1">
                    {p.subtitle[locale]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* PANEL 005 (col-span-12 md:col-span-5) — CONTACT */}
        <article className="relative md:col-span-5 p-6 bg-surface/60 backdrop-blur-md border border-white/10 shadow-[inset_0_0_20px_rgba(143,124,255,0.05)] hover:border-amethyst/50 hover:shadow-[0_0_30px_rgba(143,124,255,0.15)] transition-colors duration-200 rounded-sm flex flex-col justify-between overflow-hidden">
          <CornerBrackets />
          <CommitGrid />
          <div>
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase font-mono pb-3 border-b border-white/10">
              <span className="text-ash">005</span>
              <span className="text-ash">$ contact --send</span>
            </div>

            <div className="pt-4 space-y-4 relative z-10">
              <p className="text-bone text-sm leading-relaxed">
                Open to collaborations, research, and freelance.
              </p>
              <div className="space-y-1.5 pt-1">
                {/* ONE amethyst moment for Panel 005 */}
                <a
                  href="mailto:raphaelabm.dev@gmail.com"
                  className="inline-block text-xs font-bold px-4 py-2 bg-amethyst text-[#09080F] rounded-sm hover:opacity-90 transition-opacity font-mono"
                >
                  {t.work.emailCta} →
                </a>
                <p className="text-[10px] text-ash font-mono">{t.work.emailNote}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
