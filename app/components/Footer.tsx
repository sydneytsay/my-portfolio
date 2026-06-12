import FadeIn from "./FadeIn";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="px-8 md:px-16 py-24 md:py-32 border-t border-neutral-200"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-xl">
        <FadeIn delay={0}>
          <p className="text-[9px] tracking-[0.32em] uppercase text-neutral-500 font-light mb-6">
            Inquiries
          </p>
        </FadeIn>

        <FadeIn delay={80}>
          <a
            href="mailto:sydneytsay@gmail.com"
            className="block text-[13px] font-light text-neutral-900 hover:text-neutral-500 transition-colors duration-200 tracking-[0.04em] mb-2"
          >
            sydneytsay@gmail.com
          </a>
        </FadeIn>

        <FadeIn delay={160}>
          <p className="text-[13px] font-light text-neutral-900 tracking-[0.04em]">
            @sydneytsay
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
