import { Container } from './styles'
import { HugeiconsIcon } from '@hugeicons/react'
import React, { useEffect, useRef, useState } from 'react'
import {
  AiComputerIcon,
  ToolsIcon,
  ArtificialIntelligence01Icon,
  AiCloud02Icon
} from '@hugeicons/core-free-icons'

const Details = () => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const innerRef = useRef<HTMLDivElement | null>(null)
  const scaleWrapRef = useRef<HTMLDivElement | null>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (!containerRef.current || !innerRef.current) return

    let raf = 0

    const computeScale = () => {
      const container = containerRef.current
      const inner = innerRef.current
      const wrap = scaleWrapRef.current
      if (!container || !inner || !wrap) return
      // measure natural height of inner content (untransformed)
      const innerH = inner.scrollHeight
      const containerH = container.clientHeight
      if (!innerH || !containerH) return
      const allowedH = containerH * 0.8
      const newScale = Math.min(1, allowedH / innerH)

      // apply visual scale to the inner content
      inner.style.transform = `scale(${newScale})`
      inner.style.transformOrigin = 'top center'

      // IMPORTANT: set the wrapper height to the visual (scaled) height so layout uses the scaled size
      const visualH = Math.ceil(innerH * newScale)
      wrap.style.height = `${visualH}px`

      if (Math.abs(newScale - scale) > 0.005) setScale(newScale)
    }

    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(computeScale)
    }

    // initial compute
    schedule()

    // observe resize of container and window
    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => schedule())
      if (containerRef.current) ro.observe(containerRef.current)
      if (innerRef.current) ro.observe(innerRef.current)
      if (scaleWrapRef.current) ro.observe(scaleWrapRef.current)
    }

    // observe DOM changes inside inner (AOS / icon SVG load etc.)
    const mo = new MutationObserver(() => schedule())
    if (innerRef.current) {
      mo.observe(innerRef.current, {
        childList: true,
        subtree: true,
        attributes: true
      })
    }

    window.addEventListener('orientationchange', schedule)
    window.addEventListener('resize', schedule)

    return () => {
      cancelAnimationFrame(raf)
      if (ro) ro.disconnect()
      mo.disconnect()
      window.removeEventListener('orientationchange', schedule)
      window.removeEventListener('resize', schedule)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // gradient follow (opposite) mouse movement
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    let raf = 0

    const handleMove = (ev: MouseEvent | TouchEvent) => {
      const e = ev as MouseEvent
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        let clientX = 0
        let clientY = 0

        if ('touches' in ev && ev.touches && ev.touches[0]) {
          clientX = ev.touches[0].clientX
          clientY = ev.touches[0].clientY
        } else if ('clientX' in e) {
          clientX = e.clientX
          clientY = e.clientY
        }

        const nx = (clientX - rect.left) / rect.width
        const ny = (clientY - rect.top) / rect.height
        const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
        const invX = 1 - clamp01(nx)
        const invY = 1 - clamp01(ny)

        // Avoid hitting exact 0%/100% stops (these create hard lines at extremes)
        // Map into a safe inner range [0.06, 0.94] (6%..94%) so gradient never shows hard edge
        const clampRange = (v: number, min = 0.06, max = 0.94) => {
          return Math.max(min, Math.min(max, v))
        }

        // keep horizontal movement roomy but tighten vertical to avoid top-edge artifact
        const gx = clampRange(invX, 0.06, 0.94)
        const gy = clampRange(invY, 0.12, 0.88)

        el.style.setProperty('--g-x', `${gx * 100}%`)
        el.style.setProperty('--g-y', `${gy * 100}%`)
      })
    }
    // attach listeners to the window and to the element for leave/reset
    const reset = () => {
      el.style.setProperty('--g-x', `50%`)
      el.style.setProperty('--g-y', `50%`)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('touchmove', handleMove, { passive: true })
    el.addEventListener('mouseleave', reset)
    window.addEventListener('touchend', reset)

    // set initial center
    reset()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('touchmove', handleMove)
      el.removeEventListener('mouseleave', reset)
      window.removeEventListener('touchend', reset)
    }
  }, [])

  return (
    <Container id="repositorios" className="inicio" ref={containerRef}>
      <div className="scale-wrap" ref={scaleWrapRef}>
        <div
          className="inner"
          data-aos="fade-up"
          data-aos-duration="1000"
          ref={innerRef}
        >
          <h2 className="section-title">
            Desenvolvimento
            <br />
            Completo
          </h2>

          <div className="services" aria-hidden={false}>
            <div className="service" data-aos="fade-up" data-aos-delay="50">
              <div className="icon-wrap">
                <div className="float">
                  <HugeiconsIcon icon={AiComputerIcon} aria-hidden="true" />
                </div>
              </div>
              <div className="service-title">
                Sites , Sistemas, Softwares & Apps completos
              </div>
            </div>

            <div className="service" data-aos="fade-up" data-aos-delay="150">
              <div className="icon-wrap">
                <div className="float">
                  <HugeiconsIcon icon={ToolsIcon} aria-hidden="true" />
                </div>
              </div>
              <div className="service-title">Automações & APIs</div>
            </div>

            <div className="service" data-aos="fade-up" data-aos-delay="250">
              <div className="icon-wrap">
                <div className="float">
                  <HugeiconsIcon
                    icon={ArtificialIntelligence01Icon}
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="service-title">IA & Fluxos</div>
            </div>

            <div className="service" data-aos="fade-up" data-aos-delay="350">
              <div className="icon-wrap">
                <div className="float">
                  <HugeiconsIcon icon={AiCloud02Icon} aria-hidden="true" />
                </div>
              </div>
              <div className="service-title">Infraestrutura & Hospedagem</div>
            </div>
          </div>

          <a
            className="cta contact-cta"
            href="https://wa.me/5519988481818"
            target="_blank"
            rel="noreferrer"
          >
            <span>Fale Comigo</span>
            <svg width="15px" height="10px" viewBox="0 0 13 10">
              <path d="M1,5 L11,5"></path>
              <polyline points="8 1 12 5 8 9"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </Container>
  )
}

export default Details
