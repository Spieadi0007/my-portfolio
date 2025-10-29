import { useState } from 'react'
import { achievements } from '../data/portfolio'
import AchievementModal from './AchievementModal'

export default function Portfolio({ isDark }) {
  const [selectedAchievement, setSelectedAchievement] = useState(null)
  const [showAll, setShowAll] = useState(false)

  // Show first 4 items on desktop (first row), first 2 on mobile
  const displayedAchievements = showAll ? achievements : achievements.slice(0, 4)

  return (
    <>
      <div id="portfolio" className="max-w-5xl mx-auto animate-fade-in-delay-3">
        {/* Introduction */}
        <div className="mb-8 text-center max-w-2xl mx-auto">

          <p className={`text-base md:text-lg leading-relaxed transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Work I am proud of, projects that made an impact, and things I have built along the way.
          </p>
        </div>

        {/* Achievements Grid - Small minimalist cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {displayedAchievements.map((achievement) => (
            <button
              key={achievement.id}
              onClick={() => setSelectedAchievement(achievement)}
              className={`group rounded-2xl p-4 border transition-all duration-300 hover:scale-[1.05] hover:shadow-lg text-left ${
                isDark
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-purple-500/50'
                  : 'bg-white border-slate-200 hover:border-purple-300/50'
              }`}
            >
              {/* Small Image */}
              <div className="relative overflow-hidden rounded-xl mb-3 aspect-square">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Title */}
              <h3 className={`text-sm font-semibold mb-1 line-clamp-2 transition-colors ${
                isDark ? 'text-white group-hover:text-purple-400' : 'text-slate-900 group-hover:text-purple-600'
              }`}>
                {achievement.title}
              </h3>

              {/* Short description */}
              <p className={`text-xs line-clamp-2 transition-colors ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                {achievement.description}
              </p>
            </button>
          ))}
        </div>

        {/* See More Button */}
        {achievements.length > 4 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                isDark
                  ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50'
                  : 'bg-white/50 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200/50 shadow-sm'
              }`}
            >
              {showAll ? (
                <>
                  Show less
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                  </svg>
                </>
              ) : (
                <>
                  See more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Achievement Modal - Outside container for full screen */}
      <AchievementModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
        isDark={isDark}
      />
    </>
  )
}
