export default function Approach({ isDark }) {
  const approaches = [
    {
      number: "01",
      title: "Human-First Discovery",
      subtitle: "Start with empathy",
      description: "I sit with users, listen to their stories, and learn what really gets in their way. No assumptions, no shortcuts. Every great product begins by understanding context, emotions, and motivations. Listening builds trust. trust reveals real problems.",
      icon: "chat",
      colors: isDark
        ? { bg: 'from-purple-500/10 to-purple-600/5', border: 'border-purple-500/20', text: 'text-purple-300', number: 'text-purple-400', shadow: 'hover:shadow-purple-500/20' }
        : { bg: 'from-purple-100 to-purple-50', border: 'border-purple-200/50', text: 'text-purple-700', number: 'text-purple-600', shadow: 'hover:shadow-purple-200/50' }
    },
    {
      number: "02",
      title: "AI-Driven Execution",
      subtitle: "Ship with intelligence",
      description: "then I turn those insights into simple things we can ship. We define the “why,” use data (and AI where it helps), cut the noise, and move from idea → MVP → iteration.",
      icon: "lightning",
      colors: isDark
        ? { bg: 'from-blue-500/10 to-blue-600/5', border: 'border-blue-500/20', text: 'text-blue-300', number: 'text-blue-400', shadow: 'hover:shadow-blue-500/20' }
        : { bg: 'from-blue-100 to-blue-50', border: 'border-blue-200/50', text: 'text-blue-700', number: 'text-blue-600', shadow: 'hover:shadow-blue-200/50' }
    },
    {
      number: "03",
      title: "Measure & Iterate",
      subtitle: "Know what works",
      description: "I always measure what's working and what's not. Adoption, engagement, retention, then keep what works and fix what does not. Small loops, fast learning, better product every time.",
      icon: "chart",
      colors: isDark
        ? { bg: 'from-green-500/10 to-green-600/5', border: 'border-green-500/20', text: 'text-green-300', number: 'text-green-400', shadow: 'hover:shadow-green-500/20' }
        : { bg: 'from-green-100 to-green-50', border: 'border-green-200/50', text: 'text-green-700', number: 'text-green-600', shadow: 'hover:shadow-green-200/50' }
    }
  ]

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'chat':
        return <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      case 'lightning':
        return <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      case 'chart':
        return <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      default:
        return null
    }
  }

  return (
    <div id="approach" className="space-y-6 max-w-5xl mx-auto animate-fade-in-delay-3">
      {/* Grid of approach cards */}
      <div className="grid md:grid-cols-3 gap-5">
        {approaches.map((approach, index) => (
          <div
            key={approach.number}
            className={`group relative rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.03] hover:shadow-xl cursor-default bg-gradient-to-br ${approach.colors.bg} ${approach.colors.border} ${approach.colors.shadow}`}
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            {/* Large number in background */}
            <div className={`absolute top-4 right-4 text-6xl font-black opacity-10 ${approach.colors.number}`}>
              {approach.number}
            </div>

            {/* Icon */}
            <div className="relative mb-4">
              <svg className={`w-10 h-10 ${approach.colors.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {getIcon(approach.icon)}
              </svg>
            </div>

            {/* Content */}
            <div className="relative space-y-3">
              <div>
                <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${approach.colors.number}`}>
                  {approach.subtitle}
                </div>
                <h3 className={`text-xl font-bold transition-colors ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  {approach.title}
                </h3>
              </div>

              <p className={`text-sm leading-relaxed transition-colors ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                {approach.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Summary card */}
      <div className={`mt-4 p-6 rounded-2xl border transition-all hover:scale-[1.01] ${
        isDark
          ? 'bg-gradient-to-r from-pink-500/5 to-purple-500/5 border-pink-500/20'
          : 'bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200/30'
      }`}>
        <div className="flex items-start gap-4">
          <div className={`flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center ${
            isDark
              ? 'from-pink-500/20 to-purple-500/20'
              : 'from-pink-200 to-purple-200'
          }`}>
            <svg className={`w-6 h-6 ${
              isDark ? 'text-pink-400' : 'text-pink-600'
            }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className={`text-lg font-bold mb-2 transition-colors ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>End-to-End Ownership</h3>
            <p className={`text-sm leading-relaxed transition-colors ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              From first sketch to live release, I stay close to the work and the <span className={`font-semibold transition-colors ${
                isDark ? 'text-slate-300' : 'text-slate-800'
              }`}>people—aligning goals, unblocking teams</span> and shipping what matters.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
