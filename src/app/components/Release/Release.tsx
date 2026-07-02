// Реальный альбом группы — "Сквозь Шторм"
const COVER = '/images/bJkzFEKifGonn-xy6YFLT8KiYwpDKanSToF14OuXtL7SjjBxN87CV9FdnFHBVCxxocwtoeMaqD3306-xm9sUErbo.jpg'

const TRACKS = [
  { num: '01', title: 'СКВОЗЬ ШТОРМ', time: '—' },
]

const STREAM_LINKS = [
  { icon: 'headphones', label: 'ВКонтакте',     href: '#' },
  { icon: 'album',      label: 'Яндекс Музыка',  href: '#' },
  { icon: 'podcasts',   label: 'Spotify',         href: '#' },
]

export default function Release() {
  return (
    <section id="release" className="py-24 px-margin-mobile bg-surface-dim">
      <div className="flex flex-col gap-12">
        <div className="text-center space-y-2">
          <span className="font-label-mono text-label-mono text-outline uppercase">
            Последний релиз
          </span>
          <h2 className="font-headline-lg text-headline-lg uppercase">СКВОЗЬ ШТОРМ</h2>
        </div>

        {/* Album art */}
        <div className="relative group aspect-square max-w-md mx-auto w-full border border-outline-variant">
          <img
            src={COVER}
            alt="Сквозь Шторм"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 border-4 border-secondary-container opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* Tracklist + streaming */}
        <div className="max-w-md mx-auto w-full space-y-6">
          <div className="bg-surface-container p-6 border border-outline-variant">
            <ul className="font-label-mono text-label-mono space-y-4 text-on-surface-variant">
              {TRACKS.map(t => (
                <li key={t.num} className="flex justify-between border-b border-outline-variant/30 pb-2">
                  <span>{t.num}. {t.title}</span>
                  <span className="text-secondary">{t.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center gap-8">
            {STREAM_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                aria-label={l.label}
                className="text-outline hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-4xl">{l.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
