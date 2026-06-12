import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center px-8 md:px-16 py-28 md:py-0"
      aria-labelledby="about-heading"
    >
      <div className="flex flex-col md:flex-row gap-16 md:gap-20 items-start md:items-center max-w-5xl">
        {/* Text */}
        <div className="flex-1 min-w-0">
          <FadeIn delay={0}>
            <p className="text-[9px] tracking-[0.32em] uppercase text-neutral-500 font-light mb-3">
              About
            </p>
            <h2
              id="about-heading"
              className="font-normal leading-[1.75] text-neutral-700 text-[15px] mb-10"
            >
              Hi, I&apos;m Sydney Tsay.
            </h2>
          </FadeIn>

          <div className="space-y-5 font-normal leading-[1.75] text-neutral-700 text-[15px]">
            <FadeIn delay={100}>
              <p>
                I am a multi-disciplinary creative currently based out of Southern California, with a background in design and cognitive science from the University of California, San Diego, my work sits at the intersection of culture, storytelling, and experience design. I&apos;m a brand strategist, designer, and the founder of the event production label Mix+.
              </p>
            </FadeIn>
            <FadeIn delay={180}>
              <p>
                My work is driven by my belief that spaces, both digital and physical, exist to be felt deeply. Music, art, and community are recurring threads throughout my work—spaces where connection is tangible and stories are experienced rather than simply consumed. I build experiences—through interfaces, brand identity, or a packed venue. Regardless of the medium, I&apos;m interested in creating work that feels intentional, immersive, and memorable.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Photos */}
        <div className="flex flex-row gap-3 shrink-0">
          <FadeIn delay={120}>
            <img
              src="/about_me_photo.jpeg"
              alt="Sydney Tsay"
              className="w-36 md:w-44 aspect-[3/4] object-cover"
            />
          </FadeIn>
          <FadeIn delay={220}>
            <img
              src="/about_me_photo2.jpeg"
              alt="Sydney Tsay"
              className="w-36 md:w-44 aspect-[3/4] object-cover"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
