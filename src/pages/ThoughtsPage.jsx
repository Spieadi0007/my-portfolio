import { useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { thoughts } from '../data/portfolio'

export default function ThoughtsPage() {
  const [isDark, setIsDark] = useState(false)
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
    <div className={`min-h-screen transition-colors duration-500 ${
      isDark
        ? 'bg-slate-900'
        : 'bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50'
    }`}>
      <div className="relative overflow-hidden">
        {/* Subtle background */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 opacity-100'
            : 'bg-gradient-to-b from-white/50 via-transparent to-white/30 opacity-100'
        }`}></div>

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
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                isDark
                  ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50'
                  : 'bg-white/50 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200/50 shadow-sm'
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 transition-colors ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Thoughts
            </h1>
            <p className={`text-lg transition-colors ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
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
                className={`w-full px-5 py-3 pl-12 rounded-2xl text-sm transition-all focus:outline-none focus:ring-2 ${
                  isDark
                    ? 'bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:ring-purple-500/50 focus:border-purple-500/50'
                    : 'bg-white/50 border border-slate-200/50 text-slate-900 placeholder-slate-400 focus:ring-purple-300/50 focus:border-purple-300 shadow-sm'
                }`}
              />
              <svg className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
                      ? isDark
                        ? 'bg-purple-500/30 text-purple-200 border-2 border-purple-400/50 shadow-lg shadow-purple-500/20'
                        : 'bg-purple-200 text-purple-900 border-2 border-purple-400/50 shadow-lg shadow-purple-200/50'
                      : isDark
                        ? 'bg-slate-800/30 text-slate-400 border border-slate-700/50 hover:bg-slate-800/50 hover:text-slate-300'
                        : 'bg-white/40 text-slate-600 border border-slate-200/50 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            {filteredThoughts.length === 0 && (
              <p className={`text-center mt-8 text-sm ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                No thoughts found. Try adjusting your filters.
              </p>
            )}
          </div>

          {/* All Thoughts */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-delay-2">
            {filteredThoughts.map((thought, index) => {
              const colorScheme = isDark ? darkColors[index % darkColors.length] : colors[index % colors.length]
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
                  className={`group rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-default bg-gradient-to-br ${colorScheme.bg} ${colorScheme.border} ${colorScheme.hoverBg} ${colorScheme.shadow} ${size} ${
                    isLatest(thought) ? 'ring-2 ring-offset-2 ring-offset-transparent ' + (isDark ? 'ring-purple-500/50' : 'ring-purple-400/50') : ''
                  }`}
                >
                  {/* Latest Tea Badge */}
                  {isLatest(thought) && (
                    <div className="mb-3">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider ${
                        isDark
                          ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-400/30'
                          : 'bg-gradient-to-r from-purple-200 to-pink-200 text-purple-900 border border-purple-400/50 shadow-sm'
                      }`}>
                        ☕ Latest Tea
                      </span>
                    </div>
                  )}

                  {/* Date and Category */}
                  <div className="flex items-center justify-between mb-4">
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
                  <p className={`text-base font-semibold leading-relaxed mb-3 ${colorScheme.text}`}>
                    {thought.title}
                  </p>

                  {/* Content - supporting detail */}
                  {thought.content && (
                    <p className={`text-sm leading-relaxed ${colorScheme.textLight}`}>
                      {thought.content}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <Footer isDark={isDark} />
      </div>
    </div>
  )
}
