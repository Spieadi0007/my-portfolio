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
            Product manager with 7+ years in product and an engineering start I focus on listening to people and build around what matters.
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
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 ${
              isDark
                ? 'bg-white text-slate-900 hover:bg-slate-100'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            Contact Me
          </a>
          <a
            href="#thoughts"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('thoughts')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              })
            }}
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
          </a>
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
      </div>
    </div>
  )
}
