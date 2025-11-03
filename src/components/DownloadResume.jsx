export default function DownloadResume({ isDark }) {
  const handleDownload = () => {
    // Open resume in new tab
    window.open('https://resume-site-spieadi.s3.eu-west-1.amazonaws.com/files/Portfolio/aditya-channe-resume.pdf', '_blank')
  }

  return (
    <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
      <button
        onClick={handleDownload}
        className={`group relative p-2.5 md:p-4 rounded-full transition-all duration-300 ${
          isDark
            ? 'bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50'
            : 'bg-white/50 hover:bg-white/80 border border-slate-200/50 shadow-lg'
        } backdrop-blur-sm hover:scale-110`}
        aria-label="Download resume"
      >
        <div className="relative w-5 h-5 md:w-6 md:h-6">
          {/* Download icon */}
          <svg
            className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${
              isDark ? 'text-purple-400' : 'text-purple-600'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      </button>
    </div>
  )
}
