import meadowHero from '../assets/meadow-hero.jpg'

export default function Hero() {
  return (
    <div className="relative z-10 px-3 sm:px-5 pt-3 sm:pt-4">
      {/* The rounded frame is exactly one screen tall, so the image fills it edge to edge. */}
      <section
        aria-label="Sidequest of the Day"
        className="hero-rounded-frame relative max-w-[1380px] mx-auto overflow-hidden h-[72svh] min-h-[440px] max-h-[620px] sm:max-h-none sm:h-[calc(100svh-2.5rem)] sm:min-h-[480px] bg-linear-to-b from-[#55B0EA] via-[#A9DEFF] to-[#74C638]"
      >
        <img
          src={meadowHero}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[66%_60%] sm:object-center select-none pointer-events-none"
        />

        <div className="relative z-10 h-full flex flex-col items-center justify-start text-center px-6 pt-[8svh] sm:pt-[13svh]">
          <p className="font-sans font-bold text-xl sm:text-3xl tracking-tight text-pine/85 mb-2 sm:mb-3">
            escape the routine
          </p>
          <h1 className="font-serif italic text-[clamp(4rem,16vw,10.5rem)] leading-[0.86] tracking-tight text-pine max-w-5xl drop-shadow-[0_2px_24px_rgba(255,255,255,0.8)]">
            Sidequest
            <br />
            of the Day
          </h1>
        </div>
      </section>
    </div>
  )
}
