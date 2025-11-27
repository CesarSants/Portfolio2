import styled from 'styled-components'
import { cores, fonts } from '../../styles'

export const Container = styled.main`
  width: 100%;
  height: 100dvh;
  /* default float animation tuning: more ample and faster */
  --float-duration: 4s;
  --float-amplitude: -16px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: transparent;

  .inner {
    width: min(1200px, 96%);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem 1rem;
    /* ensure inner can't exceed 80% of viewport height (80vh) so stacked items fit
       and leave 10vh margin top and bottom when centered */
    max-height: 80dvh;
    box-sizing: border-box;
    transition: transform 180ms ease-out;
  }

  .scale-wrap {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    /* height will be set programmatically to the visual (scaled) height */
    overflow: visible;
  }

  .section-title {
    font-family: ${fonts.fontPequena};
    font-size: clamp(2rem, 3.5vw, 3.6rem);
    line-height: 1.03;
    font-weight: 800;
    margin: 0;
    /* dynamic gradient background: position updated by JS via --g-x / --g-y
       background-position is inverted relative to mouse movement. Use a larger
       background-size and more saturated stops so the color never collapses
       to pure white when moved. */
    /* Two repeating colorful layers so colors repeat infinitely and both axes affect color.
       Layer A: horizontal repeating colors. Layer B: vertical repeating colors. Both layers
       respond to --g-x and --g-y; layer B is offset for depth. */
    /* Two smooth layers (horizontal + vertical) using the same palette. Each
         layer uses broad stops so transitions are gradual and two colors remain
         visible; layers blend together for a 3D-like result. */
    background-image: linear-gradient(
        90deg,
        rgba(78, 194, 255, 0.98) 0%,
        rgba(78, 194, 255, 0.4) 35%,
        rgba(124, 160, 255, 0.45) 50%,
        rgba(196, 168, 255, 0.45) 65%,
        rgba(255, 211, 110, 0.98) 100%
      ),
      linear-gradient(
        180deg,
        rgba(78, 194, 255, 0.98) 0%,
        rgba(124, 160, 255, 0.6) 22%,
        rgba(196, 168, 255, 0.55) 44%,
        rgba(255, 211, 110, 0.55) 66%,
        rgba(196, 168, 255, 0.6) 82%,
        rgba(196, 168, 255, 0.98) 100%
      );
    background-repeat: no-repeat, no-repeat;
    /* large background-size so motion reveals broad smooth color shifts; vertical slightly larger */
    background-size: 300% 300%, 380% 380%;
    /* both layers follow both axes; second layer slightly offset for depth and reduced multiplier to avoid extremes */
    background-position: var(--g-x, 50%) var(--g-y, 50%),
      calc(var(--g-x, 50%) * 0.75) calc(var(--g-y, 50%) * 1.1);
    background-blend-mode: screen;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    will-change: background-position;
    /* slower transition for smoother perception */
    transition: background-position 700ms cubic-bezier(0.22, 0.9, 0.2, 1);
    /* give the text a stronger subtle glow so the gradient pop more */
    text-shadow: 0 12px 34px rgba(78, 194, 255, 0.1),
      0 6px 18px rgba(168, 160, 255, 0.07);
    /* fallback lighter shadow preserved above */
  }

  .services {
    display: flex;
    gap: clamp(1rem, 3vw, 2.5rem);
    width: 100%;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    padding: 0 1rem;
  }

  .service {
    flex: 1 1 200px;
    max-width: 280px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    transition: transform 0.3s ease;
  }

  .icon-wrap {
    width: clamp(80px, 16vw, 160px);
    height: clamp(80px, 16vw, 160px);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 20px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.04),
      rgba(255, 255, 255, 0.02)
    );
    box-shadow: 0 6px 22px rgba(2, 6, 23, 0.35),
      inset 0 1px 0 rgba(255, 255, 255, 0.02);
    position: relative;
    overflow: visible;
  }

  /* moving gradient overlay for icons (follows --g-x / --g-y). Uses a subtle
     layered gradient and blend-mode so icons keep their white core while
     receiving a colored rim/glow that moves with the pointer. */
  .icon-wrap::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    /* same palette layers as the title, but much lower opacity */
    background-image: linear-gradient(
        90deg,
        rgba(78, 194, 255, 0.98) 0%,
        rgba(78, 194, 255, 0.4) 35%,
        rgba(124, 160, 255, 0.45) 50%,
        rgba(196, 168, 255, 0.45) 65%,
        rgba(255, 211, 110, 0.98) 100%
      ),
      linear-gradient(
        180deg,
        rgba(78, 194, 255, 0.98) 0%,
        rgba(124, 160, 255, 0.6) 22%,
        rgba(196, 168, 255, 0.55) 44%,
        rgba(255, 211, 110, 0.55) 66%,
        rgba(196, 168, 255, 0.6) 82%,
        rgba(196, 168, 255, 0.98) 100%
      );
    background-repeat: no-repeat, no-repeat;
    background-size: 260% 260%, 320% 320%;
    background-position: var(--g-x, 50%) var(--g-y, 50%),
      calc(var(--g-x, 50%) * 0.75) calc(var(--g-y, 50%) * 1.1);
    background-blend-mode: screen;
    opacity: 0.14;
    transition: background-position 700ms cubic-bezier(0.22, 0.9, 0.2, 1),
      opacity 220ms ease;
    will-change: background-position, opacity;
    transform: translateZ(0);
  }

  .float {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: floatY var(--float-duration, 3.6s) ease-in-out infinite;
  }

  @keyframes floatY {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(var(--float-amplitude, -16px));
    }
    100% {
      transform: translateY(0);
    }
  }

  .service:nth-child(1) .float {
    animation-delay: 0s;
  }
  .service:nth-child(2) .float {
    animation-delay: -1.6s;
  }
  .service:nth-child(3) .float {
    animation-delay: -3.2s;
  }
  .service:nth-child(4) .float {
    animation-delay: -4.8s;
  }

  .float i,
  .float svg {
    font-size: clamp(2rem, 6.5vw, 4.6rem);
    width: clamp(2rem, 6.5vw, 4.6rem);
    height: auto;
    color: #ffffff;
    transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.2, 1),
      filter 0.35s ease, text-shadow 0.35s ease;
    filter: drop-shadow(0 6px 24px rgba(62, 121, 247, 0.22));
    /* subtle stroke/glow */
    text-shadow: 0 6px 20px rgba(62, 121, 247, 0.12),
      0 0 24px rgba(78, 194, 255, 0.06);
    display: block;
  }

  .service:hover .float i,
  .service:hover .float svg {
    transform: scale(1.18);
    filter: drop-shadow(0 10px 34px rgba(231, 252, 0, 0.12));
    text-shadow: 0 12px 40px rgba(231, 252, 0, 0.08),
      0 0 36px rgba(78, 194, 255, 0.08);
  }

  .service-title {
    font-size: clamp(0.9rem, 1.1vw, 1.1rem);
    color: #d6d9ff;
    line-height: 1.3;
    text-align: center;
    max-width: 260px;
    font-weight: 600;
    text-shadow: 0 3px 12px rgba(2, 6, 23, 0.45);
  }

  .contact-cta {
    margin-top: 0.5rem;
    padding: 16px 26px;
    border-radius: 40px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    /* dynamic gradient layers controlled by --g-x / --g-y, with a fallback solid gradient */
    background-image: linear-gradient(
        90deg,
        rgba(62, 121, 247, 0.96) 0%,
        rgba(114, 142, 111, 0.92) 100%
      ),
      linear-gradient(
        90deg,
        rgba(78, 194, 255, 0.9) 0%,
        rgba(124, 160, 255, 0.6) 35%,
        rgba(255, 211, 110, 0.9) 100%
      );
    background-repeat: no-repeat, no-repeat;
    background-size: 220% 220%, 300% 300%;
    background-position: var(--g-x, 50%) var(--g-y, 50%),
      calc(var(--g-x, 50%) * 0.8) calc(var(--g-y, 50%) * 0.9);
    background-blend-mode: screen, normal;
    transition: background-position 420ms cubic-bezier(0.22, 0.9, 0.2, 1);
  }

  .contact-cta span {
    font-family: ${fonts.fontPequena};
    font-weight: 700;
    /* highlight color for emphasis */
    color: #ffd366;
    font-size: 1rem;
    /* stronger text shadow to make the CTA pop */
    text-shadow: 0 6px 18px rgba(255, 211, 110, 0.12),
      0 2px 6px rgba(2, 6, 23, 0.45);
    transition: color 220ms ease, text-shadow 220ms ease;
  }

  .contact-cta svg path,
  .contact-cta svg polyline {
    /* highlight arrow with same accent color and a soft glow */
    stroke: #ff4da6;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    fill: none;
    /* subtle dark shadow plus a faint pink rim */
    filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.28))
      drop-shadow(0 0 6px rgba(255, 77, 166, 0.08));
    transition: stroke 220ms ease, filter 220ms ease;
  }

  .contact-cta:hover span {
    /* slightly brighter on hover */
    color: #fff1c6;
    text-shadow: 0 10px 30px rgba(255, 211, 110, 0.18),
      0 4px 12px rgba(2, 6, 23, 0.5);
  }

  .contact-cta:hover svg path,
  .contact-cta:hover svg polyline {
    /* strong orange glow on hover (only for the arrow) */
    stroke: #ff6a00;
    filter: drop-shadow(0 10px 28px rgba(255, 106, 0, 0.22))
      drop-shadow(0 0 10px rgba(255, 106, 0, 0.14));
  }

  /* More prominent arrow: larger, round stroke, subtle motion and a glowing disk */
  .contact-cta {
    position: relative;
    overflow: visible;
  }

  .contact-cta svg {
    width: 20px;
    height: 14px;
    display: block;
    transition: transform 260ms cubic-bezier(0.22, 0.9, 0.2, 1),
      filter 220ms ease;
    will-change: transform, filter;
  }

  .contact-cta svg path,
  .contact-cta svg polyline {
    stroke: #ff4da6;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    fill: none;
    filter: drop-shadow(0 8px 22px rgba(0, 0, 0, 0.22))
      drop-shadow(0 0 8px rgba(255, 77, 166, 0.08));
    transition: stroke 220ms ease, filter 220ms ease;
  }

  .contact-cta:hover svg {
    transform: translateX(6px) rotate(2deg);
  }

  /* small glowing disk behind the arrow when hovered */
  .contact-cta::after {
    content: '';
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%) scale(0.9);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    pointer-events: none;
    background: radial-gradient(
      circle at 35% 30%,
      rgba(255, 211, 110, 0.2),
      rgba(255, 211, 110, 0.06) 45%,
      transparent 60%
    );
    opacity: 0;
    transition: opacity 220ms ease, transform 220ms ease;
    z-index: 0;
  }

  .contact-cta:hover::after {
    opacity: 1;
    transform: translateY(-50%) scale(1);
  }

  /* ensure SVG sits above the glow */
  .contact-cta svg {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 880px) {
    .services {
      justify-content: center;
      gap: 1.2rem;
    }
    .service {
      max-width: 48%;
    }
    .section-title {
      font-size: clamp(1.6rem, 6vw, 2.6rem);
    }
  }

  @media (max-width: 480px) {
    /* reduce paddings/gaps and sizes on small screens so stacked items fit in 100vh */
    /* slightly faster but lower amplitude on small screens for readability */
    /* --float-duration: 3.2s;
    --float-amplitude: -14px; */
    .inner {
      padding: 1rem 0.75rem;
      gap: 1rem;
      max-height: calc(100dvh - 1rem);
    }

    .service {
      max-width: 100%;
      gap: 0.6rem;
      padding: 0.25rem 0;
    }

    .services {
      gap: 0.8rem;
      padding: 0 0.5rem;
    }

    .section-title {
      font-size: 1.6rem;
      margin-bottom: 0.2rem;
    }

    .float i,
    .float svg {
      font-size: clamp(1.6rem, 6.5vw, 3.6rem);
      width: clamp(1.6rem, 6.5vw, 3.6rem);
    }

    .icon-wrap {
      width: clamp(72px, 18vw, 120px);
      height: clamp(72px, 18vw, 120px);
    }

    .contact-cta {
      padding: 12px 18px;
      margin-top: 0.25rem;
    }
  }

  /* If viewport height is small, reduce vertical spacing to fit everything */
  @media (max-height: 720px) {
    /* reduce amplitude on short viewports to avoid large visual overflow */
    /* --float-amplitude: -14px; */
    .inner {
      gap: 0.9rem;
      padding: 1rem 0.75rem;
      max-height: calc(100dvh - 0.5rem);
    }

    .section-title {
      font-size: clamp(1.4rem, 4.5vw, 2.2rem);
    }

    .services {
      gap: 0.6rem;
    }

    .float i,
    .float svg {
      font-size: clamp(1.4rem, 5.5vw, 3.2rem);
    }
  }
`
