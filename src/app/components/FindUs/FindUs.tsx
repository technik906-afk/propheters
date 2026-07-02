const PLATFORMS = [
  {
    tag:    'VK',
    logo:   '/images/VK Logo White.png',
    invert: false,
    name:   'ВКонтакте',
    venue:  'vk.com/prophetersband',
    href:   'https://vk.com/prophetersband',
  },
  {
    tag:    'YM',
    logo:   '/images/yandex_music_ru_mono.png',
    invert: true,
    name:   'Яндекс Музыка',
    venue:  'music.yandex.ru/artist/21705126',
    href:   'https://music.yandex.ru/artist/21705126',
  },
]

export default function FindUs() {
  return (
    <section id="find-us" className="py-24 px-margin-mobile">
      <h2 className="font-headline-lg text-headline-lg uppercase mb-12 text-center">МЫ ЗДЕСЬ</h2>

      <div className="max-w-md mx-auto space-y-4">
        {PLATFORMS.map(p => (
          <a
            key={p.tag}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex justify-between items-center border border-outline-variant p-6 bg-surface-container-low hover:bg-surface-container transition-all"
          >
            <div className="flex flex-col gap-3">
              <p className="font-label-mono text-label-mono text-secondary">{p.tag}</p>
              <img
                src={p.logo}
                alt={p.name}
                className="h-8 w-auto object-contain object-left"
                style={p.invert ? { filter: 'invert(1)' } : undefined}
              />
            </div>

            <span className="text-secondary-container font-label-mono text-label-mono border border-secondary-container px-6 py-2 group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-all">
              ОТКРЫТЬ
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
