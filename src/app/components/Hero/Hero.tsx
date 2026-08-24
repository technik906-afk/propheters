import GlitchText from './GlitchText'

// Все концертные фото для кинолены (без лого и обложки альбома)
const PHOTOS = [
  '4B6xjrA8lJk1NrVlcjI6TV84K9RCv0li8ynnXhzBtywJplivLvuoaQNcwut8hse8EF_LiQzRSFdwUzUyviUiWzpF.jpg',
  '8rd368EQQTYQm_8AReTFdHHHl-gZtkNgJLQjMu_Mf03iLJeV7POX-3FOeE_2oPvVzcB8PpRtDQs_3Lr1fvkyBq-7.jpg',
  '8RpFUcrkP0wofy59XC_ds0EhDiBcB1KfinhzQ3b_vnS_MBgb0nrDiMjKzDx-V3ljWuIJTomCNHW1dq3HpOLwYi-G.jpg',
  'c5T6RQsCnCKJxlwuCpGf-K2TrNRVLZXaE_yxyCTViQUGQxDSDhqLXDTnmUHloVTWDVZH7dR-JcNcLKywjG6rou3C.jpg',
  'DM3aT_KZDLYT-DOWHda6jb7XBV_OZ022SoTmWn6g6c9q6LcR7RVVjs9jfJ0H627JaTyHrK54eeWvJ9spj1dm6Biv.jpg',
  'Fn9yTHLl885MQ5cUSh2q2MpePTxtAwYa9WHyZ6gj_t8eoOunEwRw0f2YOq4Ns9tPhjLObuZAi9C7SV4MRHY8LwZ1.jpg',
  'GiEJX4uQcEAbC6TJlnfoaghc2bjtEQhhbKjIUGKvCLE5FjCrRoFmZQ39CYczeoEAgpM8fXkiODNPFdfnb1Wngsnn.jpg',
  'kmQVguXw3E50sH39DIdk-t6JVnG-SLPW6_X4Jx0taaGnfpi5iG89gF73Guol0Kwa628AjaXvwTYYWhy2fVN5TMvV.jpg',
  'mHhGLXJb56Z_KQyAnTKM8RB2xwutcSITb33SBKL998-1KwlOWp8Re02LaHPu_rtT1I1_c8eBAapPcR2ZdqXe5Fmn.jpg',
  'QOrYWOZGyrpuYhqk6_EDEyXXH29kqFk_f6pkLPe84ZrfcIy2g50RCErOkuJdclb0YJ1RdtZ9HwuYRxTIPZmkK4x-.jpg',
  'wPuHXS5_KImj7-hLzhAYu2k8gpsNW0aiWkx_DTTYSQeAY_3M799oOqVpWBf0Yi6PPew4oDJboN1AQHtJ8Z3xIM9k.jpg',
]

// Дублируем для бесшовного зацикливания
const doubled = [...PHOTOS, ...PHOTOS]

const STRIP_STYLE: React.CSSProperties = {
  filter: 'grayscale(1) brightness(0.45) contrast(1.1)',
}

const PHOTO_W = 'w-[42vw] md:w-[22vw]'

function Strip({ reverse }: { reverse?: boolean }) {
  const photos = reverse ? [...doubled].reverse() : doubled
  const anim = reverse
    ? 'scroll-right 28s linear infinite'
    : 'scroll-left 22s linear infinite'

  return (
    <div className="overflow-hidden flex-1">
      <div className="flex h-full gap-[3px]" style={{ animation: anim }}>
        {photos.map((p, i) => (
          <div key={i} className={`${PHOTO_W} flex-shrink-0 h-full`}>
            <img
              src={`/images/${p}`}
              alt=""
              className="w-full h-full object-cover"
              style={STRIP_STYLE}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative h-[795px] flex flex-col items-center justify-center text-center px-margin-mobile overflow-hidden">
      {/* Кинолента */}
      <div className="absolute inset-0 z-0 flex flex-col gap-[3px]">
        <Strip />
        <Strip reverse />
        <Strip />
      </div>

      {/* Затемняющий оверлей */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-background via-background/60 to-background/30" />
      <div className="absolute inset-0 z-[1] crimson-gradient opacity-30" />

      {/* Контент */}
      <div className="relative z-10 space-y-4">
        <h1 className="font-display-lg-mobile text-display-lg-mobile tracking-tight text-on-surface drop-shadow-2xl">
          <GlitchText text="THE PROPHETERS" />
        </h1>
        <div className="pt-12">
          <a
            href="https://music.yandex.ru/artist/21705126"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary-container text-on-secondary-container px-12 py-4 font-headline-md text-headline-md glitch-hover transition-all duration-75 uppercase"
          >
            СЛУШАТЬ
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <span className="material-symbols-outlined text-outline">expand_more</span>
      </div>
    </section>
  )
}
