import { useEffect } from 'react'

export default function AchievementModal({ achievement, onClose}) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (achievement) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = 'unset'
      }
    }
  }, [achievement])

  if (!achievement) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 transition-colors bg-black/70 backdrop-blur-md"></div>

      {/* Modal Content */}
      <div
        className="relative max-w-lg w-full rounded-3xl overflow-hidden border shadow-2xl transition-all transform animate-scale-in bg-surface/95 border-line"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface/80 hover:bg-surface text-fg-muted hover:text-fg"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative overflow-hidden aspect-video">
          <img
            src={achievement.image}
            alt={achievement.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Title */}
          <h3 className="text-3xl font-bold mb-2 transition-colors text-fg">
            {achievement.title}
          </h3>

          {/* Description */}
          <div className="space-y-4 mb-6">
            <p className="text-sm leading-relaxed transition-colors text-fg-muted">
              {achievement.detailedDescription || achievement.description}
            </p>
          </div>

        {/* Details - if they exist */}
        {achievement.details && achievement.details.length > 0 && (
          <div className="mb-6">
            <div className="text-xs font-medium uppercase tracking-wider mb-3 transition-colors text-fg-subtle">
              Key Highlights
            </div>
            <ul className="space-y-2">
              {achievement.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2 text-sm transition-colors text-fg-muted">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Button */}
        {achievement.link && (
          <div className="flex gap-3 mt-6 pt-6 border-t" style={{
            borderColor: 'var(--line)'
          }}>
            <a
              href={achievement.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-[1.02] bg-accent-soft hover:bg-accent-soft text-accent hover:text-accent-strong border border-accent-line"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Project
            </a>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}
