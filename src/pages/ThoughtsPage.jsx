import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import ThemeToggle from '../components/ThemeToggle'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { thoughts } from '../data/portfolio'

export default function ThoughtsPage() {
  const [isDark, setIsDark] = useTheme()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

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

  // Get unique categories
  const categories = ['all', ...new Set(thoughts.map(t => t.category).filter(Boolean))]

  // Filter thoughts by category and search
  const filteredThoughts = thoughts.filter(thought => {
    const matchesCategory = selectedCategory === 'all' || thought.category === selectedCategory
    const matchesSearch = searchQuery === '' ||
      thought.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thought.content?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Check if thought is the latest
  const isLatest = (thought) => thought.id === 1

  return (
    <div className="min-h-screen transition-colors duration-500 bg-canvas">
      <div className="relative overflow-hidden">
        {/* Subtle background */}
        <div className="absolute inset-0 transition-opacity duration-500 bg-canvas"></div>

        {/* Theme Toggle Button */}
        <ThemeToggle isDark={isDark} setIsDark={setIsDark} />

        {/* Navigation Menu */}
        <Navigation isDark={isDark} />

        {/* Content */}
        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 bg-surface hover:bg-surface-2 text-fg-muted hover:text-fg border border-line"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 transition-colors text-fg">
              Thoughts
            </h1>
            <p className="text-lg transition-colors text-fg-muted">
          Quick takes on what I am learning, what's working, and what's not. No fluff, just honest observations from building products.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-6 animate-fade-in-delay-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search thoughts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-2xl text-sm transition-all focus:outline-none focus:ring-2 bg-surface border border-line text-fg placeholder-fg-subtle focus:ring-accent-vivid/40 focus:border-accent-line"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-fg-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-8 animate-fade-in-delay-1">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wide transition-all hover:scale-105 ${
                    selectedCategory === category
                      ? 'bg-accent-vivid text-on-accent border-2 border-accent-vivid shadow-lg shadow-black/5'
                      : 'bg-surface text-fg-muted border border-line hover:border-accent-line hover:text-fg'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            {filteredThoughts.length === 0 && (
              <p className="text-center mt-8 text-sm text-fg-subtle">
                No thoughts found. Try adjusting your filters.
              </p>
            )}
          </div>

          {/* All Thoughts */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-delay-2">
            {filteredThoughts.map((thought, index) => {
              // Create a Lego-style layout with varying sizes
              const cardSizes = [
                'lg:col-span-2', // Large horizontal
                'lg:col-span-1', // Small
                'lg:col-span-1', // Small
                'lg:col-span-1', // Small
                'lg:col-span-2', // Large horizontal
                'lg:col-span-1', // Small
              ]
              const size = cardSizes[index % cardSizes.length]
              return (
                <div
                  key={thought.id}
                  className={`group rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 cursor-default bg-surface border-line hover:border-accent-line ${size} ${
                    isLatest(thought) ? 'ring-2 ring-offset-2 ring-offset-transparent ' + ('ring-accent-vivid/40') : ''
                  }`}
                >
                  {/* Latest Tea Badge */}
                  {isLatest(thought) && (
                    <div className="mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider bg-accent-soft text-accent border border-accent-line">
                        ☕ Latest Tea
                      </span>
                    </div>
                  )}

                  {/* Date and Category */}
                  <div className="flex items-center justify-between mb-4">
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
                  <p className="text-base font-semibold leading-relaxed mb-3 text-fg">
                    {thought.title}
                  </p>

                  {/* Content - supporting detail */}
                  {thought.content && (
                    <p className="text-sm leading-relaxed text-fg-muted">
                      {thought.content}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}
