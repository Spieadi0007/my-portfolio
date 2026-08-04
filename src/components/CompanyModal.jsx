export default function CompanyModal({ company, onClose}) {
  if (!company) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 transition-colors bg-black/70 backdrop-blur-md"></div>

      {/* Modal Content */}
      <div
        className="relative max-w-lg w-full rounded-3xl p-8 border shadow-2xl transition-all transform animate-scale-in bg-surface/95 border-line"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-surface-2 hover:bg-surface-3 text-fg-muted hover:text-fg"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Company Type & Industry Badges */}
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-soft text-accent border border-accent-line">
            {company.type}
          </span>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-soft text-accent border border-accent-line">
            {company.industry}
          </span>
        </div>

        {/* Company Name */}
        <h3 className="text-3xl font-bold mb-2 transition-colors text-fg">
          {company.name}
        </h3>

        {/* Period */}
        <div className="text-sm mb-6 transition-colors text-fg-subtle">
          {company.period}
        </div>

        {/* Description */}
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider mb-2 transition-colors text-fg-subtle">
              About
            </div>
            <p className="text-sm leading-relaxed transition-colors text-fg-muted">
              {company.description}
            </p>
          </div>

          <div>
            <div className="text-xs font-medium uppercase tracking-wider mb-2 transition-colors text-fg-subtle">
              My Role
            </div>
            <p className="text-sm leading-relaxed transition-colors text-fg-muted">
              {company.role}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6 pt-6 border-t" style={{
          borderColor: 'var(--line)'
        }}>
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-[1.02] bg-surface-2 hover:bg-surface-3 text-fg-muted hover:text-fg border border-line"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            Website
          </a>
          <a
            href={company.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-[1.02] bg-accent-soft hover:bg-accent-soft text-accent hover:text-accent-strong border border-accent-line"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  )
}
