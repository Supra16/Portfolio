import Image from "next/image";
import heroShot from "../../hero_shot.jpeg";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden px-5 py-20 lg:px-8"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_40%,rgba(246,122,31,.2),transparent_28%)]" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="mb-4 font-display text-lg font-bold uppercase tracking-[0.22em] text-[#7d2d09]">
            Now entering the arena
          </p>
          <h1 id="hero-title" className="max-w-4xl font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-tight text-[#0b1828] sm:text-7xl lg:text-8xl">
            Suprathik <span className="text-[#7d2d09]">Vinayakula</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg font-medium leading-8 text-[#172635] sm:text-xl">
            Software engineer building fast, reliable systems across distributed backends, cloud platforms, and applied AI.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="inline-flex min-h-11 items-center rounded-full bg-orange-500 px-6 py-3 font-bold text-[#101923] transition hover:bg-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="#experience">
              View experience
            </a>
            <a className="inline-flex min-h-11 items-center rounded-full border border-[#172635]/40 bg-[#fff4dc]/60 px-6 py-3 font-bold text-[#101923] transition hover:bg-[#fff4dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700" href="#projects">
              View projects
            </a>
          </div>
        </div>

        <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[2.5rem] border-4 border-orange-400/80 bg-[#172635] p-3 shadow-2xl shadow-black/40 lg:rotate-2">
          <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] border border-white/30">
            <Image
              src={heroShot}
              alt="Suprathik Vinayakula at graduation"
              fill
              priority
              sizes="(max-width: 1024px) 320px, 300px"
              className="absolute inset-0 h-full w-full max-w-none object-cover object-[50%_42%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
