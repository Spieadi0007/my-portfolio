export default function ThemeToggle({ isDark, setIsDark }) {
  return (
    <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
      <button
        onClick={() => setIsDark(!isDark)}
        className={`group relative p-2.5 md:p-4 rounded-full transition-all duration-300 ${
          isDark
            ? 'bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50'
            : 'bg-white/50 hover:bg-white/80 border border-slate-200/50 shadow-lg'
        } backdrop-blur-sm hover:scale-110`}
        aria-label="Toggle theme"
      >
        <div className="relative w-5 h-5 md:w-6 md:h-6">
          {/* Sun icon */}
          <svg
            className={`absolute inset-0 w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${
              isDark
                ? 'opacity-0 rotate-90 scale-0'
                : 'opacity-100 rotate-0 scale-100 text-amber-500'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>
          </svg>

          {/* Moon icon */}
          <svg
            className={`absolute inset-0 w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${
              isDark
                ? 'opacity-100 rotate-0 scale-100 text-purple-400'
                : 'opacity-0 -rotate-90 scale-0'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </div>
      </button>
    </div>
  )
}
