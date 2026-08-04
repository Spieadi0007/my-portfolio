import { useState } from 'react'
import { useTheme } from './hooks/useTheme'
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
  const [isDark, setIsDark] = useTheme()
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [selectedAchievement, setSelectedAchievement] = useState(null)

  return (
    <div className="min-h-screen bg-canvas transition-colors duration-500">
      <div className="relative overflow-hidden">
        {/* Ambient amber glow — one hue, low opacity. The canvas stays
            neutral so the accent has somewhere to land. */}
        <div className="absolute top-0 left-1/4 w-[32rem] h-[32rem] rounded-full blur-3xl animate-blob bg-glow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl animate-blob animation-delay-2000 bg-glow opacity-60"></div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 rounded-full animate-float bg-accent/40"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 rounded-full animate-float-delayed bg-accent/30"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1 h-1 rounded-full animate-float-slow bg-fg-subtle/30"></div>
        </div>

        {/* Download Resume Button */}
        <DownloadResume />

        {/* Navigation Menu */}
        <Navigation isDark={isDark} setIsDark={setIsDark} />

        {/* Content */}
        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
          <div className="space-y-20">
            {/* Hero Section */}
            <Hero companies={companies} onCompanyClick={setSelectedCompany} />

            {/* Extended intro */}
            <Introduction />

            {/* Divider */}
            <Divider text="What the job actually is" />

            {/* Approach section */}
            <Approach />

            {/* Divider */}
            <Divider text="Portfolio" />

            {/* Portfolio Section */}
            <Portfolio onAchievementClick={setSelectedAchievement} />

            {/* Divider */}
            <Divider text="Thoughts" />

            {/* Thoughts Section */}
            <Thoughts />

            {/* Divider */}
            <Divider text="Testimonials" />

            {/* Testimonials Section */}
            <Testimonials />

            {/* Divider */}
            <Divider text="Journey" />

            {/* Timeline Section */}
            <Timeline />

            {/* Divider */}
            <Divider text="Get in touch" />

            {/* Contact Section */}
            <Contact />
          </div>
        </div>

        {/* Footer */}
        <Footer />

        {/* Company Modal */}
        <CompanyModal
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
        />

        {/* Achievement Modal */}
        <AchievementModal
          achievement={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
        />
      </div>
    </div>
  )
}

export default App
