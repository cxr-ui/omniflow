"use client"
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react' // 👈 Added this

const nav = [
  { icon: '⚡', label: 'Dashboard', href: '/' },
  { icon: '🔁', label: 'Workflows', href: '/workflows' },
  { icon: '🤖', label: 'AI Builder', href: '/create' },
  { icon: '📋', label: 'Runs', href: '/runs' },
  { icon: '🔌', label: 'Integrations', href: '/integrations' },
  { icon: '📦', label: 'Templates', href: '/templates' },
  { icon: '💳', label: 'Billing', href: '/billing' },
  { icon: '⚙️', label: 'Settings', href: '/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  // This ensures we only highlight the active link AFTER the browser loads
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <aside className="hidden md:flex w-60 flex-col border-r border-white/5 p-5">
      <div className="flex items-center gap-2 mb-10">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 grid place-items-center text-lg shadow-[0_0_20px_rgba(124,92,246,0.5)]">⚡</div>
        <span className="text-lg font-bold">OmniFlow</span>
      </div>
      <nav className="space-y-1 flex-1">
        {nav.map((n) => {
          // 👇 Only apply active style if mounted (prevents hydration error)
          const isActive = mounted && pathname === n.href
          return (
            <a key={n.label} href={n.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}>
              <span>{n.icon}</span>{n.label}
            </a>
          )
        })}
      </nav>
      <div className="text-xs text-slate-500 mt-auto">v1.0 · Development</div>
    </aside>
  )
}