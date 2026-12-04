'use client';

import { useTranslation } from '@/app/providers';
import type { Project } from '@/data/projects';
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

function SprbArchitectureDiagram() {
  return (
    <div className="w-full max-w-4xl mt-6 p-4 sm:p-6 bg-void/60 border border-lilac/30 rounded-sm font-mono">
      <div className="text-[10px] text-ash uppercase tracking-widest mb-3 flex items-center justify-between border-b border-lilac/30 pb-2">
        <span>FIG 01 // 4-LAYER REFERENCE ARCHITECTURE</span>
        <span className="text-amethyst">137 TESTS PASS</span>
      </div>

      {/* Terminal Pipeline Summary */}
      <div className="text-xs text-bone bg-surface/40 border border-white/10 px-3 py-2 rounded-sm mb-4 overflow-x-auto whitespace-nowrap">
        <span className="text-amethyst">[ PRESENTATION ]</span>{' '}
        <span className="text-ash">-&gt;</span>{' '}
        <span className="text-bone">[ APPLICATION ]</span>{' '}
        <span className="text-ash">-&gt;</span>{' '}
        <span className="text-bone">[ PERSISTENCE ]</span>{' '}
        <span className="text-ash">-&gt;</span>{' '}
        <span className="text-amethyst">[ ANALYSIS ]</span>
      </div>

      <svg
        viewBox="0 0 460 270"
        className="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--color-lilac)" />
          </marker>
        </defs>

        {/* Layer 1: Presentation */}
        <rect
          x="20"
          y="10"
          width="420"
          height="42"
          rx="2"
          stroke="var(--color-lilac)"
          fill="var(--color-surface)"
          strokeWidth="1.5"
        />
        <text
          x="36"
          y="35"
          fill="var(--color-bone)"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          [ 01 // PRESENTATION ]
        </text>
        <text
          x="225"
          y="35"
          fill="var(--color-ash)"
          fontSize="10"
          fontFamily="monospace"
        >
          React · Map Coverage Visualizer
        </text>

        {/* Down Arrow 1 */}
        <line
          x1="230"
          y1="52"
          x2="230"
          y2="76"
          stroke="var(--color-lilac)"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />

        {/* Layer 2: Application */}
        <rect
          x="20"
          y="78"
          width="420"
          height="42"
          rx="2"
          stroke="var(--color-lilac)"
          fill="var(--color-surface)"
          strokeWidth="1.5"
        />
        <text
          x="36"
          y="103"
          fill="var(--color-bone)"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          [ 02 // APPLICATION ]
        </text>
        <text
          x="220"
          y="103"
          fill="var(--color-ash)"
          fontSize="10"
          fontFamily="monospace"
        >
          FastAPI · Commands & Telemetry API
        </text>

        {/* Down Arrow 2 */}
        <line
          x1="230"
          y1="120"
          x2="230"
          y2="144"
          stroke="var(--color-lilac)"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />

        {/* Layer 3: Persistence */}
        <rect
          x="20"
          y="146"
          width="420"
          height="42"
          rx="2"
          stroke="var(--color-lilac)"
          fill="var(--color-surface)"
          strokeWidth="1.5"
        />
        <text
          x="36"
          y="171"
          fill="var(--color-bone)"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          [ 03 // PERSISTENCE ]
        </text>
        <text
          x="225"
          y="171"
          fill="var(--color-ash)"
          fontSize="10"
          fontFamily="monospace"
        >
          PostgreSQL · State & Event Logs
        </text>

        {/* Down Arrow 3 */}
        <line
          x1="230"
          y1="188"
          x2="230"
          y2="212"
          stroke="var(--color-lilac)"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />

        {/* Layer 4: Analysis */}
        <rect
          x="20"
          y="214"
          width="420"
          height="42"
          rx="2"
          stroke="var(--color-lilac)"
          fill="var(--color-surface)"
          strokeWidth="1.5"
        />
        <text
          x="36"
          y="239"
          fill="var(--color-bone)"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          [ 04 // ANALYSIS ]
        </text>
        <text
          x="205"
          y="239"
          fill="var(--color-ash)"
          fontSize="10"
          fontFamily="monospace"
        >
          Apache Spark · Analytical Verification
        </text>
      </svg>
      <p className="text-[10px] font-mono text-ash/60 text-center mt-4">
        &gt; SYSTEM_ARCHITECTURE.MAP [137 NODES VALIDATED]
      </p>
    </div>
  );
}

function DossierSection({
  index,
  title,
  content,
  children,
  isLast,
}: {
  index: string;
  title: string;
  content: string;
  children?: React.ReactNode;
  isLast?: boolean;
}) {
  return (
    <article className="relative bg-surface/30 border border-lilac/30 p-6 sm:p-8 rounded-sm mb-6 backdrop-blur-md hover:border-amethyst/50 transition-colors duration-200">
      {/* Section Header */}
      <div className="flex justify-between items-center border-b border-lilac/50 pb-3 mb-4">
        <h2 className="text-amethyst font-bold font-mono text-sm sm:text-base tracking-wider uppercase">
          &gt; {index} · {title.toUpperCase()}
        </h2>
        <span className="text-ash/50 text-[10px] uppercase tracking-widest font-mono">
          SYS_SECTION
        </span>
      </div>

      {/* Readable Terminal Manual Block */}
      <div className="max-w-4xl text-justify font-mono text-sm sm:text-base leading-relaxed text-ash">
        <p className="whitespace-pre-line">
          {content}
          {isLast && (
            <span className="inline-block text-amethyst font-bold ml-1 animate-[blink_1s_ease-in-out_infinite]">
              _
            </span>
          )}
        </p>
        {children}
      </div>
    </article>
  );
}

export default function CaseStudy({ project }: { project: Project }) {
  const { t, locale } = useTranslation();
  const cs = project.caseStudy;
  if (!cs) return null;

  return (
    <div className="relative max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-8 overflow-hidden fade-up">
      {/* Background Dot Matrix Pattern (32px, subtle so modular boxes pop) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--color-bone) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top Navigation */}
      <Link
        href="/projects"
        className="text-ash hover:text-bone font-mono text-xs uppercase tracking-widest inline-flex items-center gap-2 transition-colors mb-2"
      >
        <span>←</span>
        <span>$ cd ../projects</span>
      </Link>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* PANEL 001 — HEADER (Terminal Path & Dossier Header)           */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative p-6 sm:p-10 lg:p-12 bg-surface/30 backdrop-blur-md border border-lilac/30 hover:border-amethyst/50 transition-colors duration-200 rounded-sm overflow-hidden font-mono">
        <CornerBrackets />

        {/* Top Header Row: Terminal File Path */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs tracking-[0.15em] uppercase font-mono pb-4 border-b border-lilac/50 mb-8">
          <span className="text-amethyst font-bold">
            C:\PROJECTS\{project.slug.toUpperCase()}&gt;
          </span>
          <span className="text-ash/60 text-[10px] tracking-[0.2em]">
            // SYS_FILE: DOSSIER
          </span>
        </div>

        {/* Metadata Row */}
        <div className="flex items-center gap-2 text-ash font-mono text-[11px] uppercase tracking-widest mb-4">
          <span>[{project.year}]</span>
          <span>·</span>
          <span>[{project.category.toUpperCase()}]</span>
          <span>·</span>
          <span
            className={
              project.status === 'active'
                ? 'text-emerald-400'
                : project.status === 'wip'
                ? 'text-lilac'
                : 'text-ash'
            }
          >
            ● {t.projects.status[project.status]}
          </span>
        </div>

        <h1 className="font-mono font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.0] tracking-tight text-bone drop-shadow-[0_0_15px_rgba(143,124,255,0.4)] my-6">
          {project.title}
        </h1>

        <hr className="border-white/10 max-w-xl my-6" />

        <p className="text-ash max-w-2xl font-mono text-sm sm:text-base leading-relaxed mb-6">
          {project.subtitle[locale]}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-xs font-mono text-ash/80 bg-void/50 border border-white/10 px-2.5 py-1 rounded-sm"
            >
              [ {s} ]
            </span>
          ))}
        </div>

        {/* Links */}
        {(project.links?.repo || project.links?.paper || project.links?.live) && (
          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10 text-xs font-mono">
            {project.links?.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 hover:border-amethyst px-3 py-1 rounded-sm text-xs font-mono text-ash hover:text-bone transition-colors inline-flex items-center gap-1.5"
              >
                [ GITHUB ] ↗
              </a>
            )}
            {project.links?.paper && (
              <a
                href={project.links.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 hover:border-amethyst px-3 py-1 rounded-sm text-xs font-mono text-ash hover:text-bone transition-colors inline-flex items-center gap-1.5"
              >
                [ PAPER ] ↗
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 hover:border-amethyst px-3 py-1 rounded-sm text-xs font-mono text-amethyst hover:text-amethyst/80 transition-colors inline-flex items-center gap-1.5"
              >
                [ LIVE ] ↗
              </a>
            )}
          </div>
        )}
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* CONTENT SECTIONS (Panels 002-008)                             */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="space-y-6">
        <DossierSection
          index="002"
          title={locale === 'pt' ? 'Resumo' : 'Abstract'}
          content={cs.abstract[locale]}
        />

        <DossierSection
          index="003"
          title={locale === 'pt' ? 'Contexto' : 'Context'}
          content={cs.context[locale]}
        />

        <DossierSection
          index="004"
          title={locale === 'pt' ? 'Abordagem' : 'Approach'}
          content={cs.approach[locale]}
        />

        <DossierSection
          index="005"
          title={locale === 'pt' ? 'Arquitetura' : 'Architecture'}
          content={cs.architecture[locale]}
        >
          {project.slug === 'sprb-bd' && <SprbArchitectureDiagram />}
        </DossierSection>

        <DossierSection
          index="006"
          title={locale === 'pt' ? 'Implementação' : 'Implementation'}
          content={cs.whatIBuilt[locale]}
        />

        <DossierSection
          index="007"
          title={locale === 'pt' ? 'Resultados' : 'Results'}
          content={cs.results[locale]}
        />

        <DossierSection
          index="008"
          title={locale === 'pt' ? 'Reflexão' : 'Reflection'}
          content={cs.reflection[locale]}
          isLast
        />
      </div>

      {/* Footer Nav */}
      <div className="pt-8 border-t border-white/10 flex items-center justify-between font-mono text-xs">
        <Link
          href="/projects"
          className="text-ash hover:text-bone transition-colors uppercase tracking-widest inline-flex items-center gap-2"
        >
          <span>←</span>
          <span>$ cd ../projects</span>
        </Link>
        <span className="text-ash/40 uppercase tracking-widest text-[10px]">
          END_OF_DOSSIER // {project.slug.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
