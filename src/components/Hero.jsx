import { Link } from 'react-router-dom'

export default function Hero({ isDark, companies, onCompanyClick }) {
  return (
    <div id="hero" className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start animate-fade-in">
      {/* Left: Text Content */}
      <div className="space-y-8 lg:pt-8">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wide transition-colors border" style={{
          backgroundColor: isDark ? 'rgba(34, 211, 238, 0.1)' : 'rgba(6, 182, 212, 0.1)',
          borderColor: isDark ? 'rgba(34, 211, 238, 0.3)' : 'rgba(6, 182, 212, 0.3)',
          color: isDark ? '#22d3ee' : '#0891b2'
        }}>
          <div className="relative">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#22d3ee' }}></div>
            <div className="absolute inset-0 w-1.5 h-1.5 rounded-full animate-ping opacity-75" style={{ backgroundColor: '#22d3ee' }}></div>
          </div>
          Open to opportunities
        </div>

        {/* Main Headline */}
        <div className="space-y-6">
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight transition-colors ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Hi, I'm Aditya<span className={`inline-block w-3 h-3 rounded-full ml-1 ${
              isDark ? 'bg-cyan-400' : 'bg-cyan-600'
            }`}></span>
          </h1>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight transition-colors ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}>
            I turn <span className={`transition-colors ${
              isDark ? 'text-purple-400' : 'text-purple-600'
            }`}>user problems</span> into simple, useful solutions.
          </h2>

          <p className={`text-lg leading-relaxed max-w-md pt-2 transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
         Product Manager with 7+ years of experience, building products that matter with empathy and engineering roots.       </p>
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
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 ${
              isDark
                ? 'bg-white text-slate-900 hover:bg-slate-100'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            Contact Me
          </a>
          <Link
            to="/thoughts"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 border ${
              isDark
                ? 'bg-purple-500/10 text-purple-300 border-purple-500/30 hover:bg-purple-500/20 hover:border-purple-500/50'
                : 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 hover:border-purple-300'
            }`}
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
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-blue-500/20 text-slate-400 hover:text-blue-400 border border-slate-700/50 hover:border-blue-500/30'
                : 'bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 border border-slate-200 hover:border-blue-300'
            }`}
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
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:adichanne.product@gmail.com"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-purple-500/20 text-slate-400 hover:text-purple-400 border border-slate-700/50 hover:border-purple-500/30'
                : 'bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 border border-slate-200 hover:border-purple-300'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>

          {/* Download Resume */}
          <button
            onClick={() => window.open('https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Portfolio/aditya-channe-resume.pdf', '_blank')}
            className={`relative px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-all hover:scale-105 overflow-hidden ${
              isDark
                ? 'bg-slate-800/50 text-slate-300 hover:text-white'
                : 'bg-white text-slate-700 hover:text-slate-900'
            }`}
            style={{
              background: isDark
                ? 'linear-gradient(90deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1), rgba(236, 72, 153, 0.1), rgba(139, 92, 246, 0.1))'
                : 'linear-gradient(90deg, rgba(139, 92, 246, 0.05), rgba(59, 130, 246, 0.05), rgba(236, 72, 153, 0.05), rgba(139, 92, 246, 0.05))',
              backgroundSize: '200% 100%',
              animation: 'gradient-shift 3s ease infinite',
              border: isDark
                ? '2px solid rgba(139, 92, 246, 0.3)'
                : '2px solid rgba(139, 92, 246, 0.2)',
              boxShadow: isDark
                ? '0 0 20px rgba(139, 92, 246, 0.3)'
                : '0 0 20px rgba(139, 92, 246, 0.2)'
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Resume</span>
          </button>
        </div>
      </div>

      {/* Right: Bento Grid */}
      <div className="grid grid-cols-2 gap-4 animate-fade-in-delay-1">
        {/* User-Centered Card */}
        <div className={`group rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.05] cursor-pointer hover:-translate-y-1 ${
          isDark
            ? 'bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20 hover:border-purple-400/40 hover:shadow-xl hover:shadow-purple-500/20'
            : 'bg-gradient-to-br from-purple-100 to-purple-50 border-purple-200/50 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-200/50'
        }`}>
          <div className="space-y-3">
            <svg className={`w-8 h-8 group-hover:scale-110 transition-transform duration-300 ${
              isDark ? 'text-purple-400' : 'text-purple-600'
            }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <div>
              <div className={`font-semibold text-sm transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>User-Centered</div>
              <div className={`text-xs transition-colors ${
                isDark ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-600 group-hover:text-slate-700'
              }`}>Listen, learn, iterate</div>
            </div>
          </div>
        </div>

        {/* Profile Photo Card */}
        <div className={`group rounded-3xl overflow-hidden border transition-all duration-300 hover:scale-[1.03] hover:-rotate-1 ${
          isDark
            ? 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600/70 hover:shadow-xl hover:shadow-purple-900/20'
            : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-300/40'
        }`}>
          <div className="aspect-square relative overflow-hidden">
            <img
              src="https://lvvzbnvuicvbqqukcxpg.supabase.co/storage/v1/object/public/portfolio_public/profile_picture.png"
              alt="Aditya"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Data-Driven Card */}
        <div className={`group rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.05] cursor-pointer hover:-translate-y-1 ${
          isDark
            ? 'bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20 hover:border-blue-400/40 hover:shadow-xl hover:shadow-blue-500/20'
            : 'bg-gradient-to-br from-blue-100 to-blue-50 border-blue-200/50 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-200/50'
        }`}>
          <div className="space-y-3">
            <svg className={`w-8 h-8 group-hover:scale-110 transition-transform duration-300 ${
              isDark ? 'text-blue-400' : 'text-blue-600'
            }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div>
              <div className={`font-semibold text-sm transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>Data-Driven</div>
              <div className={`text-xs transition-colors ${
                isDark ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-600 group-hover:text-slate-700'
              }`}>Metrics guide decisions</div>
            </div>
          </div>
        </div>

        {/* AI Card */}
        <div className={`group rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.05] cursor-pointer hover:-translate-y-1 ${
          isDark
            ? 'bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20 hover:border-green-400/40 hover:shadow-xl hover:shadow-green-500/20'
            : 'bg-gradient-to-br from-green-100 to-green-50 border-green-200/50 hover:border-green-300 hover:shadow-xl hover:shadow-green-200/50'
        }`}>
          <div className="space-y-3">
            <svg className={`w-8 h-8 group-hover:scale-110 transition-transform duration-300 ${
              isDark ? 'text-green-400' : 'text-green-600'
            }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <div className={`font-semibold text-sm transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>AI for Efficiency</div>
              <div className={`text-xs transition-colors ${
                isDark ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-600 group-hover:text-slate-700'
              }`}>Automate what matters</div>
            </div>
          </div>
        </div>

        {/* Experience Card */}
        <div className={`group col-span-2 rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.02] ${
          isDark
            ? 'bg-gradient-to-br from-pink-500/10 to-pink-600/5 border-pink-500/20 hover:border-pink-400/40 hover:shadow-xl hover:shadow-pink-500/20'
            : 'bg-gradient-to-br from-pink-100 to-pink-50 border-pink-200/50 hover:border-pink-300 hover:shadow-xl hover:shadow-pink-200/50'
        }`}>
          <div className="space-y-3">
            <div className={`text-xs font-medium uppercase tracking-wider transition-colors ${
              isDark ? 'text-pink-400' : 'text-pink-600'
            }`}>Worked with</div>
            <div className="flex flex-wrap gap-2">
              {companies && companies.map((company, index) => (
                <button
                  key={index}
                  onClick={() => onCompanyClick(company)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 cursor-pointer ${
                    isDark
                      ? 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white'
                      : 'bg-white/60 text-slate-700 hover:bg-white hover:text-slate-900'
                  }`}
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
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-blue-500/20 text-slate-400 hover:text-blue-400 border border-slate-700/50 hover:border-blue-500/30'
                : 'bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 border border-slate-200 hover:border-blue-300'
            }`}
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
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:adityachanne@gmail.com"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-purple-500/20 text-slate-400 hover:text-purple-400 border border-slate-700/50 hover:border-purple-500/30'
                : 'bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 border border-slate-200 hover:border-purple-300'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>

          {/* Download Resume */}
          <button
            onClick={() => window.open('https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Portfolio/aditya-channe-resume.pdf', '_blank')}
            className={`relative px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-all hover:scale-105 overflow-hidden ${
              isDark
                ? 'bg-slate-800/50 text-slate-300 hover:text-white'
                : 'bg-white text-slate-700 hover:text-slate-900'
            }`}
            style={{
              background: isDark
                ? 'linear-gradient(90deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1), rgba(236, 72, 153, 0.1), rgba(139, 92, 246, 0.1))'
                : 'linear-gradient(90deg, rgba(139, 92, 246, 0.05), rgba(59, 130, 246, 0.05), rgba(236, 72, 153, 0.05), rgba(139, 92, 246, 0.05))',
              backgroundSize: '200% 100%',
              animation: 'gradient-shift 3s ease infinite',
              border: isDark
                ? '2px solid rgba(139, 92, 246, 0.3)'
                : '2px solid rgba(139, 92, 246, 0.2)',
              boxShadow: isDark
                ? '0 0 20px rgba(139, 92, 246, 0.3)'
                : '0 0 20px rgba(139, 92, 246, 0.2)'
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
