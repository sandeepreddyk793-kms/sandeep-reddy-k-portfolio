import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { skillsContent } from '../data/portfolioData'

const DESKTOP_PATH =
  'M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200'
const MOBILE_PATH = 'M 2,0 L 2,100'

const CARD_LAYOUTS = [
  {
    className: 'md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6',
    aosType: 'fade-left',
    aosDelay: 100,
  },
  {
    className: 'md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6',
    aosType: 'fade-right',
    aosDelay: 200,
  },
  {
    className: 'md:absolute md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3',
    aosType: 'fade-left',
    aosDelay: 300,
  },
  {
    className: 'md:absolute md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3',
    aosType: 'fade-right',
    aosDelay: 400,
  },
]

// Hanging tag card that turns red once the scrolling dashed line passes it
function TagCard({ number, title, text, className, aosDelay, aosType, pathLength, containerRef }) {
  const cardRef = useRef(null)
  const [isActive, setIsActive] = useState(false)

  useMotionValueEvent(pathLength, 'change', (latest) => {
    const cardEl = cardRef.current
    const containerEl = containerRef.current
    if (!cardEl || !containerEl) return

    const containerRect = containerEl.getBoundingClientRect()
    const cardRect = cardEl.getBoundingClientRect()
    const lineTip = latest * containerRect.height
    const cardTopRelative = cardRect.top - containerRect.top + 50

    setIsActive(lineTip >= cardTopRelative)
  })

  return (
    <div
      ref={cardRef}
      data-aos={aosType}
      data-aos-delay={aosDelay}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 transition-all duration-700 ${className} ${
        isActive
          ? 'bg-[#ff2a2a] shadow-[0_20px_50px_rgba(255,42,42,0.4)]'
          : 'bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
      }`}
    >
      {/* Punched hole circle at top of hanging tag */}
      <div className="flex justify-center pt-2">
        <span
          className={`w-5 h-5 rounded-full border transition-colors duration-700 ${
            isActive ? 'bg-white border-red-200' : 'bg-[#f4f4f4] border-gray-300'
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Inner panel */}
      <div
        className={`mt-8 p-8 min-h-[220px] rounded-[1.5rem] transition-colors duration-700 ${
          isActive ? 'bg-red-700/50 text-white' : 'bg-[#f4f4f4] text-gray-600'
        }`}
      >
        <span
          className={`font-serif italic text-3xl font-black transition-colors duration-700 ${
            isActive ? 'text-white/80' : 'text-gray-400'
          }`}
        >
          {number}
        </span>

        <h3
          className={`text-2xl font-black mt-2 transition-colors duration-700 ${
            isActive ? 'text-white' : 'text-gray-900'
          }`}
        >
          {title}
        </h3>

        <p
          className={`text-sm leading-relaxed mt-3 transition-colors duration-700 ${
            isActive ? 'text-red-50' : 'text-gray-600'
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  )
}

export default function Services() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  })

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1350px]">
        {/* Header block */}
        <div
          data-aos="fade-up"
          className="md:absolute top-10 left-0 md:w-[450px] z-20 mb-14 md:mb-0"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 border border-red-200 text-[#ff2a2a] text-xs font-bold uppercase tracking-widest mb-4">
            {skillsContent.badge}
          </span>

          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-gray-900">
              {skillsContent.heading}
            </h2>

            {/* Small hand-drawn arrow pointing toward the path */}
            <svg
              className="hidden md:block absolute -bottom-4 -right-6 w-8 h-8 text-[#ff2a2a]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10"
              />
            </svg>
          </div>

          <p className="text-gray-500 mt-5 text-sm md:text-base max-w-sm">
            {skillsContent.description}
          </p>
        </div>

        {/* Desktop curved scroll-reveal dashed SVG path */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <mask id="path-mask">
              <motion.path
                d={DESKTOP_PATH}
                fill="none"
                stroke="white"
                strokeWidth="20"
                style={{ pathLength }}
              />
            </mask>
          </defs>

          <path
            d={DESKTOP_PATH}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
          <path
            d={DESKTOP_PATH}
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
          />
        </svg>

        {/* Mobile vertical scroll-reveal dashed SVG path */}
        <svg
          className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-full pointer-events-none z-0"
          viewBox="0 0 4 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <mask id="path-mask-mobile">
              <motion.path
                d={MOBILE_PATH}
                fill="none"
                stroke="white"
                strokeWidth="20"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength }}
              />
            </mask>
          </defs>

          <path
            d={MOBILE_PATH}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={MOBILE_PATH}
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
            mask="url(#path-mask-mobile)"
          />
        </svg>

        {/* Hanging tag process cards */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10">
          {skillsContent.cards.map((card, index) => {
            const layout = CARD_LAYOUTS[index] || {
              className: '',
              aosType: 'fade-up',
              aosDelay: (index + 1) * 100,
            }

            return (
              <TagCard
                key={card.number}
                number={card.number}
                title={card.title}
                text={card.text}
                className={layout.className}
                aosDelay={layout.aosDelay}
                aosType={layout.aosType}
                pathLength={pathLength}
                containerRef={containerRef}
              />
            )
          })}
        </div>

        {/* Handwritten end note */}
        <p className="hidden md:block absolute top-[1250px] left-[60%] font-['Caveat',cursive] text-3xl text-gray-600 rotate-6 z-10 select-none">
          {skillsContent.endText}
        </p>
      </div>
    </section>
  )
}
