import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-8 md:px-16"
      aria-label="Sydney Tsay"
    >
      <FadeIn delay={0}>
        <h1>
          <img
            src="/sydney%20tsay%20transparent.png"
            alt="Sydney Tsay"
            className="w-full max-w-3xl"
            style={{ mixBlendMode: "multiply" }}
          />
        </h1>
      </FadeIn>
    </section>
  );
}
