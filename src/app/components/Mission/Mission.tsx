export default function Mission() {
  return (
    <section id="mission" className="py-24 px-margin-mobile border-t border-outline-variant">
      <div className="max-w-xl mx-auto space-y-8">
        <div className="w-16 h-1 bg-secondary-container" />
        <h2 className="font-headline-lg text-headline-lg uppercase">THE MISSION</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
          {/* TODO: замените на реальное описание группы */}
          Из глубины тяжёлой сцены —{' '}
          <span className="text-on-surface font-bold">THE PROPHETERS</span> соединяют
          техническую точность с первобытной агрессией. Мы не просто играем музыку —
          мы архитекторы хаоса.
        </p>
        <div className="flex gap-4">
          <a href="#find-us" className="text-outline hover:text-secondary transition-colors">
            <span className="material-symbols-outlined text-3xl">public</span>
          </a>
          <a href="#" className="text-outline hover:text-secondary transition-colors">
            <span className="material-symbols-outlined text-3xl">share</span>
          </a>
        </div>
      </div>
    </section>
  )
}
