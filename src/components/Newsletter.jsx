import { useState } from 'react'

export default function Newsletter() {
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
      <div className="rounded-3xl p-8 md:p-10 border transition-all bg-surface border-line">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 transition-colors text-fg">
            Join the Inner Circle
          </h2>
          <p className="text-sm md:text-base transition-colors text-fg-muted">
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
              className="flex-1 px-5 py-3 rounded-full text-sm transition-all focus:outline-none focus:ring-2 bg-surface border border-line text-fg placeholder-fg-subtle focus:ring-accent-vivid/40"
            />
            <input
              type="email"
              value={newsletterData.email}
              onChange={(e) => setNewsletterData({...newsletterData, email: e.target.value})}
              placeholder="Your email"
              className="flex-1 px-5 py-3 rounded-full text-sm transition-all focus:outline-none focus:ring-2 bg-surface border border-line text-fg placeholder-fg-subtle focus:ring-accent-vivid/40"
              onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
            />
          </div>
          <button
            onClick={handleSubscribe}
            disabled={!newsletterData.email.trim() || !newsletterData.name.trim() || isSubscribing}
            className="w-full px-8 py-3 rounded-full font-medium text-sm transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 bg-inverse text-inverse-fg hover:bg-accent-vivid hover:text-on-accent shadow-lg shadow-black/5"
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

        <p className="text-xs text-center transition-colors text-fg-subtle">
          No spam, unsubscribe anytime
        </p>

        {/* Success/Error Messages */}
        {subscribeStatus && (
          <div className={`mt-4 p-3 rounded-2xl transition-all ${
            subscribeStatus === 'success'
              ? 'bg-success-soft border border-success-line'
              : 'bg-danger-soft border border-danger-line'
          }`}>
            <div className="flex items-center gap-2">
              {subscribeStatus === 'success' ? (
                <>
                  <svg className="w-5 h-5 text-success flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-sm font-medium text-success">
                    Welcome! Check your inbox for confirmation.
                  </p>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 text-danger flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <p className="text-sm font-medium text-danger">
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
