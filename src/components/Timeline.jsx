import { useState } from 'react'
import { timeline } from '../data/portfolio'

export default function Timeline({ isDark }) {
  const [expandedItems, setExpandedItems] = useState([])
  const [showAll, setShowAll] = useState(false)

  const toggleItem = (index) => {
    if (expandedItems.includes(index)) {
      setExpandedItems(expandedItems.filter(i => i !== index))
    } else {
      setExpandedItems([...expandedItems, index])
    }
  }

  const displayedTimeline = showAll ? timeline : timeline.slice(0, 3)
  const getIcon = (iconType) => {
    switch(iconType) {
      case 'graduation':
        return (
          <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
          </svg>
        )
      case 'rocket':
        return (
          <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
      case 'code':
        return (
          <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        )
      default:
        return (
          <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
    }
  }

  // Calculate summary stats
  const workEntries = timeline.filter(item => item.type === 'work')
  const educationEntries = timeline.filter(item => item.type === 'education')

  const totalCompanies = workEntries.length
  const totalEducations = educationEntries.length

  // Calculate total years (rough estimate)
  const calculateYears = (entries) => {
    return entries.reduce((total, item) => {
      if (item.duration) {
        const duration = item.duration.toLowerCase()
        if (duration.includes('year')) {
          const years = parseFloat(duration)
          return total + (isNaN(years) ? 0 : years)
        } else if (duration.includes('month')) {
          const months = parseFloat(duration)
          return total + (isNaN(months) ? 0 : months / 12)
        }
      }
      return total
    }, 0)
  }

  const totalWorkYears = Math.round(calculateYears(workEntries))
  const totalEducationYears = Math.round(calculateYears(educationEntries))

  return (
    <div id="timeline" className="max-w-4xl animate-fade-in-delay-3">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-12">
        <div className={`rounded-xl md:rounded-2xl p-3 md:p-5 border transition-all hover:scale-[1.03] ${
          isDark
            ? 'bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20'
            : 'bg-gradient-to-br from-green-100 to-green-50 border-green-200/50'
        }`}>
          <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
            isDark ? 'text-green-400' : 'text-green-600'
          }`}>
            {totalCompanies}
          </div>
          <div className={`text-xs font-medium transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Companies
          </div>
        </div>

        <div className={`rounded-xl md:rounded-2xl p-3 md:p-5 border transition-all hover:scale-[1.03] ${
          isDark
            ? 'bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20'
            : 'bg-gradient-to-br from-green-100 to-green-50 border-green-200/50'
        }`}>
          <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
            isDark ? 'text-green-400' : 'text-green-600'
          }`}>
            {totalWorkYears}+
          </div>
          <div className={`text-xs font-medium transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Years in Industry
          </div>
        </div>

        <div className={`rounded-xl md:rounded-2xl p-3 md:p-5 border transition-all hover:scale-[1.03] ${
          isDark
            ? 'bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20'
            : 'bg-gradient-to-br from-purple-100 to-purple-50 border-purple-200/50'
        }`}>
          <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
            isDark ? 'text-purple-400' : 'text-purple-600'
          }`}>
            {totalEducations}
          </div>
          <div className={`text-xs font-medium transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Degrees
          </div>
        </div>

        <div className={`rounded-xl md:rounded-2xl p-3 md:p-5 border transition-all hover:scale-[1.03] ${
          isDark
            ? 'bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20'
            : 'bg-gradient-to-br from-purple-100 to-purple-50 border-purple-200/50'
        }`}>
          <div className={`text-2xl md:text-3xl font-bold mb-1 transition-colors ${
            isDark ? 'text-purple-400' : 'text-purple-600'
          }`}>
            {totalEducationYears}
          </div>
          <div className={`text-xs font-medium transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Years of Education
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className={`absolute left-6 md:left-8 top-0 bottom-0 w-0.5 transition-colors ${
          isDark ? 'bg-slate-800' : 'bg-slate-200'
        }`}></div>

        {/* Timeline Items */}
        <div className="space-y-6 md:space-y-8">
          {displayedTimeline.map((item, index) => (
            <div key={index} className="relative flex gap-3 md:gap-6 group">
              {/* Timeline Dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110 ${
                  item.type === 'education'
                    ? isDark
                      ? 'bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-500/30 group-hover:border-purple-400/50'
                      : 'bg-gradient-to-br from-purple-100 to-blue-100 border-purple-300 group-hover:border-purple-400'
                    : isDark
                      ? 'bg-gradient-to-br from-green-500/20 to-cyan-500/20 border-green-500/30 group-hover:border-green-400/50'
                      : 'bg-gradient-to-br from-green-100 to-cyan-100 border-green-300 group-hover:border-green-400'
                }`}>
                  <div className={`w-4 h-4 md:w-5 md:h-5 ${item.type === 'education'
                    ? isDark ? 'text-purple-400' : 'text-purple-600'
                    : isDark ? 'text-green-400' : 'text-green-600'
                  }`}>
                    {getIcon(item.icon)}
                  </div>
                </div>
              </div>

              {/* Content Card */}
              <div className="flex-1 pb-6 md:pb-8">
                {/* Year Badge and Duration */}
                <div className="mb-2 md:mb-3 flex items-center gap-1.5 md:gap-2 flex-wrap">
                  <span className={`inline-block px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-medium ${
                    isDark
                      ? 'bg-slate-800 text-slate-400 border border-slate-700'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {item.year}
                  </span>
                  {item.duration && (
                    <span className={`inline-flex items-center gap-1 px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-medium ${
                      item.type === 'education'
                        ? isDark
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-purple-50 text-purple-700 border border-purple-200'
                        : isDark
                          ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                          : 'bg-green-50 text-green-700 border border-green-200'
                    }`}>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {item.duration}
                    </span>
                  )}
                </div>

                {/* Card */}
                <div className={`rounded-2xl md:rounded-3xl p-4 md:p-6 border transition-all duration-300 group-hover:scale-[1.02] group-hover:-translate-y-1 ${
                  isDark
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-lg'
                }`}>
                  <h3 className={`text-lg md:text-xl font-bold mb-1 transition-colors ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-2 md:gap-3 mb-2">
                    <div className={`text-sm font-medium transition-colors ${
                      item.type === 'education'
                        ? isDark ? 'text-purple-400' : 'text-purple-600'
                        : isDark ? 'text-green-400' : 'text-green-600'
                    }`}>
                      {item.company}
                    </div>
                    {item.industry && (
                      <>
                        <span className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>•</span>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          isDark
                            ? 'bg-slate-700/50 text-slate-400'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {item.industry}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Links */}
                  {(item.website || item.linkedin) && (
                    <div className="flex items-center gap-1.5 md:gap-2 mb-2 md:mb-3">
                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 md:gap-1.5 px-2 md:px-3 py-1 md:py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105 ${
                            isDark
                              ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600/50'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                          }`}
                        >
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                          Website
                        </a>
                      )}
                      {item.linkedin && (
                        <a
                          href={item.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 md:gap-1.5 px-2 md:px-3 py-1 md:py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105 ${
                            isDark
                              ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600/50'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                          }`}
                        >
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                          </svg>
                          LinkedIn
                        </a>
                      )}
                    </div>
                  )}
                  {/* Description - expandable */}
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    expandedItems.includes(index) ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="mt-4 pt-4 border-t" style={{
                      borderColor: isDark ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.5)'
                    }}>
                      {typeof item.description === 'string' ? (
                        <p className={`text-sm leading-relaxed transition-colors ${
                          isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          {item.description}
                        </p>
                      ) : (
                        <ul className={`text-sm leading-relaxed space-y-2 transition-colors ${
                          isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          {item.description.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 ${
                                item.type === 'education'
                                  ? isDark ? 'bg-purple-400' : 'bg-purple-600'
                                  : isDark ? 'bg-green-400' : 'bg-green-600'
                              }`}></span>
                              <span className="flex-1">{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Toggle Button */}
                  <div className="pt-3">
                    <button
                      onClick={() => toggleItem(index)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all hover:scale-105 ${
                        item.type === 'education'
                          ? isDark
                            ? 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 border border-purple-500/30'
                            : 'bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-900 border border-purple-200'
                          : isDark
                            ? 'bg-green-500/10 hover:bg-green-500/20 text-green-400 hover:text-green-300 border border-green-500/30'
                            : 'bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-900 border border-green-200'
                      }`}
                    >
                      {expandedItems.includes(index) ? 'Hide Details' : 'View Details'}
                      <svg className={`w-3.5 h-3.5 transition-transform duration-300 ${expandedItems.includes(index) ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {timeline.length > 3 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                isDark
                  ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50'
                  : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 shadow-lg'
              }`}
            >
              {showAll ? 'Show less' : 'Show more'}
              <svg className={`w-4 h-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
