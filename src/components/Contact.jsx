import { useState } from 'react'

export default function Contact({ isDark }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    message: '',
    name: '',
    email: ''
  })
  const [newsletterData, setNewsletterData] = useState({
    name: '',
    email: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' or 'error'
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscribeStatus, setSubscribeStatus] = useState(null) // 'success' or 'error'

  const handleNext = () => {
    if (formData.message.trim()) {
      setStep(2)
    }
  }

  const handleBack = () => {
    setStep(1)
  }

  const handleSend = async () => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const baseId = import.meta.env.VITE_AIRTABLE_BASE_ID
      const tableId = import.meta.env.VITE_AIRTABLE_TABLE_ID
      const apiToken = import.meta.env.VITE_AIRTABLE_API_TOKEN

      const response = await fetch(`https://api.airtable.com/v0/${baseId}/${tableId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fields: {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            category: 'website message'
          }
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        // Reset form and close modal after successful submission
        setTimeout(() => {
          setFormData({ message: '', name: '', email: '' })
          setStep(1)
          setSubmitStatus(null)
          setIsModalOpen(false)
        }, 2000)
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting to Airtable:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSubscribe = async () => {
    if (!newsletterData.email.trim() || !newsletterData.name.trim()) return

    setIsSubscribing(true)
    setSubscribeStatus(null)

    try {
      const baseId = import.meta.env.VITE_AIRTABLE_BASE_ID
      const tableId = import.meta.env.VITE_AIRTABLE_TABLE_ID
      const apiToken = import.meta.env.VITE_AIRTABLE_API_TOKEN

      const fields = {
        name: newsletterData.name,
        email: newsletterData.email,
        category: 'newsletter'
      }

      const response = await fetch(`https://api.airtable.com/v0/${baseId}/${tableId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fields })
      })

      if (response.ok) {
        setSubscribeStatus('success')
        setTimeout(() => {
          setNewsletterData({ name: '', email: '' })
          setSubscribeStatus(null)
        }, 3000)
      } else {
        setSubscribeStatus('error')
      }
    } catch (error) {
      console.error('Error subscribing to newsletter:', error)
      setSubscribeStatus('error')
    } finally {
      setIsSubscribing(false)
    }
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setStep(1)
    setSubmitStatus(null)
  }

  return (
    <>
      <div id="contact" className="space-y-8 animate-fade-in-delay-3">
        {/* Contact Buttons */}
        <div className="max-w-3xl mx-auto">
          <div className={`rounded-3xl p-8 md:p-10 border transition-all ${
            isDark
              ? 'bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-500/20'
              : 'bg-gradient-to-br from-purple-50/50 to-blue-50/50 border-purple-200/30'
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <a
                href="https://www.linkedin.com/in/adi-channe/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 ${
                  isDark
                    ? 'bg-white text-slate-900 hover:bg-slate-100 shadow-lg shadow-white/10'
                    : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                }`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                Connect on LinkedIn
              </a>

              <button
                onClick={() => setIsModalOpen(true)}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 border ${
                  isDark
                    ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-700/50'
                    : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border-slate-200'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send a message
              </button>

              <a
                href="mailto:adichanne.product@gmail.com"
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 border ${
                  isDark
                    ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-700/50'
                    : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border-slate-200'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email directly
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div id="newsletter" className="max-w-3xl mx-auto">
          <div className={`rounded-3xl p-8 md:p-10 border transition-all ${
            isDark
              ? 'bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-500/20'
              : 'bg-gradient-to-br from-purple-50/50 to-blue-50/50 border-purple-200/30'
          }`}>
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className={`text-2xl md:text-3xl font-bold mb-2 transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Join the Inner Circle
              </h2>
              <p className={`text-sm md:text-base transition-colors ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Get insights on product innovation, lessons learned, and exclusive updates
              </p>
            </div>

            {/* Form */}
            <div className="space-y-3 mb-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={newsletterData.name}
                  onChange={(e) => setNewsletterData({...newsletterData, name: e.target.value})}
                  placeholder="Your name"
                  className={`flex-1 px-5 py-3 rounded-full text-sm transition-all focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:ring-purple-500/50'
                      : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-purple-500/50'
                  }`}
                />
                <input
                  type="email"
                  value={newsletterData.email}
                  onChange={(e) => setNewsletterData({...newsletterData, email: e.target.value})}
                  placeholder="Your email"
                  className={`flex-1 px-5 py-3 rounded-full text-sm transition-all focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:ring-purple-500/50'
                      : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-purple-500/50'
                  }`}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
                />
              </div>
              <button
                onClick={handleSubscribe}
                disabled={!newsletterData.email.trim() || !newsletterData.name.trim() || isSubscribing}
                className={`w-full px-8 py-3 rounded-full font-medium text-sm transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                  isDark
                    ? 'bg-white text-slate-900 hover:bg-slate-100 shadow-lg shadow-white/10'
                    : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                }`}
              >
                {isSubscribing ? (
                  <svg className="w-5 h-5 animate-spin mx-auto" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>

            <p className={`text-xs text-center transition-colors ${
              isDark ? 'text-slate-500' : 'text-slate-500'
            }`}>
              No spam, unsubscribe anytime
            </p>

            {/* Success/Error Messages */}
            {subscribeStatus && (
              <div className={`mt-4 p-3 rounded-2xl transition-all ${
                subscribeStatus === 'success'
                  ? isDark
                    ? 'bg-green-500/10 border border-green-500/20'
                    : 'bg-green-50 border border-green-200'
                  : isDark
                    ? 'bg-red-500/10 border border-red-500/20'
                    : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center gap-2">
                  {subscribeStatus === 'success' ? (
                    <>
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <p className={`text-sm font-medium ${isDark ? 'text-green-400' : 'text-green-700'}`}>
                        Welcome! Check your inbox for confirmation.
                      </p>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <p className={`text-sm font-medium ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                        Something went wrong. Please try again.
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className={`absolute inset-0 transition-colors ${
              isDark ? 'bg-slate-900/80' : 'bg-slate-900/50'
            }`}
            onClick={closeModal}
          ></div>

          {/* Modal Content */}
          <div className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-10 border transition-all ${
            isDark
              ? 'bg-slate-900 border-purple-500/30'
              : 'bg-white border-purple-200/50'
          }`}>
            {/* Close Button */}
            <button
              onClick={closeModal}
              className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
              }`}
            >
              <svg className={`w-6 h-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Form Content */}
            <div className="mb-8">
              <div className={`text-center mb-6 ${step === 2 ? 'mb-4' : ''}`}>
                <h3 className={`text-2xl font-bold mb-2 transition-colors ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  {step === 1 ? "Let's start a conversation" : "Just a few details"}
                </h3>
                <p className={`text-sm transition-colors ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {step === 1 ? "Share what's on your mind" : "So I can get back to you"}
                </p>
              </div>

              {/* Step 1: Message */}
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                step === 1 ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {step === 1 && (
                  <div className="space-y-4">
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Type your message here..."
                      rows={6}
                      className={`w-full px-4 py-3 rounded-2xl text-sm transition-all focus:outline-none focus:ring-2 resize-none ${
                        isDark
                          ? 'bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:ring-purple-500/50'
                          : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-purple-500/50'
                      }`}
                    />
                    <button
                      onClick={handleNext}
                      disabled={!formData.message.trim()}
                      className={`w-full px-8 py-4 rounded-full font-medium text-base transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                        isDark
                          ? 'bg-white text-slate-900 hover:bg-slate-100 shadow-lg shadow-white/10'
                          : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                      }`}
                    >
                      Continue
                      <svg className="w-5 h-5 inline-block ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {/* Step 2: Name and Email */}
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                step === 2 ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {step === 2 && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your name"
                      className={`w-full px-4 py-3 rounded-full text-sm transition-all focus:outline-none focus:ring-2 ${
                        isDark
                          ? 'bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:ring-purple-500/50'
                          : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-purple-500/50'
                      }`}
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Your email"
                      className={`w-full px-4 py-3 rounded-full text-sm transition-all focus:outline-none focus:ring-2 ${
                        isDark
                          ? 'bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:ring-purple-500/50'
                          : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-purple-500/50'
                      }`}
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={handleBack}
                        className={`px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105 border ${
                          isDark
                            ? 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-700/50'
                            : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border-slate-200'
                        }`}
                      >
                        <svg className="w-4 h-4 inline-block mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                        </svg>
                        Back
                      </button>
                      <button
                        onClick={handleSend}
                        disabled={!formData.name.trim() || !formData.email.trim() || isSubmitting}
                        className={`flex-1 px-8 py-3 rounded-full font-medium text-base transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                          isDark
                            ? 'bg-white text-slate-900 hover:bg-slate-100 shadow-lg shadow-white/10'
                            : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            Sending...
                            <svg className="w-5 h-5 inline-block ml-2 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          </>
                        ) : (
                          <>
                            Send Message
                            <svg className="w-5 h-5 inline-block ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Success/Error Messages */}
            {submitStatus && (
              <div className={`p-4 rounded-2xl transition-all ${
                submitStatus === 'success'
                  ? isDark
                    ? 'bg-green-500/10 border border-green-500/20'
                    : 'bg-green-50 border border-green-200'
                  : isDark
                    ? 'bg-red-500/10 border border-red-500/20'
                    : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center gap-3">
                  {submitStatus === 'success' ? (
                    <>
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <p className={`text-sm font-medium ${isDark ? 'text-green-400' : 'text-green-700'}`}>
                        Message sent successfully! I will get back to you soon.
                      </p>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <p className={`text-sm font-medium ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                        Something went wrong. Please try again or use email directly.
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
