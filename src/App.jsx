import { useState } from 'react'
import DownloadResume from './components/DownloadResume'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import Divider from './components/Divider'
import Approach from './components/Approach'
import Testimonials from './components/Testimonials'
import Timeline from './components/Timeline'
import Portfolio from './components/Portfolio'
import Thoughts from './components/Thoughts'
import Contact from './components/Contact'
import CompanyModal from './components/CompanyModal'
import AchievementModal from './components/AchievementModal'
import Footer from './components/Footer'
import { companies } from './data/portfolio'

function App() {
  const [isDark, setIsDark] = useState(false)
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [selectedAchievement, setSelectedAchievement] = useState(null)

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

        {/* Animated ambient light - breathing effect */}
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl animate-blob transition-opacity duration-500 ${
          isDark ? 'bg-purple-500/5 opacity-100' : 'bg-purple-400/20 opacity-100'
        }`}></div>
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl animate-blob animation-delay-2000 transition-opacity duration-500 ${
          isDark ? 'bg-blue-500/5 opacity-100' : 'bg-blue-400/20 opacity-100'
        }`}></div>
        <div className={`absolute top-1/2 left-1/2 w-80 h-80 rounded-full blur-3xl animate-blob animation-delay-4000 transition-opacity duration-500 ${
          isDark ? 'bg-pink-500/5 opacity-100' : 'bg-pink-400/15 opacity-100'
        }`}></div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute top-1/4 left-1/4 w-1 h-1 rounded-full animate-float transition-colors duration-500 ${
            isDark ? 'bg-purple-400/30' : 'bg-purple-500/40'
          }`}></div>
          <div className={`absolute top-1/3 right-1/3 w-1 h-1 rounded-full animate-float-delayed transition-colors duration-500 ${
            isDark ? 'bg-blue-400/30' : 'bg-blue-500/40'
          }`}></div>
          <div className={`absolute bottom-1/4 left-1/3 w-1 h-1 rounded-full animate-float-slow transition-colors duration-500 ${
            isDark ? 'bg-pink-400/30' : 'bg-pink-500/40'
          }`}></div>
        </div>

        {/* Download Resume Button */}
        <DownloadResume isDark={isDark} />

        {/* Navigation Menu */}
        <Navigation isDark={isDark} setIsDark={setIsDark} />

        {/* Content */}
        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
          <div className="space-y-20">
            {/* Hero Section */}
            <Hero isDark={isDark} companies={companies} onCompanyClick={setSelectedCompany} />

            {/* Extended intro */}
            <Introduction isDark={isDark} />

            {/* Divider */}
            <Divider text="How I approach product" isDark={isDark} />

            {/* Approach section */}
            <Approach isDark={isDark} />

            {/* Divider */}
            <Divider text="Portfolio" isDark={isDark} />

            {/* Portfolio Section */}
            <Portfolio isDark={isDark} onAchievementClick={setSelectedAchievement} />

            {/* Divider */}
            <Divider text="Thoughts" isDark={isDark} />

            {/* Thoughts Section */}
            <Thoughts isDark={isDark} />

            {/* Divider */}
            <Divider text="Testimonials" isDark={isDark} />

            {/* Testimonials Section */}
            <Testimonials isDark={isDark} />

            {/* Divider */}
            <Divider text="Journey" isDark={isDark} />

            {/* Timeline Section */}
            <Timeline isDark={isDark} />

            {/* Divider */}
            <Divider text="Get in touch" isDark={isDark} />

            {/* Contact Section */}
            <Contact isDark={isDark} />
          </div>
        </div>

        {/* Footer */}
        <Footer isDark={isDark} />

        {/* Company Modal */}
        <CompanyModal
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
          isDark={isDark}
        />

        {/* Achievement Modal */}
        <AchievementModal
          achievement={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
          isDark={isDark}
        />
      </div>
    </div>
  )
}

export default App
