'use client'
import { useState } from 'react'

const LOGO = '/images/MoruVHZBMDReOHP5fGlkQ6Q9BQnUZckoPyr5MIgCmwQnHfRJXFDncJ1uQ1JGgsl_6x0-dz9SAy0yx-166GbhfcV1.jpg'

const NAV_LINKS = [
  { label: 'HOME',    icon: 'home',                href: '#' },
  { label: 'MUSIC',   icon: 'audiotrack',          href: '#release' },
  { label: 'МЫ ЗДЕСЬ', icon: 'public',             href: '#find-us' },
  { label: 'КОНТАКТ', icon: 'mail',                href: '#mission' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 w-full z-50 bg-background border-b border-outline-variant flex justify-between items-center h-16 px-margin-mobile">
        <button
          className="active:scale-95 duration-75 text-on-surface-variant transition-colors"
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <a href="#find-us" className="active:scale-95 duration-75 text-on-surface-variant transition-colors">
          <span className="material-symbols-outlined">public</span>
        </a>
      </header>

      {/* Drawer */}
      <div className={`fixed inset-0 z-[60] ${open ? '' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={close}
        />
        <aside className={`fixed inset-y-0 left-0 z-[60] flex flex-col p-margin-mobile bg-surface-container h-full w-4/5 max-w-sm border-r border-outline-variant transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex justify-between items-center mb-12">
            <img src={LOGO} alt="The Propheters" className="h-10 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
            <button className="text-on-surface" onClick={close}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                onClick={close}
                className="text-on-surface font-headline-md text-headline-md flex items-center gap-4 hover:bg-surface-variant p-2 transition-colors first:text-secondary"
              >
                <span className="material-symbols-outlined">{l.icon}</span>
                {l.label}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </>
  )
}
