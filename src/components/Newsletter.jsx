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
    <div id="newsletter" className="max-w-3xl mx-auto animate-fade-in-delay-4">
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
  )
}
