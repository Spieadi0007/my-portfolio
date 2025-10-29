export default function AchievementModal({ achievement, onClose, isDark }) {
  if (!achievement) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className={`absolute inset-0 transition-colors ${
        isDark ? 'bg-slate-900/80' : 'bg-slate-900/60'
      } backdrop-blur-md`}></div>

      {/* Modal Content */}
      <div
        className={`relative max-w-2xl w-full rounded-3xl overflow-hidden border shadow-2xl transition-all transform animate-scale-in ${
          isDark
            ? 'bg-slate-800/95 border-slate-700/50'
            : 'bg-white/95 border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
            isDark
              ? 'bg-slate-900/80 hover:bg-slate-900 text-slate-400 hover:text-white'
              : 'bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900'
          }`}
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
          <div className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-t from-slate-800/95 via-slate-800/50 to-transparent'
              : 'bg-gradient-to-t from-white/95 via-white/50 to-transparent'
          }`}></div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Title */}
          <h3 className={`text-2xl md:text-3xl font-bold mb-4 transition-colors ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            {achievement.title}
          </h3>

          {/* Description */}
          <p className={`text-base leading-relaxed mb-6 transition-colors ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}>
            {achievement.detailedDescription || achievement.description}
          </p>

          {/* Details - if they exist */}
          {achievement.details && achievement.details.length > 0 && (
            <div className="mb-6">
              <div className={`text-xs font-medium uppercase tracking-wider mb-3 transition-colors ${
                isDark ? 'text-slate-500' : 'text-slate-500'
              }`}>
                Key Highlights
              </div>
              <ul className="space-y-2">
                {achievement.details.map((detail, index) => (
                  <li key={index} className={`flex items-start gap-2 text-sm transition-colors ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                      isDark ? 'text-purple-400' : 'text-purple-600'
                    }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
            <div className="flex gap-3 pt-6 border-t" style={{
              borderColor: isDark ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.5)'
            }}>
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-[1.02] ${
                  isDark
                    ? 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 border border-purple-500/30'
                    : 'bg-purple-100 hover:bg-purple-200 text-purple-700 hover:text-purple-900 border border-purple-200'
                }`}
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
