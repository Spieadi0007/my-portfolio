export default function Introduction() {
  return (
    <div id="introduction" className="max-w-4xl animate-fade-in-delay-2">
      <div className="rounded-3xl p-8 md:p-10 border transition-all bg-surface border-line hover:border-accent-line">
        <div className="space-y-6">
          {/* Quote/Hook */}
          <div className="flex items-start gap-3 md:gap-4">
            <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center from-accent-vivid/25 to-accent-vivid/10">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-lg md:text-xl lg:text-2xl font-medium leading-relaxed transition-colors text-fg">
                I start with people. What they do, what slows them down, and <span className="transition-colors text-accent">what they’ve stopped complaining about.</span>
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 py-2">
            <div className="h-px flex-1 transition-colors bg-line-strong"></div>
            <span className="text-2xl">→</span>
            <div className="h-px flex-1 transition-colors bg-line-strong"></div>
          </div>

          {/* Main message */}
          <div className="space-y-4">
            <p className="text-lg leading-relaxed transition-colors text-fg-muted">
              <span className="font-semibold transition-colors text-fg">Every request is a translation of something else.</span> Someone asks for a dashboard when what they want is to stop being surprised on Monday morning. So I keep asking why, usually three questions past the point where it gets uncomfortable, until the real problem shows up.
            </p>

            <p className="text-lg leading-relaxed transition-colors text-fg-muted">
              I’ve been the engineer who built it, the founder who had to sell it, and the PM who had to choose. That mix is why I can usually tell the difference between <span className="font-semibold transition-colors text-fg">hard</span> and <span className="font-semibold transition-colors text-fg">nobody’s tried yet</span>.
            </p>
          </div>

          {/* Key stats/highlights */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4">
            <div className="text-center p-3 md:p-4 rounded-2xl transition-colors bg-surface/70 hover:bg-surface">
              <div className="text-2xl md:text-3xl font-bold mb-1 tabular transition-colors text-accent">8+</div>
              <div className="text-[10px] md:text-xs font-medium leading-tight transition-colors text-fg-muted">Years<br />Experience</div>
            </div>
            <div className="text-center p-3 md:p-4 rounded-2xl transition-colors bg-surface/70 hover:bg-surface">
              <div className="text-2xl md:text-3xl font-bold mb-1 transition-colors text-accent">5</div>
              <div className="text-[10px] md:text-xs font-medium leading-tight transition-colors text-fg-muted">Companies</div>
            </div>
            <div className="text-center p-3 md:p-4 rounded-2xl transition-colors bg-surface/70 hover:bg-surface">
              <div className="text-2xl md:text-3xl font-bold mb-1 transition-colors text-accent">∞</div>
              <div className="text-[10px] md:text-xs font-medium leading-tight transition-colors text-fg-muted">Impact</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
