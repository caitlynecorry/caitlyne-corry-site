import Link from "next/link";
import { WORDMARK_STROKES, WORDMARK_VIEWBOX } from "@/lib/wordmark";

/** Runs before first paint: the drawing plays once per browser session, then stays on the page. */
const SESSION_GATE = `(function(){try{var s=document.currentScript.previousElementSibling;if(!sessionStorage.getItem('wordmark-drawn')){s.setAttribute('data-draw','play');sessionStorage.setItem('wordmark-drawn','1');}}catch(e){}})();`;

/** Handwritten charcoal masthead. The site has one page, so there is no navigation. */
export function SiteHeader(_props: { active?: string } = {}) {
  const { width, height } = WORDMARK_VIEWBOX;

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-page items-center justify-between gap-6 px-6 pb-2 pt-5 md:px-12 md:pt-6">
      <Link
        href="/"
        className="block w-[min(100%,780px)]"
        aria-label="Caitlyne Corry, home"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="wordmark block h-auto w-full overflow-visible"
          aria-hidden="true"
          focusable="false"
          suppressHydrationWarning
        >
          <defs>
            <filter
              id="wordmark-charcoal"
              x="-2%"
              y="-10%"
              width="104%"
              height="120%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" result="wobble" />
              <feDisplacementMap in="SourceGraphic" in2="wobble" scale="4" xChannelSelector="R" yChannelSelector="G" result="rough" />
              <feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="11" result="grain" />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -0.35"
                result="tooth"
              />
              <feComposite in="rough" in2="tooth" operator="in" />
            </filter>
          </defs>

          <g filter="url(#wordmark-charcoal)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {WORDMARK_STROKES.map((stroke, i) => (
              <g
                key={i}
                className={stroke.isPeriod ? "text-pink-muted" : "text-ink"}
                stroke="currentColor"
              >
                {stroke.passes.map((pass, j) => (
                  <path
                    key={j}
                    d={pass.d}
                    pathLength={1}
                    strokeWidth={pass.width}
                    strokeOpacity={pass.opacity}
                    className="wordmark-stroke"
                    style={{
                      animationDelay: `${stroke.delay}s`,
                      animationDuration: `${stroke.duration}s`,
                    }}
                  />
                ))}
              </g>
            ))}
          </g>
        </svg>
        <script dangerouslySetInnerHTML={{ __html: SESSION_GATE }} />
      </Link>
    </header>
  );
}
