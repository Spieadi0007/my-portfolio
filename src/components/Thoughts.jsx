import { thoughts } from '../data/portfolio'

export default function Thoughts({ isDark }) {
  // Get the 4 most recent thoughts for a more compact layout
  const recentThoughts = thoughts.slice(0, 4)

  // Define different sizes for Lego-style layout (3-column grid)
  const cardSizes = [
    'md:col-span-2', // Large horizontal
    'md:col-span-1', // Small
    'md:col-span-1', // Small
    'md:col-span-2', // Large horizontal
  ]

  // Get relative time like "3 days ago"
  const getRelativeTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMs = now - date
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

    if (diffInDays === 0) return 'today'
    if (diffInDays === 1) return 'yesterday'
    if (diffInDays < 7) return `${diffInDays} days ago`
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
    if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`
    return `${Math.floor(diffInDays / 365)} years ago`
  }

  const colors = [
    { bg: 'from-purple-100 to-purple-50', border: 'border-purple-200/50', text: 'text-purple-900', textLight: 'text-purple-800/80', date: 'text-purple-700/70', hoverBg: 'hover:from-purple-200 hover:to-purple-100', shadow: 'hover:shadow-purple-200/50' },
    { bg: 'from-blue-100 to-blue-50', border: 'border-blue-200/50', text: 'text-blue-900', textLight: 'text-blue-800/80', date: 'text-blue-700/70', hoverBg: 'hover:from-blue-200 hover:to-blue-100', shadow: 'hover:shadow-blue-200/50' },
    { bg: 'from-green-100 to-green-50', border: 'border-green-200/50', text: 'text-green-900', textLight: 'text-green-800/80', date: 'text-green-700/70', hoverBg: 'hover:from-green-200 hover:to-green-100', shadow: 'hover:shadow-green-200/50' },
    { bg: 'from-orange-100 to-orange-50', border: 'border-orange-200/50', text: 'text-orange-900', textLight: 'text-orange-800/80', date: 'text-orange-700/70', hoverBg: 'hover:from-orange-200 hover:to-orange-100', shadow: 'hover:shadow-orange-200/50' },
    { bg: 'from-pink-100 to-pink-50', border: 'border-pink-200/50', text: 'text-pink-900', textLight: 'text-pink-800/80', date: 'text-pink-700/70', hoverBg: 'hover:from-pink-200 hover:to-pink-100', shadow: 'hover:shadow-pink-200/50' },
    { bg: 'from-indigo-100 to-indigo-50', border: 'border-indigo-200/50', text: 'text-indigo-900', textLight: 'text-indigo-800/80', date: 'text-indigo-700/70', hoverBg: 'hover:from-indigo-200 hover:to-indigo-100', shadow: 'hover:shadow-indigo-200/50' }
  ]

  const darkColors = [
    { bg: 'from-purple-500/10 to-purple-600/5', border: 'border-purple-500/20', text: 'text-purple-200', textLight: 'text-purple-300/80', date: 'text-purple-400/70', hoverBg: 'hover:from-purple-500/15 hover:to-purple-600/10', shadow: 'hover:shadow-purple-500/20' },
    { bg: 'from-blue-500/10 to-blue-600/5', border: 'border-blue-500/20', text: 'text-blue-200', textLight: 'text-blue-300/80', date: 'text-blue-400/70', hoverBg: 'hover:from-blue-500/15 hover:to-blue-600/10', shadow: 'hover:shadow-blue-500/20' },
    { bg: 'from-green-500/10 to-green-600/5', border: 'border-green-500/20', text: 'text-green-200', textLight: 'text-green-300/80', date: 'text-green-400/70', hoverBg: 'hover:from-green-500/15 hover:to-green-600/10', shadow: 'hover:shadow-green-500/20' },
    { bg: 'from-orange-500/10 to-orange-600/5', border: 'border-orange-500/20', text: 'text-orange-200', textLight: 'text-orange-300/80', date: 'text-orange-400/70', hoverBg: 'hover:from-orange-500/15 hover:to-orange-600/10', shadow: 'hover:shadow-orange-500/20' },
    { bg: 'from-pink-500/10 to-pink-600/5', border: 'border-pink-500/20', text: 'text-pink-200', textLight: 'text-pink-300/80', date: 'text-pink-400/70', hoverBg: 'hover:from-pink-500/15 hover:to-pink-600/10', shadow: 'hover:shadow-pink-500/20' },
    { bg: 'from-indigo-500/10 to-indigo-600/5', border: 'border-indigo-500/20', text: 'text-indigo-200', textLight: 'text-indigo-300/80', date: 'text-indigo-400/70', hoverBg: 'hover:from-indigo-500/15 hover:to-indigo-600/10', shadow: 'hover:shadow-indigo-500/20' }
  ]

  return (
    <div id="thoughts" className="max-w-5xl mx-auto animate-fade-in-delay-3">
      {/* Introduction */}
      <div className="mb-8 text-center max-w-2xl mx-auto">
       
        <p className={`text-base md:text-lg leading-relaxed transition-colors ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}>
          Quick takes on what I am learning, what's working, and what's not. No fluff, just honest observations from building products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recentThoughts.map((thought, index) => {
          const colorScheme = isDark ? darkColors[index % darkColors.length] : colors[index % colors.length]
          const size = cardSizes[index % cardSizes.length]
          return (
            <div
              key={thought.id}
              className={`group rounded-2xl p-5 border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-default bg-gradient-to-br ${colorScheme.bg} ${colorScheme.border} ${colorScheme.hoverBg} ${colorScheme.shadow} ${size}`}
            >
              {/* Date and Category */}
              <div className="flex items-center justify-between mb-3">
                <div className={`text-xs font-medium ${colorScheme.date}`}>
                  {getRelativeTime(thought.date)}
                </div>
                {thought.category && (
                  <span className={`inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide border ${
                    isDark
                      ? 'bg-white/10 text-white/90 border-white/20'
                      : 'bg-white/80 text-slate-700 border-slate-300/50 shadow-sm'
                  }`}>
                    {thought.category}
                  </span>
                )}
              </div>

              {/* Title - main thought */}
              <p className={`text-sm font-semibold leading-snug mb-2 ${colorScheme.text}`}>
                {thought.title}
              </p>

              {/* Content - supporting detail */}
              {thought.content && (
                <p className={`text-xs leading-relaxed ${colorScheme.textLight}`}>
                  {thought.content}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {/* View More Button */}
      <div className="mt-6 text-center">
        <a
          href="/thoughts"
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 ${
            isDark
              ? 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 border border-purple-500/30'
              : 'bg-purple-100 hover:bg-purple-200 text-purple-700 hover:text-purple-900 border border-purple-200'
          }`}
        >
          View all thoughts
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  )
}
