import FadeIn from "./FadeIn";

const disciplines = [
  "Brand Development",
  "Marketing",
  "Editorial / Publication",
  "Creative Direction",
  "Event Production",
  "UX / Web Design",
  "Graphic Design",
];

export default function Disciplines() {
  return (
    <section
      className="px-8 md:px-16 py-24 md:py-32 border-t border-neutral-200"
      aria-label="Disciplines"
    >
      <FadeIn delay={0}>
        <p className="text-[9px] tracking-[0.32em] uppercase text-neutral-500 font-light mb-12">
          Disciplines
        </p>
      </FadeIn>

      <ul>
        {disciplines.map((item, i) => (
          <FadeIn key={item} delay={i * 80}>
            <li
              className="py-1 font-light text-neutral-900 text-[13px] tracking-[0.04em]"
            >
              {item}
            </li>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
