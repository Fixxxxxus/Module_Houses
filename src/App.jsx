import { useState, useEffect, useRef } from 'react'
import {
  Home, Menu, X, Star, ChevronDown, Github, Twitter, Linkedin, Instagram,
  Zap, Shield, Clock, Leaf, Building2, Phone, Mail, Ruler, ThermometerSun, FileCheck,
} from 'lucide-react'
import heroImg from './assets/images/hero.png'
import featuresImg from './assets/images/features.png'
import howImg from './assets/images/how.png'
import testimonialsImg from './assets/images/testimonials.png'
import ctaImg from './assets/images/cta.png'

const NAV_LINKS = [
  { label: 'Преимущества', href: '#features' },
  { label: 'Как мы работаем', href: '#how' },
  { label: 'FAQ', href: '#faq' },
]

const FEATURES = [
  { icon: Zap, title: 'Срок 2–3 месяца', desc: 'От проекта до ключей — без многолетнего ожидания.' },
  { icon: Shield, title: 'Гарантия 10 лет', desc: 'Конструктив и отделка с официальной гарантией.' },
  { icon: Ruler, title: 'Любая планировка', desc: 'Индивидуальные решения под вашу семью.' },
  { icon: Leaf, title: 'Энергоэффективность', desc: 'Тёплый контур и низкие счета за отопление.' },
  { icon: Building2, title: 'Под ключ', desc: 'Фундамент, коммуникации, отделка — всё включено.' },
  { icon: ThermometerSun, title: 'Всесезонность', desc: 'Строим и монтируем в любое время года.' },
]

const STATS = [
  { value: 500, suffix: '+', label: 'Домов сдано' },
  { value: 10, suffix: ' лет', label: 'На рынке' },
  { value: 98, suffix: '%', label: 'Довольных клиентов' },
  { value: 3, suffix: ' мес', label: 'Средний срок' },
]

const STEPS = [
  { icon: FileCheck, title: 'Заявка и проект', desc: 'Обсуждаем пожелания, делаем проект и смету.' },
  { icon: Building2, title: 'Производство', desc: 'Собираем модули на заводе под ваш участок.' },
  { icon: Home, title: 'Монтаж и сдача', desc: 'Доставляем, монтируем и передаём ключи.' },
]

const TESTIMONIALS = [
  { name: 'Алексей К.', role: 'Владелец дома 85 м²', text: 'От заявки до ключей — 2,5 месяца. Качество на уровне, коммуникации подключили сами.', initials: 'АК', color: 'from-amber-500/20 to-orange-600/20' },
  { name: 'Мария С.', role: 'Семья с детьми', text: 'Сделали планировку под нас. Дом тёплый, зимой комфортно. Рекомендую.', initials: 'МС', color: 'from-emerald-500/20 to-teal-600/20' },
  { name: 'Дмитрий В.', role: 'Загородный дом', text: 'Сравнивал с каркасниками — модульный выше по ощущению качества и скорости.', initials: 'ДВ', color: 'from-violet-500/20 to-purple-600/20' },
]

// Картинки импортируются из src/assets — Vite сам подставляет верные URL (работает и в dev, и на GitHub Pages).
const IMAGES = {
  hero: heroImg,
  features: featuresImg,
  how: howImg,
  testimonials: testimonialsImg,
  cta: ctaImg,
}

const FAQ_ITEMS = [
  { q: 'За какой срок можно получить дом?', a: 'В среднем от подписания договора до сдачи — 2–3 месяца. Срок зависит от площади и сложности проекта.' },
  { q: 'Нужен ли фундамент?', a: 'Да. Обычно используем винтовые сваи или УШП. Тип подбираем под грунт и проект.' },
  { q: 'Работаете по всей России?', a: 'Да. Производство в регионе, доставка и монтаж организуем в любой субъект РФ.' },
  { q: 'Что входит в «под ключ»?', a: 'Фундамент, коробка, кровля, окна/двери, наружная и внутренняя отделка, разводка инженерных систем. Подключение к сетям — по месту.' },
  { q: 'Можно ли расширить дом позже?', a: 'Да. Модульная схема позволяет добавлять блоки и увеличивать площадь.' },
  { q: 'Есть ли рассрочка или кредит?', a: 'Рассрочка от завода и партнёрские программы с банками. Детали обсудим после заявки.' },
]

function useIntersection(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px', ...options }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const [ref, visible] = useIntersection()
  const [count, setCount] = useState(0)
  const target = Math.round(value)

  useEffect(() => {
    if (!visible) return
    let start = 0
    const startTime = performance.now()
    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - (1 - progress) ** 2
      setCount(Math.round(easeOut * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, target, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [heroRef, heroVisible] = useIntersection({ threshold: 0.2 })
  const [featRef, featVisible] = useIntersection()
  const [statsRef, statsVisible] = useIntersection()
  const [howRef, howVisible] = useIntersection()
  const [testRef, testVisible] = useIntersection()
  const [faqRef, faqVisible] = useIntersection()
  const [ctaRef, ctaVisible] = useIntersection()

  return (
    <div className="min-h-screen bg-[#08080f] text-white antialiased">
      <style>{`
        :root {
          --bg-primary: #08080f;
          --accent-from: #f59e0b;
          --accent-to: #ea580c;
          --card-bg: rgba(255,255,255,0.05);
          --border: rgba(255,255,255,0.1);
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blob1 {
          0%, 100% { transform: translate(0,0) scale(1); opacity: 0.6; }
          33% { transform: translate(40px,-30px) scale(1.05); opacity: 0.5; }
          66% { transform: translate(-20px,20px) scale(0.95); opacity: 0.7; }
        }
        @keyframes blob2 {
          0%, 100% { transform: translate(0,0) scale(1); opacity: 0.4; }
          50% { transform: translate(-30px,-20px) scale(1.1); opacity: 0.5; }
        }
        @keyframes gridPulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fade-in-up-1 { animation: fadeInUp 0.8s ease-out 0.1s forwards; opacity: 0; }
        .animate-fade-in-up-2 { animation: fadeInUp 0.8s ease-out 0.2s forwards; opacity: 0; }
        .animate-fade-in-up-3 { animation: fadeInUp 0.8s ease-out 0.3s forwards; opacity: 0; }
        .section-enter { opacity: 0; transform: translateY(32px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .section-enter.visible { opacity: 1; transform: translateY(0); }
        .btn-glow:hover { box-shadow: 0 0 30px rgba(245,158,11,0.4); transform: scale(1.05); }
        .card-hover:hover { transform: scale(1.03) translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1); }
        .accordion-content { overflow: hidden; transition: max-height 0.35s ease; }
        .accordion-chevron { transition: transform 0.3s ease; }
        .accordion-chevron.open { transform: rotate(180deg); }
      `}</style>

      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#08080f]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 h-16 md:h-18 flex md:grid md:grid-cols-[auto_1fr_auto] items-center md:gap-4">
          {/* Логотип — до упора влево */}
          <a href="#" className="flex items-center gap-2 text-white font-semibold min-w-0 justify-self-start">
            <Home className="w-7 h-7 text-amber-500 flex-shrink-0" />
            <span className="text-lg">Module Houses</span>
          </a>
          {/* Ссылки — строго по центру */}
          <nav className="hidden md:flex items-center justify-center gap-8 min-w-0 justify-self-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/80 hover:text-white transition whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
          {/* Кнопки вправо + бургер на мобильных */}
          <div className="flex items-center justify-end gap-3 min-w-0 ml-auto md:ml-0 justify-self-end">
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#cta"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-105 transition-all flex-shrink-0"
              >
                Оставить заявку
              </a>
              <a
                href="https://max.ru/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-white/20 text-white font-medium hover:bg-white/5 hover:border-white/30 transition-all flex-shrink-0"
              >
                Мы в MAX
              </a>
            </div>
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setNavOpen(!navOpen)}
              aria-label="Меню"
            >
              {navOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {navOpen && (
          <div
            className="md:hidden absolute top-full left-0 right-0 bg-[#08080f]/95 backdrop-blur-xl border-b border-white/10 py-4 px-4 flex flex-col gap-2"
            style={{ animation: 'fadeInUp 0.3s ease-out' }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-3 text-white/90"
                onClick={() => setNavOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              className="mt-2 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-center font-medium"
              onClick={() => setNavOpen(false)}
            >
              Оставить заявку
            </a>
            <a
              href="https://max.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 rounded-lg border border-white/20 text-center font-medium hover:bg-white/5"
              onClick={() => setNavOpen(false)}
            >
              Мы в MAX
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
        <div className="absolute inset-0 bg-[#08080f]" />
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-amber-500/20 to-orange-600/20 blur-[120px] -top-40 -right-40"
          style={{ animation: 'blob1 12s ease-in-out infinite' }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full bg-orange-600/15 blur-[100px] bottom-20 -left-20"
          style={{ animation: 'blob2 10s ease-in-out infinite' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            animation: 'gridPulse 4s ease-in-out infinite',
          }}
        />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] max-w-[600px] h-[70%] max-h-[500px] hidden lg:block z-0">
          <img src={IMAGES.hero} alt="Модульный дом" className="w-full h-full object-cover rounded-l-3xl shadow-2xl"  />
          <div className="absolute inset-0 rounded-l-3xl bg-gradient-to-r from-[#08080f] to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center lg:text-left lg:max-w-2xl lg:mr-auto lg:pl-8">
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 ${
              heroVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              Модульные дома
            </span>
            <br />
            <span className="text-white">под ключ</span>
          </h1>
          <p
            className={`text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 ${
              heroVisible ? 'animate-fade-in-up-1' : 'opacity-0'
            }`}
          >
            Современное жильё за 2–3 месяца: от проекта до ключей. Гарантия, прозрачная смета и фиксированные сроки.
          </p>
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start ${
              heroVisible ? 'animate-fade-in-up-2' : 'opacity-0'
            }`}
          >
            <a
              href="#cta"
              className="btn-glow inline-flex items-center justify-center min-h-[48px] px-8 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold transition-all"
            >
              Получить расчёт
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-xl border border-white/20 text-white/90 font-medium hover:bg-white/5 hover:border-white/30 transition"
            >
              Как это работает
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className={`max-w-6xl mx-auto section-enter ${featVisible ? 'visible' : ''}`} ref={featRef}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Почему мы
            </span>
          </h2>
          <p className="text-white/60 text-center max-w-xl mx-auto mb-10">
            Скорость, предсказуемость и качество — без компромиссов.
          </p>
          <div className="rounded-2xl overflow-hidden mb-12 max-w-4xl mx-auto border border-white/10 shadow-2xl">
            <img src={IMAGES.features} alt="Современный модульный дом" className="w-full h-64 sm:h-80 object-cover"  />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((item, i) => (
              <div
                key={item.title}
                className="card-hover rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm transition-all"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-600/20 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
        <div className={`max-w-5xl mx-auto section-enter ${statsVisible ? 'visible' : ''}`} ref={statsRef}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-white/60 mt-1 text-sm sm:text-base">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-4">
        <div className={`max-w-5xl mx-auto section-enter ${howVisible ? 'visible' : ''}`} ref={howRef}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Как это работает
            </span>
          </h2>
          <p className="text-white/60 text-center max-w-xl mx-auto mb-10">
            Три простых шага от идеи до новоселья.
          </p>
          <div className="rounded-2xl overflow-hidden mb-12 max-w-4xl mx-auto border border-white/10 shadow-2xl">
            <img src={IMAGES.how} alt="Строительство модульного дома" className="w-full h-56 sm:h-72 object-cover"  />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg mb-4">
                  {i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-white/60 text-sm">{step.desc}</p>
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[60%] w-[80%] h-px bg-gradient-to-r from-amber-500/40 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className={`max-w-6xl mx-auto section-enter ${testVisible ? 'visible' : ''}`} ref={testRef}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Отзывы
            </span>
          </h2>
          <p className="text-white/60 text-center max-w-xl mx-auto mb-10">
            Что говорят те, кто уже переехал.
          </p>
          <div className="rounded-2xl overflow-hidden mb-12 max-w-2xl mx-auto border border-white/10 shadow-2xl">
            <img src={IMAGES.testimonials} alt="Уютный интерьер" className="w-full h-64 object-cover"  />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto pb-4 md:overflow-visible flex md:grid">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card-hover flex-shrink-0 w-[min(100%,340px)] md:w-auto rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${t.color} flex items-center justify-center text-lg font-semibold text-white`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-sm text-white/60">{t.role}</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm">«{t.text}»</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4">
        <div className={`max-w-4xl mx-auto section-enter ${faqVisible ? 'visible' : ''}`} ref={faqRef}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Вопросы и ответы
            </span>
          </h2>
          <p className="text-white/60 text-center max-w-xl mx-auto mb-12">
            Часто задаваемые вопросы о модульных домах.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQ_ITEMS.map((item, i) => (
              <div
                key={i}
                className="rounded-xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-4 text-left text-white font-medium"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {item.q}
                  <ChevronDown className={`w-5 h-5 accordion-chevron flex-shrink-0 ${openFaq === i ? 'open' : ''}`} />
                </button>
                <div
                  className="accordion-content"
                  style={{ maxHeight: openFaq === i ? 400 : 0 }}
                >
                  <p className="px-4 pb-4 text-white/70 text-sm">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="cta" className="py-24 px-4">
        <div className={`max-w-5xl mx-auto section-enter ${ctaVisible ? 'visible' : ''}`} ref={ctaRef}>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-500/20 via-orange-600/30 to-amber-500/20 border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
            <div className="absolute top-0 left-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-orange-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            <div className="flex-1 relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 relative">
                Готовы обсудить ваш проект?
              </h2>
              <p className="text-white/70 mb-8 relative">
                Оставьте почту — пришлём расчёт и примеры домов за 24 часа.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-md md:mx-0 mx-auto relative"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 min-h-[48px] px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="btn-glow min-h-[48px] px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold transition-all"
                >
                  Отправить
                </button>
              </form>
            </div>
            <div className="relative z-10 w-full md:w-[380px] flex-shrink-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img src={IMAGES.cta} alt="Проект дома" className="w-full h-56 md:h-72 object-cover"  />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            <div className="lg:col-span-2">
              <a href="#" className="flex items-center gap-2 text-white font-semibold mb-4">
                <Home className="w-6 h-6 text-amber-500" />
                Module Houses
              </a>
              <p className="text-white/60 text-sm max-w-xs">
                Модульные дома под ключ. Строительство за 2–3 месяца с гарантией и прозрачной сметой.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Продукт</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#features" className="hover:text-white">Преимущества</a></li>
                <li><a href="#how" className="hover:text-white">Как мы работаем</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Компания</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#" className="hover:text-white">О нас</a></li>
                <li><a href="#" className="hover:text-white">Контакты</a></li>
                <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Контакты</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 8 800 123-45-67</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@modulehouses.ru</li>
              </ul>
              <div className="flex gap-3 mt-4">
                <a href="#" className="text-white/60 hover:text-white transition" aria-label="Github"><Github className="w-5 h-5" /></a>
                <a href="#" className="text-white/60 hover:text-white transition" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-white/60 hover:text-white transition" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="text-white/60 hover:text-white transition" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-sm text-white/50">
            © {new Date().getFullYear()} Module Houses. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  )
}
