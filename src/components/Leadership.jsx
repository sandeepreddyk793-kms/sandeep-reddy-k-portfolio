import { leadershipList } from '../data/portfolioData'

function LeadershipItem({ item, index }) {
  const isEven = index % 2 === 0

  return (
    <div className="relative flex items-start md:items-center justify-between w-full">
      {/* Left slot: card on even indexes (desktop), spacer on odd */}
      <div
        className={`hidden md:block md:w-[45%] ${
          isEven ? 'text-right' : ''
        }`}
      >
        {isEven && (
          <div
            data-aos="fade-right"
            className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-colors duration-300 hover:border-red-500/30"
          >
            {item.badge && (
              <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[#ff2a2a] text-[10px] font-bold uppercase tracking-widest mb-3">
                {item.badge}
              </span>
            )}
            <h3 className="text-xl font-black text-white transition-colors duration-200 group-hover:text-[#ff2a2a]">
              {item.title}
            </h3>
            <p className="font-mono uppercase text-xs text-red-400 mt-1">{item.role}</p>
            <p className="text-white/60 text-sm leading-relaxed mt-3">{item.description}</p>
          </div>
        )}
      </div>

      {/* Glowing red dot on timeline */}
      <span
        className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#ff2a2a] border-4 border-[#0a0a0a] shadow-[0_0_16px_rgba(255,42,42,0.8)] z-10 top-6 md:top-auto"
        aria-hidden="true"
      />

      {/* Right slot: card on odd indexes (desktop) and all items on mobile */}
      <div
        className={`w-full pl-12 md:pl-0 md:w-[45%] ${
          isEven ? 'md:hidden' : 'md:text-left'
        }`}
      >
        <div
          data-aos={isEven ? 'fade-right' : 'fade-left'}
          className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-colors duration-300 hover:border-red-500/30"
        >
          {item.badge && (
            <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[#ff2a2a] text-[10px] font-bold uppercase tracking-widest mb-3">
              {item.badge}
            </span>
          )}
          <h3 className="text-xl font-black text-white transition-colors duration-200 group-hover:text-[#ff2a2a]">
            {item.title}
          </h3>
          <p className="font-mono uppercase text-xs text-red-400 mt-1">{item.role}</p>
          <p className="text-white/60 text-sm leading-relaxed mt-3">{item.description}</p>
        </div>
      </div>
    </div>
  )
}

export default function Leadership() {
  return (
    <section className="bg-[#0a0a0a] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden">
      {/* Top torn-paper divider from red section */}
      <svg
        className="absolute top-0 left-0 w-full h-12 md:h-20 rotate-180 -translate-y-[1px] block pointer-events-none"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#ff2a2a"
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"
        />
      </svg>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-[#ff2a2a] text-xs font-bold uppercase tracking-widest mb-4">
            Activities
          </span>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
            Leadership &amp; Engagement
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm md:text-base">
            Communities, initiatives, and collaborative roles outside the classroom.
          </p>
        </div>

        {/* Vertical timeline */}
        <div className="relative flex flex-col gap-10 md:gap-12">
          <div
            className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#ff2a2a] via-red-500/50 to-white/10"
            aria-hidden="true"
          />

          {leadershipList.map((item, index) => (
            <LeadershipItem key={`${item.title}-${item.role}`} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
