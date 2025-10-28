export default function Divider({ text, isDark }) {
  return (
    <div className="flex items-center gap-4 max-w-3xl mx-auto animate-fade-in-delay-2">
      <div className={`h-px flex-1 transition-colors ${
        isDark
          ? 'bg-gradient-to-r from-transparent via-slate-700 to-transparent'
          : 'bg-gradient-to-r from-transparent via-slate-300 to-transparent'
      }`}></div>
      <span className={`text-xs uppercase tracking-wider transition-colors ${
        isDark ? 'text-slate-600' : 'text-slate-500'
      }`}>{text}</span>
      <div className={`h-px flex-1 transition-colors ${
        isDark
          ? 'bg-gradient-to-r from-transparent via-slate-700 to-transparent'
          : 'bg-gradient-to-r from-transparent via-slate-300 to-transparent'
      }`}></div>
    </div>
  )
}
