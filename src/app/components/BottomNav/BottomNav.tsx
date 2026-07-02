const ITEMS = [
  { icon: 'home',      href: '#',        active: true },
  { icon: 'album',     href: '#release', active: false },
  { icon: 'public',    href: '#find-us', active: false },
  { icon: 'mail',      href: '#mission', active: false },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 bg-surface-container-lowest border-t border-outline-variant">
      {ITEMS.map(item => (
        <a
          key={item.icon}
          href={item.href}
          className={`flex flex-col items-center justify-center transition-colors ${item.active ? 'text-secondary' : 'text-outline hover:text-on-surface'}`}
        >
          <span className="material-symbols-outlined" style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}>
            {item.icon}
          </span>
        </a>
      ))}
    </nav>
  )
}
