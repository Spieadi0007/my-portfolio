export default function Introduction({ isDark }) {
  return (
    <div id="introduction" className="max-w-4xl animate-fade-in-delay-2">
      <div className={`rounded-3xl p-8 md:p-10 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-500/20 hover:border-purple-500/40'
          : 'bg-gradient-to-br from-purple-50/50 to-blue-50/50 border-purple-200/30 hover:border-purple-300/50'
      }`}>
        <div className="space-y-6">
          {/* Quote/Hook */}
          <div className="flex items-start gap-3 md:gap-4">
            <div className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center ${
              isDark
                ? 'from-purple-500/20 to-blue-500/20'
                : 'from-purple-200 to-blue-200'
            }`}>
              <svg className={`w-5 h-5 md:w-6 md:h-6 ${
                isDark ? 'text-purple-400' : 'text-purple-600'
              }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-lg md:text-xl lg:text-2xl font-medium leading-relaxed transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                I believe great products start with <span className={`transition-colors ${
                  isDark ? 'text-purple-400' : 'text-purple-600'
                }`}>deep empathy.</span> Understanding what frustrates people and what they are trying to achieve.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 py-2">
            <div className={`h-px flex-1 transition-colors ${
              isDark ? 'bg-slate-700' : 'bg-slate-300'
            }`}></div>
            <span className="text-2xl">→</span>
            <div className={`h-px flex-1 transition-colors ${
              isDark ? 'bg-slate-700' : 'bg-slate-300'
            }`}></div>
          </div>

          {/* Main message */}
          <div className="space-y-4">
            <p className={`text-lg leading-relaxed transition-colors ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              Listening is just the beginning. Then I use <span className={`font-semibold transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>human first understanding</span> with <span className={`font-semibold transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>AI first execution</span> to create simple, meaningful products people love, tracked with clear analytics and accountable KPIs.
            </p>

            <p className={`text-lg leading-relaxed transition-colors ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
             I started as an engineer and grew into product management. I care deeply about why things matter and how they work. A mix that helps me lead products end-to-end.          </p>
          </div>

          {/* Key stats/highlights */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4">
            <div className={`text-center p-3 md:p-4 rounded-2xl transition-colors ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-800'
                : 'bg-white/60 hover:bg-white'
            }`}>
              <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
                isDark ? 'text-purple-400' : 'text-purple-600'
              }`}>7+</div>
              <div className={`text-[10px] md:text-xs font-medium leading-tight transition-colors ${
                isDark ? 'text-slate-500' : 'text-slate-600'
              }`}>Years<br />Experience</div>
            </div>
            <div className={`text-center p-3 md:p-4 rounded-2xl transition-colors ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-800'
                : 'bg-white/60 hover:bg-white'
            }`}>
              <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
                isDark ? 'text-blue-400' : 'text-blue-600'
              }`}>5</div>
              <div className={`text-[10px] md:text-xs font-medium leading-tight transition-colors ${
                isDark ? 'text-slate-500' : 'text-slate-600'
              }`}>Companies</div>
            </div>
            <div className={`text-center p-3 md:p-4 rounded-2xl transition-colors ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-800'
                : 'bg-white/60 hover:bg-white'
            }`}>
              <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
                isDark ? 'text-pink-400' : 'text-pink-600'
              }`}>∞</div>
              <div className={`text-[10px] md:text-xs font-medium leading-tight transition-colors ${
                isDark ? 'text-slate-500' : 'text-slate-600'
              }`}>Impact</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
