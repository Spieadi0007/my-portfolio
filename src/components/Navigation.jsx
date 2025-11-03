import { useState } from 'react'

export default function Navigation({ isDark, setIsDark }) {
  const [isOpen, setIsOpen] = useState(false)

  const sections = [
    { id: 'hero', label: 'Home', icon: 'home' },
    { id: 'introduction', label: 'About', icon: 'user' },
    { id: 'approach', label: 'Approach', icon: 'lightbulb' },
    { id: 'thoughts', label: 'Thoughts', icon: 'brain' },
    { id: 'testimonials', label: 'Testimonials', icon: 'star' },
    { id: 'timeline', label: 'Journey', icon: 'clock' },
    { id: 'contact', label: 'Contact', icon: 'mail' }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: sectionId === 'hero' ? 'start' : 'center'
      })
      setIsOpen(false)
    }
  }

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'home':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        )
      case 'user':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        )
      case 'lightbulb':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        )
      case 'star':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        )
      case 'clock':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'brain':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )
      case 'mail':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
      case 'sun':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>
          </svg>
        )
      case 'moon':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Menu Items */}
      {isOpen && (
        <div className={`mb-3 space-y-2 animate-fade-in ${
          isDark ? '' : ''
        }`}>
          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsDark(!isDark)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 w-full ${
              isDark
                ? 'bg-slate-800/95 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/50 backdrop-blur-sm'
                : 'bg-white/95 hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200/50 shadow-lg backdrop-blur-sm'
            }`}
            style={{
              animationDelay: '0ms'
            }}
          >
            {isDark ? getIcon('sun') : getIcon('moon')}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 w-full ${
                isDark
                  ? 'bg-slate-800/95 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/50 backdrop-blur-sm'
                  : 'bg-white/95 hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200/50 shadow-lg backdrop-blur-sm'
              }`}
              style={{
                animationDelay: `${(index + 1) * 50}ms`
              }}
            >
              {getIcon(section.icon)}
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group relative p-4 rounded-full transition-all duration-300 ${
          isDark
            ? 'bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50'
            : 'bg-white/50 hover:bg-white/80 border border-slate-200/50 shadow-lg'
        } backdrop-blur-sm hover:scale-110`}
        aria-label="Navigation menu"
      >
        <div className="relative w-6 h-6">
          {/* Menu icon */}
          <svg
            className={`absolute inset-0 w-6 h-6 transition-all duration-500 ease-in-out ${
              isOpen
                ? 'opacity-0 rotate-180 scale-50'
                : 'opacity-100 rotate-0 scale-100'
            } ${isDark ? 'text-purple-400' : 'text-purple-600'}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            style={{ transformOrigin: 'center' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>

          {/* Close icon */}
          <svg
            className={`absolute inset-0 w-6 h-6 transition-all duration-500 ease-in-out ${
              isOpen
                ? 'opacity-100 rotate-0 scale-100'
                : 'opacity-0 -rotate-180 scale-50'
            } ${isDark ? 'text-purple-400' : 'text-purple-600'}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            style={{ transformOrigin: 'center' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      </button>
    </div>
  )
}
