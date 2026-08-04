export default function Divider({ text}) {
  return (
    <div className="flex items-center gap-4 max-w-3xl mx-auto animate-fade-in-delay-2">
      <div className="h-px flex-1 transition-colors bg-gradient-to-r from-transparent via-line-strong to-transparent"></div>
      <span className="text-xs uppercase tracking-wider transition-colors text-fg-subtle">{text}</span>
      <div className="h-px flex-1 transition-colors bg-gradient-to-r from-transparent via-line-strong to-transparent"></div>
    </div>
  )
}
