import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { emailjsConfig, personalInfo, socialLinks } from '../data/portfolioData'

const PLACEHOLDER_IDS = {
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
}

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const timerRef = useRef(null)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  // Clear pending status reset timer if component unmounts
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  // Parallax vertical drift for the oversized background "Contact" label
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '30%'])

  const scheduleReset = (delayMs) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setStatus('idle')
    }, delayMs)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    setStatus('sending')

    const formEl = formRef.current
    const firstName = formEl?.querySelector('#firstName')?.value.trim() || ''
    const lastName = formEl?.querySelector('#lastName')?.value.trim() || ''
    const email = formEl?.querySelector('#email')?.value.trim() || ''
    const message = formEl?.querySelector('#message')?.value.trim() || ''

    if (!firstName || !email || !message) {
      setStatus('error')
      scheduleReset(3000)
      return
    }

    const { serviceId, templateId, publicKey } = emailjsConfig
    const isConfigured = Boolean(
      serviceId &&
        templateId &&
        publicKey &&
        serviceId !== PLACEHOLDER_IDS.serviceId &&
        templateId !== PLACEHOLDER_IDS.templateId &&
        publicKey !== PLACEHOLDER_IDS.publicKey
    )

    if (!isConfigured) {
      const fullName = `${firstName} ${lastName}`.trim()
      const subject = `Portfolio Contact from ${fullName}`
      const body = `From: ${fullName}\nEmail: ${email}\n\n${message}`
      window.open(
        `mailto:${personalInfo.emails.primary}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        '_blank'
      )
      setStatus('success')
      formEl.reset()
      scheduleReset(3000)
      return
    }

    try {
      const emailjs = await import('@emailjs/browser')
      await emailjs.sendForm(serviceId, templateId, formEl, publicKey)
      setStatus('success')
      formEl.reset()
    } catch (error) {
      console.error(error)
      setStatus('error')
    }

    scheduleReset(4000)
  }

  const buttonClasses =
    status === 'sending'
      ? 'bg-white/20 border-white/30 text-white/80 cursor-wait'
      : status === 'success'
        ? 'bg-green-600 border-green-500 text-white'
        : status === 'error'
          ? 'bg-red-900 border-red-800 text-white'
          : 'group bg-transparent border-white text-white hover:bg-white hover:text-[#ff2a2a]'

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 border-t border-gray-900"
    >
      {/* Oversized parallax background word (not an h1 — Hero owns the page h1) */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 right-0 pointer-events-none z-0 flex justify-center"
        aria-hidden="true"
      >
        <div
          className="text-[25vw] leading-[0.75] font-black uppercase tracking-tighter select-none scale-y-[1.6] origin-top text-white/90 whitespace-nowrap"
          style={{ fontFamily: "'Impact','Arial Black',sans-serif" }}
        >
          Contact
        </div>
      </motion.div>

      {/* Right-aligned red contact card */}
      <div
        data-aos="fade-up"
        className="bg-[#ff2a2a] w-full md:w-[85%] lg:w-[75%] ml-auto p-8 md:p-16 relative z-10"
      >
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
            Reach Me
          </span>

          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/30 text-white text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#ff2a2a] transition-colors duration-200"
            >
              DM on Instagram
            </a>
          )}
        </div>

        {/* Contact form */}
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-12 mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            {/* Left column: name & email inputs */}
            <div className="flex flex-col gap-8">
              <input
                id="firstName"
                name="first_name"
                type="text"
                required
                placeholder="First Name *"
                aria-label="First Name"
                className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />

              <input
                id="lastName"
                name="last_name"
                type="text"
                placeholder="Last Name"
                aria-label="Last Name"
                className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />

              <input
                id="email"
                name="user_email"
                type="email"
                required
                placeholder="Email Address *"
                aria-label="Email Address"
                className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />
            </div>

            {/* Right column: message textarea */}
            <div className="flex flex-col">
              <textarea
                id="message"
                name="message"
                required
                placeholder="Your Message *"
                aria-label="Your Message"
                className="w-full flex-1 min-h-[120px] resize-none bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Bottom row: consent, note, urgent email, submit */}
          <div className="flex flex-col gap-6">
            <label className="flex items-start gap-3 text-sm text-white/90 cursor-pointer">
              <input
                type="checkbox"
                required
                className="mt-1 h-4 w-4 accent-black shrink-0"
              />
              <span>
                I give permission to use this information to respond to my inquiry.
              </span>
            </label>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="text-xs md:text-sm text-white/85 space-y-1 max-w-md">
                <p>
                  Your message will be sent directly to my inbox. I typically respond
                  within 24-48 hours.
                </p>
                <p>
                  Urgent? Email me at{' '}
                  <a
                    href={`mailto:${personalInfo.emails.primary}`}
                    className="font-bold underline underline-offset-4 hover:text-black transition-colors"
                  >
                    {personalInfo.emails.primary}
                  </a>
                </p>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full border text-sm font-bold uppercase tracking-wider transition-all duration-300 w-fit cursor-pointer ${buttonClasses}`}
              >
                {status === 'sending' && (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    <span>Sending...</span>
                  </>
                )}

                {status === 'success' && <span>Sent Successfully ✓</span>}

                {status === 'error' && <span>Failed — Try Again</span>}

                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-6-6l6 6-6 6"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
