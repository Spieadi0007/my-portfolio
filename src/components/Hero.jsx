import { Link } from 'react-router-dom'

export default function Hero({ companies, onCompanyClick }) {
  return (
    <div id="hero" className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start animate-fade-in">
      {/* Left: Text Content */}
      <div className="space-y-8 lg:pt-8">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wide transition-colors border" style={{
          backgroundColor: 'var(--accent-soft)',
          borderColor: 'var(--accent-line)',
          color: 'var(--accent)'
        }}>
          <div className="relative">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-vivid)' }}></div>
            <div className="absolute inset-0 w-1.5 h-1.5 rounded-full animate-ping opacity-75" style={{ backgroundColor: 'var(--accent-vivid)' }}></div>
          </div>
          Open to opportunities
        </div>

        {/* Main Headline */}
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight transition-colors text-fg">
            Hi, I'm Aditya<span className="inline-block w-3 h-3 rounded-full ml-1 bg-accent-vivid"></span>
          </h1>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight transition-colors text-fg-muted">
            I turn confusion into <span className="transition-colors text-accent">clarity</span>, and <span className="transition-colors text-accent">clarity</span> into outcomes.
          </h2>

          <p className="text-lg leading-relaxed max-w-md pt-2 transition-colors text-fg-muted">
            Engineer, then founder, now Product Manager. 8 years of asking why until I find who it hurts and what it costs, then cutting everything else.
          </p>
        </div>

        {/* CTA */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              })
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 bg-inverse text-inverse-fg hover:bg-accent-vivid hover:text-on-accent"
          >
            Contact Me
          </a>
          <Link
            to="/thoughts"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 border bg-transparent text-fg border-line-strong hover:border-accent-vivid hover:text-accent"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Read Thoughts
          </Link>
        </div>

        {/* Social Links - Mobile only */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/adi-channe/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-accent-soft text-fg-muted hover:text-accent border border-line hover:border-accent-line"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>

          {/* Medium */}
          <a
            href="https://medium.com/@adityachanne"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-accent-soft text-fg-muted hover:text-accent border border-line hover:border-accent-line"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:adichanne.product@gmail.com"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-accent-soft text-fg-muted hover:text-accent border border-line hover:border-accent-line"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>

          {/* Download Resume - Mobile */}
          <button
            onClick={() => window.open('https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Portfolio/aditya-channe-resume.pdf', '_blank')}
            className="px-3 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-all hover:scale-105 border bg-surface hover:bg-surface-2 text-fg-muted hover:text-fg border-line"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Resume</span>
          </button>
        </div>
      </div>

      {/* Right: Bento Grid */}
      <div className="grid grid-cols-2 gap-4 animate-fade-in-delay-1">
        {/* User-Centered Card */}
        <div className="group rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.05] cursor-pointer hover:-translate-y-1 bg-surface border-line hover:border-accent-line hover:shadow-xl hover:shadow-black/5">
          <div className="space-y-3">
            <svg className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <div>
              <div className="font-semibold text-sm transition-colors text-fg">User-Centered</div>
              <div className="text-xs transition-colors text-fg-muted group-hover:text-fg">Listen, learn, iterate</div>
            </div>
          </div>
        </div>

        {/* Profile Photo Card */}
        <div className="group rounded-3xl overflow-hidden border transition-all duration-300 hover:scale-[1.03] hover:-rotate-1 bg-surface border-line hover:border-accent-line hover:shadow-xl hover:shadow-black/5">
          <div className="aspect-square relative overflow-hidden">
            <img
              src="/aditya-portrait.jpg"
              alt="Aditya Channe"
              width="1000"
              height="1000"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Data-Driven Card */}
        <div className="group rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.05] cursor-pointer hover:-translate-y-1 bg-surface border-line hover:border-accent-line hover:shadow-xl hover:shadow-black/5">
          <div className="space-y-3">
            <svg className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div>
              <div className="font-semibold text-sm transition-colors text-fg">Data-Driven</div>
              <div className="text-xs transition-colors text-fg-muted group-hover:text-fg">Metrics guide decisions</div>
            </div>
          </div>
        </div>

        {/* AI Card */}
        <div className="group rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.05] cursor-pointer hover:-translate-y-1 bg-surface border-line hover:border-accent-line hover:shadow-xl hover:shadow-black/5">
          <div className="space-y-3">
            <svg className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <div className="font-semibold text-sm transition-colors text-fg">AI for Efficiency</div>
              <div className="text-xs transition-colors text-fg-muted group-hover:text-fg">Automate what matters</div>
            </div>
          </div>
        </div>

        {/* Experience Card */}
        <div className="group col-span-2 rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.02] bg-surface border-line hover:border-accent-line hover:shadow-xl hover:shadow-black/5">
          <div className="space-y-3">
            <div className="text-xs font-medium uppercase tracking-wider transition-colors text-accent">Worked with</div>
            <div className="flex flex-wrap gap-2">
              {companies && companies.map((company, index) => (
                <button
                  key={index}
                  onClick={() => onCompanyClick(company)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 cursor-pointer bg-surface/70 text-fg-muted hover:bg-surface hover:text-fg"
                >
                  {company.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Social Links - Desktop only */}
        <div className="hidden lg:flex col-span-2 items-center gap-3">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/adi-channe/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-accent-soft text-fg-muted hover:text-accent border border-line hover:border-accent-line"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>

          {/* Medium */}
          <a
            href="https://medium.com/@adityachanne"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-accent-soft text-fg-muted hover:text-accent border border-line hover:border-accent-line"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:adityachanne@gmail.com"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-accent-soft text-fg-muted hover:text-accent border border-line hover:border-accent-line"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>

          {/* Download Resume */}
          <button
            onClick={() => window.open('https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Portfolio/aditya-channe-resume.pdf', '_blank')}
            className="relative px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-all hover:scale-105 overflow-hidden bg-surface text-fg-muted hover:text-fg"
            style={{
              background: 'linear-gradient(90deg, var(--accent-soft), transparent, var(--accent-soft))',
              backgroundSize: '200% 100%',
              animation: 'gradient-shift 3s ease infinite',
              border: '2px solid var(--accent-line)',
              boxShadow: '0 0 20px var(--accent-soft)'
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Resume</span>
          </button>
        </div>
      </div>
    </div>
  )
}
