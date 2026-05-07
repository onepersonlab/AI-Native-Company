import { useEffect, useRef, useState } from 'react';

/* ── Intersection Observer hook ── */
function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.15 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return { ref, seen };
}

/* ── Section wrapper ── */
function Section({ id, className = '', children }: { id?: string; className?: string; children: React.ReactNode }) {
  const { ref, seen } = useInView();
  return (
    <section id={id} ref={ref} className={`py-24 px-6 transition-all duration-700 ${seen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}>
      {children}
    </section>
  );
}

/* ── Main App ── */
export default function App() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      {/* ══════ HERO ══════ */}
      <header className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,255,136,0.06),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon/30 text-neon text-sm font-mono mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
            A Framework
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-up animate-delay-1" style={{ fontFamily: 'var(--font-display)' }}>
            What is an{' '}
            <span className="text-neon">AI-Native</span>
            <br />Company?
          </h1>
          <p className="text-lg md:text-xl text-white/50 mt-8 max-w-xl mx-auto animate-fade-up animate-delay-2" style={{ fontFamily: 'var(--font-body)' }}>
            Not a company that uses AI.<br />
            A company that <span className="text-white/80">cannot exist</span> without it.
          </p>
          <div className="mt-16 animate-fade-up animate-delay-3">
            <a href="#test" className="inline-flex items-center gap-2 px-8 py-4 bg-neon text-ink font-semibold rounded-xl hover:bg-neon-dim transition-all duration-300">
              The Litmus Test
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </a>
          </div>
        </div>
      </header>

      {/* ══════ THE LITMUS TEST ══════ */}
      <Section id="test" className="bg-ink-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            The Litmus <span className="text-neon">Test</span>
          </h2>
          <p className="text-center text-white/50 mb-16 max-w-xl mx-auto">
            One question separates AI-Native companies from everyone else.
          </p>

          <div className="bg-ink-700 border border-white/10 rounded-2xl p-8 md:p-12 text-center mb-16">
            <p className="text-neon text-lg font-mono mb-4">THE QUESTION</p>
            <p className="text-2xl md:text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
              "If you remove AI from this company,<br />
              <span className="text-neon">does the business still run?"</span>
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-8">
              <div className="flex-1 bg-ink/50 rounded-xl p-6 border border-white/5">
                <div className="text-5xl mb-3">🏢</div>
                <p className="text-lg font-semibold text-white/40 mb-1">Yes, it still runs</p>
                <p className="text-sm text-white/30">AI-Enabled Company</p>
              </div>
              <div className="flex-1 bg-neon/10 rounded-xl p-6 border border-neon/30">
                <div className="text-5xl mb-3">🧬</div>
                <p className="text-lg font-semibold text-neon mb-1">No, it collapses</p>
                <p className="text-sm text-white/50">AI-Native Company</p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-ink-700/50">
                  <th className="text-left px-6 py-4 text-white/50 font-medium">Dimension</th>
                  <th className="text-left px-6 py-4 text-white/40 font-medium">AI-Enabled</th>
                  <th className="text-left px-6 py-4 text-neon font-medium">AI-Native</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  ['AI\'s Role', 'Assistant tool', 'Core infrastructure'],
                  ['Who decides?', 'Human → consults AI', 'AI agent → human approves'],
                  ['How to scale', 'Hire more people', 'Deploy more agents'],
                  ['Org structure', 'Human managers', 'Agent orchestrators'],
                  ['Data flow', 'Batch reports', 'Real-time agent feeds'],
                  ['Failure mode', 'Fall back to manual', 'System halts entirely'],
                ].map(([dim, enabled, native]) => (
                  <tr key={dim} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-white/70 font-medium">{dim}</td>
                    <td className="px-6 py-4 text-white/40">{enabled}</td>
                    <td className="px-6 py-4 text-neon">{native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ══════ CORE MECHANISM ══════ */}
      <Section className="bg-ink">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            The Core <span className="text-neon">Mechanism</span>
          </h2>
          <p className="text-center text-white/50 mb-16 max-w-xl mx-auto">
            AI-Native isn't about replacing workers. It's about replacing <span className="text-white/70">management layers</span> with autonomous agents.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-ink-800 border border-white/10 rounded-2xl p-8">
              <p className="text-white/40 text-sm font-mono mb-4">TRADITIONAL COMPANY</p>
              <div className="space-y-3">
                {['People define process', 'Process orchestrates tools', 'Managers track & adjust', 'Scale = add management layers'].map((t, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/40 font-mono">{i + 1}</span>
                    <span className="text-white/50">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-neon/5 border border-neon/30 rounded-2xl p-8">
              <p className="text-neon/70 text-sm font-mono mb-4">AI-NATIVE COMPANY</p>
              <div className="space-y-3">
                {['Goal → Orchestrator Agent', 'Agents decompose & execute', 'Humans set intent, review outcomes', 'Scale = add agent specialization'].map((t, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-neon/20 flex items-center justify-center text-xs text-neon font-mono">{i + 1}</span>
                    <span className="text-white/70">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual diagram */}
          <div className="bg-ink-800 border border-white/10 rounded-2xl p-8 md:p-12 text-center">
            <p className="text-white/40 text-sm font-mono mb-8">THE ARCHITECTURAL SHIFT</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl">🎯</div>
                <span className="text-xs text-white/40">Goal</span>
              </div>
              <span className="text-neon text-2xl hidden md:block">→</span>
              <span className="text-neon text-2xl md:hidden">↓</span>
              <div className="flex flex-col items-center gap-2">
                <div className="w-24 h-24 rounded-full bg-neon/20 border-2 border-neon flex items-center justify-center text-3xl">🧠</div>
                <span className="text-xs text-neon font-mono">Agent Layer</span>
                <span className="text-xs text-white/30">(orchestrates)</span>
              </div>
              <span className="text-neon text-2xl hidden md:block">→</span>
              <span className="text-neon text-2xl md:hidden">↓</span>
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl">🔧</div>
                <span className="text-xs text-white/40">Tools & Data</span>
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink-700 border border-white/10">
                <span className="text-xs text-white/40">👤 Human: Set Intent + Review</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ══════ THE FLYWHEEL ══════ */}
      <Section className="bg-ink-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            The <span className="text-neon">Flywheel</span>
          </h2>
          <p className="text-center text-white/50 mb-16 max-w-xl mx-auto">
            Once running, an AI-Native company doesn't just grow — it <span className="text-white/70">accelerates</span>.
          </p>

          <div className="relative max-w-lg mx-auto">
            {/* Circular flywheel */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="flywheel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00FF88" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00FF88" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="95" fill="none" stroke="url(#flywheel)" strokeWidth="2" />
                <circle cx="100" cy="100" r="70" fill="none" stroke="#00FF88" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 4" />
                {/* Arrows */}
                {[0, 90, 180, 270].map((angle, i) => {
                  const rad = (angle - 90) * Math.PI / 180;
                  const x = 100 + 82 * Math.cos(rad);
                  const y = 100 + 82 * Math.sin(rad);
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="3" fill="#00FF88" />
                      <text x={100 + 97 * Math.cos(rad)} y={100 + 97 * Math.sin(rad)} textAnchor="middle" dominantBaseline="middle" fill="#00FF88" fontSize="6" fontFamily="monospace">→</text>
                    </g>
                  );
                })}
                {/* Center */}
                <circle cx="100" cy="100" r="30" fill="#0F0F0F" stroke="#00FF88" strokeWidth="2" />
                <text x="100" y="97" textAnchor="middle" fill="#00FF88" fontSize="8" fontWeight="bold" fontFamily="monospace">FLYWHEEL</text>
                <text x="100" y="108" textAnchor="middle" fill="#00FF88" fontSize="6" fontFamily="monospace" opacity="0.5">self-reinforcing</text>
              </svg>
            </div>
            {/* Labels */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-center">
              <span className="text-xs text-neon font-mono">Better</span><br />
              <span className="text-xs text-neon/60 font-mono">Decisions</span>
            </div>
            <div className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 text-right">
              <span className="text-xs text-neon font-mono">More</span><br />
              <span className="text-xs text-neon/60 font-mono">Data</span>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 text-center">
              <span className="text-xs text-neon font-mono">Smarter</span><br />
              <span className="text-xs text-neon/60 font-mono">Agents</span>
            </div>
            <div className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 text-left">
              <span className="text-xs text-neon font-mono">Faster</span><br />
              <span className="text-xs text-neon/60 font-mono">Execution</span>
            </div>
          </div>
        </div>
      </Section>

      {/* ══════ THE SPECTRUM ══════ */}
      <Section className="bg-ink">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            It's a <span className="text-neon">Spectrum</span>
          </h2>
          <p className="text-center text-white/50 mb-16 max-w-xl mx-auto">
            No company is born AI-Native. It's a progression.
          </p>

          <div className="space-y-6">
            {[
              { level: 0, label: 'AI-Unaware', desc: 'No AI used. Purely manual operations.', color: 'bg-white/5 border-white/10', text: 'text-white/30' },
              { level: 1, label: 'AI-Assisted', desc: 'Individuals use AI tools ad-hoc. ChatGPT for emails, Copilot for code.', color: 'bg-white/10 border-white/20', text: 'text-white/50' },
              { level: 2, label: 'AI-Integrated', desc: 'AI embedded in workflows. RAG pipelines, automated reports, internal chatbots.', color: 'bg-neon/5 border-neon/20', text: 'text-neon/70' },
              { level: 3, label: 'AI-Orchestrated', desc: 'Multi-agent systems manage core operations. Humans review, agents execute.', color: 'bg-neon/10 border-neon/40', text: 'text-neon' },
              { level: 4, label: 'AI-Native', desc: 'Company cannot function without AI. Agents are the operating system.', color: 'bg-neon/20 border-neon', text: 'text-neon font-bold' },
            ].map(({ level, label, desc, color, text }) => (
              <div key={level} className={`flex items-center gap-6 p-5 rounded-xl border ${color} transition-all`}>
                <div className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-sm shrink-0 ${color} ${text}`}>
                  L{level}
                </div>
                <div>
                  <p className={`font-semibold ${text}`}>{label}</p>
                  <p className="text-sm text-white/40 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════ SIGNALS ══════ */}
      <Section className="bg-ink-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            How to <span className="text-neon">Spot</span> One
          </h2>
          <p className="text-center text-white/50 mb-16 max-w-xl mx-auto">
            Observable signals that a company is AI-Native — not just AI-hype.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '🔌', title: 'API-First from Day One', desc: 'Every internal function is an API endpoint callable by AI agents. Not retrofitted — designed for it.' },
              { icon: '📊', title: 'Agent-Consumable Data', desc: 'All data is structured, real-time, and accessible to agents. Logs, metrics, decisions — agent-readable.' },
              { icon: '🔄', title: 'Autonomous Loops', desc: 'Core workflows run without human triggers. Monitoring → Decision → Action loops are agent-driven.' },
              { icon: '👤', title: 'Small Headcount, Big Output', desc: 'Revenue-per-employee an order of magnitude higher than industry average. Agents multiply capacity.' },
              { icon: '🧪', title: 'Experimentation Velocity', desc: 'A/B tests, model swaps, prompt iterations happen in minutes — not sprint cycles.' },
              { icon: '📉', title: 'Cost Structure is Compute-Heavy', desc: 'Largest operational expense is inference compute, not salaries. COGS = tokens + GPU hours.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-ink-700/50 border border-white/10 rounded-xl p-6 hover:border-neon/30 transition-all">
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════ FOOTER ══════ */}
      <footer className="py-16 px-6 border-t border-white/10 text-center">
        <p className="text-white/30 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
          A framework by{' '}
          <a href="https://onepersonlab.com" target="_blank" rel="noopener noreferrer" className="text-neon hover:underline">
            OnePersonLab
          </a>
          {' '}· {new Date().getFullYear()}
        </p>
        <p className="text-white/20 text-xs mt-3">
          Everyone is a scientist. Every scientist is a team.
        </p>
      </footer>
    </div>
  );
}
