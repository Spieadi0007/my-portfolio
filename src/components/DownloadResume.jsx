import { resumeUrl, resumeFilename } from '../data/portfolio'

export default function DownloadResume() {
  return (
    <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
      <a
        href={resumeUrl}
        download={resumeFilename}
        className="group relative flex p-2.5 md:p-4 rounded-full transition-all duration-300 bg-surface/70 hover:bg-surface border border-line backdrop-blur-sm hover:scale-110"
        aria-label="Download resume (PDF)"
      >
        <div className="relative w-5 h-5 md:w-6 md:h-6">
          {/* Download icon */}
          <svg
            className="w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      </a>
    </div>
  )
}
