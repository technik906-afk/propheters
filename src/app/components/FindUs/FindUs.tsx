const PLATFORMS = [
  {
    logo:   '/images/VK Logo White.png',
    invert: false,
    name:   'ВКонтакте',
    href:   'https://vk.com/prophetersband',
  },
  {
    logo:   '/images/yandex_music_ru_mono.png',
    invert: true,
    name:   'Яндекс Музыка',
    href:   'https://music.yandex.ru/artist/21705126',
  },
]

export default function FindUs() {
  return (
    <section id="find-us" className="py-24 px-margin-mobile">
      <h2 className="font-headline-lg text-headline-lg uppercase mb-12 text-center">МЫ ЗДЕСЬ</h2>

      <div className="max-w-md mx-auto flex flex-row items-center justify-center gap-10">
        {PLATFORMS.map(p => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition-opacity"
          >
            <img
              src={p.logo}
              alt={p.name}
              className="h-10 w-auto object-contain"
              style={p.invert ? { filter: 'invert(1)' } : undefined}
            />
          </a>
        ))}
      </div>
    </section>
  )
}
