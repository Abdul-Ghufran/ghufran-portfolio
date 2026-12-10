import { useRef, useState } from 'react'
import { FaLinkedin, FaGithub, FaWhatsapp, FaMedium } from 'react-icons/fa6'
import { SiHuggingface } from 'react-icons/si'
import { profile, certifications } from '../data/profile'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'

/** Pulls an element toward the cursor while hovered. */
function Magnetic({ children }: { children: React.ReactElement }) {
  const ref = useRef<HTMLSpanElement>(null)
  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3' })
  }
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.35)' })
  return (
    <span className="magnetic" ref={ref} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  )
}

export function Certifications() {
  return (
    <section className="section certs" id="certifications">
      <h2 className="section-title small">Certifications</h2>
      <ul className="cert-list">
        {certifications.map((c) => (
          <li key={c.href}>
            <a href={c.href} target="_blank" rel="noreferrer" data-cursor="Verify">
              <span className="cert-name">{c.name}</span>
              <span className="cert-by">{c.by}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  useGSAP(
    () => {
      gsap.from('.contact-line span', {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact-big', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact" ref={root} data-shape="5">
      <h2 className="contact-big">
        <span className="contact-line mask">
          <span>Have a problem</span>
        </span>
        <span className="contact-line mask">
          <span>an agent should solve?</span>
        </span>
      </h2>
      <p className="contact-sub">
        I am open to AI/ML engineering, full-stack and automation roles, internships and freelance work. Replies usually within a day.
      </p>

      <div className="contact-actions">
        <Magnetic>
          <a className="btn btn-big" href={`mailto:${profile.email}?subject=Hello%20Ghufran`} data-cursor="Write">
            Email me
          </a>
        </Magnetic>
        <button className="contact-copy" onClick={copy}>
          {copied ? 'Copied to clipboard' : profile.email}
        </button>
        <a className="btn btn-ghost" href={profile.resume} download>
          Download résumé
        </a>
      </div>

      <ul className="socials">
        {[
          { href: profile.github, label: 'GitHub', Icon: FaGithub },
          { href: profile.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
          { href: profile.whatsapp, label: 'WhatsApp', Icon: FaWhatsapp },
          { href: profile.medium, label: 'Medium', Icon: FaMedium },
          { href: profile.huggingface, label: 'Hugging Face', Icon: SiHuggingface },
        ].map(({ href, label, Icon }) => (
          <li key={label}>
            <Magnetic>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label} data-cursor={label}>
                <Icon />
              </a>
            </Magnetic>
          </li>
        ))}
      </ul>

      <footer className="footer">
        <span>Designed and built by {profile.name}, 2026.</span>
        <span>React, Three.js, GSAP and a lot of particles.</span>
        <button className="link-btn" onClick={() => scrollToTarget(0)}>
          Back to top
        </button>
      </footer>
    </section>
  )
}
