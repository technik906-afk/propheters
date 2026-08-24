'use client'

// Собственный CSS-глитч (RGB-раздвоение + скошенные срезы), рабочего компонента
// "Glitch Text" у kokonutui.com нет — их страница отдаёт код Matrix Text под чужим заголовком
import { useEffect, useRef, useState } from 'react'

interface GlitchTextProps {
  text: string
}

const GLITCH_CHARS = '#%&@!?/\\|<>*+=~^'

function corruptedVariant(text: string) {
  const chars = text.split('')
  const hitCount = Math.min(2 + Math.floor(Math.random() * 3), chars.length)
  const hits = new Set<number>()

  while (hits.size < hitCount) {
    const i = Math.floor(Math.random() * chars.length)
    if (chars[i] !== ' ') hits.add(i)
  }

  hits.forEach((i) => {
    chars[i] = GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
  })

  return chars.join('')
}

export default function GlitchText({ text }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isBurst, setIsBurst] = useState(false)
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false

    const fire = (durationMs: number) => {
      setDisplayText(corruptedVariant(text))
      setIsBurst(true)

      timeouts.current.push(
        setTimeout(() => {
          if (cancelled) return
          setDisplayText(text)
          setIsBurst(false)
        }, durationMs)
      )
    }

    const scheduleNext = () => {
      const delay = 5000 + Math.random() * 4000
      timeouts.current.push(
        setTimeout(() => {
          if (cancelled) return
          fire(120 + Math.random() * 150)
          scheduleNext()
        }, delay)
      )
    }

    // резкий "запуск" при загрузке — пара ударов подряд
    for (const delay of [150, 420, 800]) {
      timeouts.current.push(setTimeout(() => !cancelled && fire(150), delay))
    }

    scheduleNext()

    return () => {
      cancelled = true
      timeouts.current.forEach(clearTimeout)
      timeouts.current = []
    }
  }, [text])

  return (
    <span
      className={`glitch-text ${isBurst ? 'glitch-text--active' : ''}`}
      data-text={displayText}
    >
      {displayText}
    </span>
  )
}
