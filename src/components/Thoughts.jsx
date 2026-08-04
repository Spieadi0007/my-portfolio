import { thoughts } from '../data/portfolio'

export default function Thoughts() {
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

  return (
    <div id="thoughts" className="max-w-5xl mx-auto animate-fade-in-delay-3">
      {/* Introduction */}
      <div className="mb-8 text-center max-w-2xl mx-auto">
       
        <p className="text-base md:text-lg leading-relaxed transition-colors text-fg-muted">
          Quick takes on what I am learning, what's working, and what's not. No fluff, just honest observations from building products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recentThoughts.map((thought, index) => {
          const size = cardSizes[index % cardSizes.length]
          return (
            <div
              key={thought.id}
              className={`group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 cursor-default bg-surface border-line hover:border-accent-line ${size}`}
            >
              {/* Date and Category */}
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-medium tabular text-fg-subtle">
                  {getRelativeTime(thought.date)}
                </div>
                {thought.category && (
                  <span className="inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide border bg-surface/80 text-fg-muted border-line">
                    {thought.category}
                  </span>
                )}
              </div>

              {/* Title - main thought */}
              <p className="text-sm font-semibold leading-snug mb-2 text-fg">
                {thought.title}
              </p>

              {/* Content - supporting detail */}
              {thought.content && (
                <p className="text-xs leading-relaxed text-fg-muted">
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
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 bg-accent-soft hover:bg-accent-soft text-accent hover:text-accent-strong border border-accent-line"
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
