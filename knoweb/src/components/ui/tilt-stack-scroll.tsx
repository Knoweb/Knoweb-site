"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export type TiltStackCard = {
  title: string
  kicker?: string
  subtitle?: string
  description: string
  image: string
  alt?: string
  bullets?: string[]
  tags?: string[]
  price?: string
  priceNote?: string
  cta?: string
  href?: string
  accent?: string
}

export type TiltStackScrollProps = {
  cards: TiltStackCard[]
  eyebrow?: string
  heading?: string
  snap?: boolean
  className?: string
}

// #region pose
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export type Pose = { y: number; scale: number; rx: number; rz: number; shade: number; opacity: number }

export function pose(p: number, i: number, reduced: boolean): Pose {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1)
  const depth = clamp(p - i, 0, 3)
  if (reduced)
    return { y: 0, scale: 1, rx: 0, rz: 0, shade: Math.min(depth, 1) * 0.2, opacity: enter >= 1 ? 1 : enter }
  const e = easeOut(enter)
  return {
    y: (1 - e) * 115 + depth * 1.5,
    scale: (1 - depth * 0.04) * (0.95 + 0.05 * e),
    rx: (1 - e) * 14 - depth * 3,
    rz: (1 - e) * (i % 2 ? 2 : -2),
    shade: Math.min(depth, 2) * 0.25,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  }
}

export const toTransform = (q: Pose) =>
  "translate3d(0," + q.y.toFixed(3) + "%,0) perspective(1400px) rotateX(" + q.rx.toFixed(3) + "deg) rotateZ(" + q.rz.toFixed(3) + "deg) scale(" + q.scale.toFixed(4) + ")"

export const pad2 = (n: number) => (n < 10 ? "0" : "") + n
// #endregion

const SERIF = '"Outfit", "Inter", system-ui, -apple-system, sans-serif'
const MONO = 'ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace'

const CSS =
  ".tss-intro{padding:48px 24px 20px;max-width:1160px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center}" +
  ".tss-eyebrow{font:700 12.5px/1 " + MONO + ";letter-spacing:.2em;text-transform:uppercase;color:#004FEB;margin:0 0 12px}" +
  ".tss-h{font:800 clamp(30px,4.5vw,48px)/1.15 " + SERIF + ";letter-spacing:-.025em;margin:0;color:#0A192F}" +
  ".tss-h span{display:inline-block}" +
  ".tss-track{position:relative;width:100%}" +
  ".tss-stage{position:sticky;top:68px;display:flex;flex-direction:column;overflow:hidden;background:#F8FAFC;box-sizing:border-box;padding:16px 24px 32px;height:calc(100vh - 68px)}" +
  ".tss-bar-wrap{width:100%;max-width:1160px;margin:0 auto 12px;display:flex;align-items:center;justify-content:flex-end;gap:14px;flex-shrink:0}" +
  ".tss-count{font:600 13px/1 " + MONO + ";letter-spacing:.12em;color:#64748B;display:flex;align-items:center;gap:10px}" +
  ".tss-count b{font-weight:700;color:#0A192F;font-size:20px;letter-spacing:0}" +
  ".tss-rail{width:80px;height:3px;border-radius:2px;background:#E2E8F0;overflow:hidden}" +
  ".tss-rail i{display:block;height:100%;width:100%;background:#004FEB;transform-origin:0 50%;transform:scaleX(0)}" +
  ".tss-deck{position:relative;flex:1;width:100%;max-width:1160px;margin:0 auto;min-height:0;max-height:550px;z-index:10}" +
  ".tss-card{position:absolute;inset:0;border-radius:24px;overflow:hidden;transform-origin:50% 100%;will-change:transform;backface-visibility:hidden;background:#FFFFFF;color:#0A192F;" +
  "box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(15,23,42,.08),0 25px 60px -15px rgba(15,23,42,.15),0 10px 25px -10px rgba(0,79,235,.08)}" +
  ".tss-shade{position:absolute;inset:0;pointer-events:none;background:#0F172A;opacity:0;will-change:opacity;transition:opacity .1s linear;z-index:4}" +
  ".tss-layout{position:relative;z-index:2;height:100%;display:grid;grid-template-columns:1.15fr 0.85fr;box-sizing:border-box}" +
  ".tss-left{padding:clamp(22px,2.8vw,36px);display:flex;flex-direction:column;justify-content:space-between;background:#FFFFFF;overflow:hidden}" +
  ".tss-right{position:relative;overflow:hidden;background:#0A0F1D;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(20px,2.5vw,32px)}" +
  ".tss-right>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.9) contrast(1.05);transition:transform 0.4s ease}" +
  ".tss-right-grad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,15,29,0.05) 0%,rgba(10,15,29,0.7) 60%,rgba(10,15,29,0.95) 100%);pointer-events:none}" +
  ".tss-right-content{position:relative;z-index:3}" +
  ".tss-kicker{font:700 11.5px/1 " + MONO + ";letter-spacing:.18em;text-transform:uppercase;color:#004FEB;display:inline-flex;align-items:center;gap:8px}" +
  ".tss-kicker:before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor}" +
  ".tss-title{font:800 clamp(22px,2.5vw,32px)/1.18 " + SERIF + ";letter-spacing:-.02em;margin:6px 0 4px;color:#0A192F}" +
  ".tss-subtitle{font:600 13px/1.4 system-ui,sans-serif;color:#0284C7;margin-bottom:8px}" +
  ".tss-desc{font:400 clamp(12px,1.15vw,13.5px)/1.5 system-ui,sans-serif;color:#475569;margin:0 0 12px}" +
  ".tss-bullets{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;margin-bottom:12px}" +
  ".tss-bullet{display:flex;align-items:flex-start;gap:8px;font:500 11.5px/1.4 system-ui,sans-serif;color:#334155;background:#F8FAFC;border:1px solid #E2E8F0;padding:6px 10px;border-radius:8px}" +
  ".tss-bullet i{display:inline-block;width:5px;height:5px;border-radius:50%;background:#004FEB;margin-top:5px;flex-shrink:0}" +
  ".tss-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:10px;border-top:1px solid #E2E8F0;margin-top:auto}" +
  ".tss-price-label{font:600 10px/1 " + MONO + ";letter-spacing:.12em;text-transform:uppercase;color:#64748B;margin-bottom:2px}" +
  ".tss-price{font:800 clamp(17px,1.8vw,21px)/1 " + SERIF + ";color:#0A192F}" +
  ".tss-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 20px;border-radius:999px;background:#004FEB;color:#FFFFFF;font:600 12px/1 system-ui,sans-serif;letter-spacing:.02em;text-decoration:none;transition:all .2s ease;box-shadow:0 4px 15px rgba(0,79,235,0.3)}" +
  ".tss-btn:hover{background:#0034A1;color:#FFFFFF;transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,79,235,0.45)}" +
  "@media(min-width:881px){.tss-mobile-deck,.tss-mobile-nav{display:none!important}}" +
  "@media(max-width:880px){" +
  ".tss-track{display:none!important}" +
  ".tss-mobile-nav{display:flex!important;gap:8px;overflow-x:auto;padding:0 16px 20px;scrollbar-width:none;-webkit-overflow-scrolling:touch;max-width:680px;margin:0 auto}" +
  ".tss-mobile-nav::-webkit-scrollbar{display:none}" +
  ".tss-mobile-pill{flex-shrink:0;padding:8px 14px;border-radius:999px;background:#FFFFFF;border:1px solid #E2E8F0;font:600 11.5px/1 system-ui,sans-serif;color:#334155;text-decoration:none;box-shadow:0 1px 3px rgba(0,0,0,0.05);transition:all .2s ease}" +
  ".tss-mobile-pill:hover,.tss-mobile-pill:active{background:#004FEB;color:#FFFFFF;border-color:#004FEB}" +
  ".tss-mobile-deck{display:flex!important;flex-direction:column;gap:24px;padding:0 16px 64px;max-width:680px;margin:0 auto}" +
  ".tss-mobile-card{background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid rgba(15,23,42,0.08);box-shadow:0 10px 30px -10px rgba(15,23,42,0.08),0 1px 3px rgba(0,0,0,0.04);transition:transform .2s ease}" +
  ".tss-mobile-img-box{position:relative;width:100%;height:180px;overflow:hidden;background:#0A0F1D}" +
  ".tss-mobile-img{width:100%;height:100%;object-fit:cover;filter:brightness(0.9) contrast(1.05)}" +
  ".tss-mobile-img-grad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,15,29,0.1) 0%,rgba(10,15,29,0.85) 100%)}" +
  ".tss-mobile-img-overlay{position:absolute;inset:0;padding:16px;display:flex;flex-direction:column;justify-content:space-between;z-index:2}" +
  ".tss-mobile-kicker{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,0.22);backdrop-filter:blur(8px);color:#FFFFFF;font:700 10px/1 monospace;letter-spacing:.14em;text-transform:uppercase}" +
  ".tss-mobile-tags{display:flex;flex-wrap:wrap;gap:6px}" +
  ".tss-mobile-tag{padding:3px 8px;border-radius:6px;background:rgba(255,255,255,0.18);backdrop-filter:blur(6px);color:#FFFFFF;font:600 10px/1 system-ui,sans-serif;border:1px solid rgba(255,255,255,0.25)}" +
  ".tss-mobile-body{padding:20px 18px 22px}" +
  ".tss-mobile-title{font:800 22px/1.22 'Outfit','Inter',sans-serif;color:#0A192F;margin:0 0 4px}" +
  ".tss-mobile-sub{font:600 12.5px/1.4 system-ui,sans-serif;color:#0284C7;margin:0 0 10px}" +
  ".tss-mobile-desc{font:400 13px/1.55 system-ui,sans-serif;color:#475569;margin:0 0 16px}" +
  ".tss-mobile-bullets{display:flex;flex-direction:column;gap:8px;margin-bottom:18px}" +
  ".tss-mobile-bullet{display:flex;align-items:flex-start;gap:8px;font:500 11.5px/1.4 system-ui,sans-serif;color:#334155;background:#F8FAFC;border:1px solid #E2E8F0;padding:8px 12px;border-radius:10px}" +
  ".tss-mobile-bullet i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-top:5px;flex-shrink:0}" +
  ".tss-mobile-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid #E2E8F0}" +
  ".tss-mobile-price-note{font:600 10px/1 monospace;letter-spacing:.1em;text-transform:uppercase;color:#64748B;margin-bottom:2px}" +
  ".tss-mobile-price{font:800 17px/1 'Outfit','Inter',sans-serif;color:#0A192F}" +
  ".tss-mobile-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 18px;border-radius:999px;background:#004FEB;color:#FFFFFF;font:600 12px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 15px rgba(0,79,235,0.3)}" +
  "}"

export function TiltStackScroll({
  cards,
  eyebrow = "Capabilities & Deliverables",
  heading = "Our Engineering Disciplines",
  snap = false,
  className = "",
}: TiltStackScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([])
  const countRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // On mobile devices (<= 880px), bypass ScrollTrigger for smooth native touch scrolling
    if (typeof window !== "undefined" && window.innerWidth <= 880) {
      return
    }

    gsap.registerPlugin(ScrollTrigger)

    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage || !cards.length) return

    const count = cards.length
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const cardStep = Math.min(window.innerHeight * 0.85, 750)
    const totalScroll = cardStep * (count - 1)
    track.style.height = `calc(100vh + ${totalScroll}px)`

    const apply = (p: number) => {
      for (let i = 0; i < count; i++) {
        const c = cardRefs.current[i]
        const s = shadeRefs.current[i]
        if (!c) continue

        const q = pose(p, i, reduced)
        c.style.transform = toTransform(q)
        c.style.opacity = String(q.opacity)
        if (s) s.style.opacity = String(q.shade)
      }

      if (countRef.current) {
        const cur = Math.min(Math.floor(p) + 1, count)
        countRef.current.textContent = pad2(cur)
      }

      if (barRef.current) {
        const prog = count > 1 ? p / (count - 1) : 1
        barRef.current.style.transform = `scaleX(${clamp(prog, 0, 1)})`
      }
    }

    apply(0)

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top 68px",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress * (count - 1)
        apply(p)
      },
      snap: snap
        ? {
            snapTo: (v) => Math.round(v * (count - 1)) / (count - 1),
            duration: { min: 0.2, max: 0.5 },
            ease: "power2.out",
          }
        : undefined,
    })

    ScrollTrigger.refresh()

    const handleResize = () => {
      if (window.innerWidth <= 880) {
        st.kill()
      } else {
        ScrollTrigger.refresh()
      }
    }
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      st.kill()
    }
  }, [cards, snap])

  return (
    <div ref={rootRef} className={`tss-root ${className}`}>
      <style>{CSS}</style>

      {/* Standalone Intro Section (Natural page flow - scrolls away completely before or as card deck pins!) */}
      <div className="tss-intro">
        <p className="tss-eyebrow">{eyebrow}</p>
        <h2 className="tss-h">
          <span>{heading}</span>
        </h2>
      </div>

      <div ref={trackRef} className="tss-track">
        <div ref={stageRef} className="tss-stage">
          {/* Subtle Progress Bar & Counter only on the sticky stage */}
          <div className="tss-bar-wrap">
            <div className="tss-count">
              <span>
                <b ref={countRef}>01</b> / {pad2(cards.length)}
              </span>
            </div>
            <div className="tss-rail">
              <i ref={barRef} />
            </div>
          </div>

          <div className="tss-deck">
            {cards.map((card, i) => (
              <div
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                className="tss-card"
                style={{ zIndex: i + 1 }}
              >
                <div
                  ref={(el) => {
                    shadeRefs.current[i] = el
                  }}
                  className="tss-shade"
                />

                <div className="tss-layout">
                  {/* Left Column: Crisp White Card */}
                  <div className="tss-left">
                    <div>
                      {card.kicker && <div className="tss-kicker">{card.kicker}</div>}
                      <h3 className="tss-title">{card.title}</h3>
                      {card.subtitle && <p className="tss-subtitle">{card.subtitle}</p>}
                      <p className="tss-desc">{card.description}</p>

                      {card.bullets && card.bullets.length > 0 && (
                        <div className="tss-bullets">
                          {card.bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="tss-bullet">
                              <i />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="tss-foot">
                      <div>
                        {card.priceNote && <div className="tss-price-label">{card.priceNote}</div>}
                        <div className="tss-price">{card.price || "Custom Scope"}</div>
                      </div>

                      {card.href && (
                        <a href={card.href} className="tss-btn">
                          {card.cta || "Discuss Scope"}
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Visual Art Panel */}
                  <div className="tss-right">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={card.image} alt={card.alt || card.title} />
                    <div className="tss-right-grad" />
                    <div className="tss-right-content">
                      {card.tags && card.tags.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                          {card.tags.map((t, idx) => (
                            <span
                              key={idx}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                padding: '4px 10px',
                                borderRadius: '999px',
                                background: 'rgba(255,255,255,0.18)',
                                backdropFilter: 'blur(10px)',
                                color: '#FFFFFF',
                                fontSize: '11px',
                                fontWeight: 600,
                                border: '1px solid rgba(255,255,255,0.25)',
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                      <div style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: 500 }}>
                        Enterprise Ready Delivery · Knoweb Engineering
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile View: Dedicated Smooth Touch Cards (< 880px) ── */}
      <div className="tss-mobile-nav">
        {cards.map((c, i) => (
          <a key={i} href={`#service-card-${i}`} className="tss-mobile-pill">
            {pad2(i + 1)} {c.title.split('&')[0].trim()}
          </a>
        ))}
      </div>

      <div className="tss-mobile-deck">
        {cards.map((card, i) => (
          <div key={i} id={`service-card-${i}`} className="tss-mobile-card">
            <div className="tss-mobile-img-box">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.image} alt={card.title} className="tss-mobile-img" />
              <div className="tss-mobile-img-grad" />
              <div className="tss-mobile-img-overlay">
                <div>
                  {card.kicker && <span className="tss-mobile-kicker">{pad2(i + 1)} • {card.kicker}</span>}
                </div>
                {card.tags && card.tags.length > 0 && (
                  <div className="tss-mobile-tags">
                    {card.tags.slice(0, 3).map((tag, tIdx) => (
                      <span key={tIdx} className="tss-mobile-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="tss-mobile-body">
              <h3 className="tss-mobile-title">{card.title}</h3>
              {card.subtitle && <p className="tss-mobile-sub">{card.subtitle}</p>}
              <p className="tss-mobile-desc">{card.description}</p>

              {card.bullets && card.bullets.length > 0 && (
                <div className="tss-mobile-bullets">
                  {card.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="tss-mobile-bullet">
                      <i style={{ background: card.accent || '#004FEB' }} />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="tss-mobile-foot">
                <div>
                  <div className="tss-mobile-price-note">{card.priceNote || 'ENGAGEMENT MODEL'}</div>
                  <div className="tss-mobile-price">{card.price || 'Custom Scope'}</div>
                </div>

                {card.href && (
                  <a href={card.href} className="tss-mobile-btn">
                    <span>{card.cta || 'Discuss Scope'}</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
