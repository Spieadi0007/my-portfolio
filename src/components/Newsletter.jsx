import { useState } from 'react'

export default function Newsletter({ isDark }) {
  const [newsletterData, setNewsletterData] = useState({
    name: '',
    email: ''
  })
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscribeStatus, setSubscribeStatus] = useState(null) // 'success' or 'error'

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
        // Reset form after successful submission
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

  return (
    <div id="newsletter" className="max-w-4xl mx-auto animate-fade-in-delay-4">
      <div className={`relative overflow-hidden rounded-2xl md:rounded-3xl p-6 md:p-12 lg:p-16 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-indigo-600/10 border-purple-500/30'
          : 'bg-gradient-to-br from-purple-100/80 via-blue-100/80 to-indigo-100/80 border-purple-300/50'
      }`}>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative">
          {/* Header */}
          <div className="text-center mb-6 md:mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 mb-3 md:mb-4 rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg">
              <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
              </svg>
            </div>
            <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-3 transition-colors ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Join the Journey
            </h2>
            <p className={`text-sm md:text-base lg:text-lg transition-colors ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              Get exclusive insights, project updates, and thoughts on product innovation
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
            <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl transition-all ${
              isDark ? 'bg-slate-800/30' : 'bg-white/50'
            }`}>
              <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl mb-2 md:mb-3 flex items-center justify-center ${
                isDark ? 'bg-purple-500/20' : 'bg-purple-100'
              }`}>
                <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className={`text-sm md:text-base font-semibold mb-1 transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Exclusive Content
              </h3>
              <p className={`text-xs md:text-sm transition-colors ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Behind-the-scenes project insights
              </p>
            </div>

            <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl transition-all ${
              isDark ? 'bg-slate-800/30' : 'bg-white/50'
            }`}>
              <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl mb-2 md:mb-3 flex items-center justify-center ${
                isDark ? 'bg-blue-500/20' : 'bg-blue-100'
              }`}>
                <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className={`text-sm md:text-base font-semibold mb-1 transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Lessons Learned
              </h3>
              <p className={`text-xs md:text-sm transition-colors ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Real experiences from the field
              </p>
            </div>

            <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl transition-all ${
              isDark ? 'bg-slate-800/30' : 'bg-white/50'
            }`}>
              <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl mb-2 md:mb-3 flex items-center justify-center ${
                isDark ? 'bg-indigo-500/20' : 'bg-indigo-100'
              }`}>
                <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className={`text-sm md:text-base font-semibold mb-1 transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Product Insights
              </h3>
              <p className={`text-xs md:text-sm transition-colors ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Tips and strategies that work
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="max-w-xl mx-auto">
            <div className="space-y-2 md:space-y-3 mb-3 md:mb-4">
              <input
                type="text"
                value={newsletterData.name}
                onChange={(e) => setNewsletterData({...newsletterData, name: e.target.value})}
                placeholder="Your name"
                className={`w-full px-4 md:px-5 py-3 md:py-4 rounded-full text-sm md:text-base transition-all focus:outline-none focus:ring-2 ${
                  isDark
                    ? 'bg-slate-800/70 border border-slate-700/50 text-white placeholder-slate-400 focus:ring-purple-500/50 backdrop-blur-sm'
                    : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-500 focus:ring-purple-500/50 shadow-sm'
                }`}
              />
              <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                <input
                  type="email"
                  value={newsletterData.email}
                  onChange={(e) => setNewsletterData({...newsletterData, email: e.target.value})}
                  placeholder="Your email"
                  className={`flex-1 px-4 md:px-5 py-3 md:py-4 rounded-full text-sm md:text-base transition-all focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-slate-800/70 border border-slate-700/50 text-white placeholder-slate-400 focus:ring-purple-500/50 backdrop-blur-sm'
                      : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-500 focus:ring-purple-500/50 shadow-sm'
                  }`}
                />
                <button
                  onClick={handleSubscribe}
                  disabled={!newsletterData.email.trim() || !newsletterData.name.trim() || isSubscribing}
                  className={`px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-sm md:text-base transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg ${
                    isDark
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-purple-500/25'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-purple-500/30'
                  }`}
                >
                  {isSubscribing ? (
                    <>
                      <svg className="w-5 h-5 inline-block animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </div>
            </div>

            <p className={`text-[10px] md:text-xs mt-2 md:mt-3 text-center transition-colors ${
              isDark ? 'text-slate-500' : 'text-slate-500'
            }`}>
              No spam, unsubscribe anytime. Your privacy matters.
            </p>
          </div>

          {/* Success/Error Messages */}
          {subscribeStatus && (
            <div className={`mt-4 md:mt-6 p-3 md:p-4 rounded-xl md:rounded-2xl transition-all max-w-xl mx-auto ${
              subscribeStatus === 'success'
                ? isDark
                  ? 'bg-green-500/20 border border-green-500/30 backdrop-blur-sm'
                  : 'bg-green-50 border border-green-200'
                : isDark
                  ? 'bg-red-500/20 border border-red-500/30 backdrop-blur-sm'
                  : 'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center gap-2 md:gap-3">
                {subscribeStatus === 'success' ? (
                  <>
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className={`text-sm md:text-base font-semibold ${isDark ? 'text-green-400' : 'text-green-700'}`}>
                        Welcome aboard!
                      </p>
                      <p className={`text-xs md:text-sm ${isDark ? 'text-green-300' : 'text-green-600'}`}>
                        Check your inbox for a confirmation email.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <div>
                      <p className={`text-sm md:text-base font-semibold ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                        Oops! Something went wrong
                      </p>
                      <p className={`text-xs md:text-sm ${isDark ? 'text-red-300' : 'text-red-600'}`}>
                        Please try again or contact me directly.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
