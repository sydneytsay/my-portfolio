export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  thumb: string;
  images: string[];
}

export function toSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MIX + YEL",
    category: "Event Producer / Creative Direction / Marketing / Graphic Design",
    year: "2025",
    description: "Mix+ x Yel was a collaborative live music event in Los Angeles created to introduce Korean R&B artist Yel to new audiences through an intimate, community-centered experience. Produced in partnership with Soka Records, the event blended live performance, specialty beverages, artist storytelling, and visual branding into a cohesive experience designed to foster genuine connection between artist and audience.\n\nAs producer and marketing lead, I managed artist relations, partnership development, event logistics, audience growth, and promotional strategy. I also contributed to the visual identity through the creation of marketing assets, artist spotlights, event collateral, and branded graphics that helped shape the overall experience.\n\nThe event successfully sold out in ticket sales, demonstrating strong audience engagement and validating Mix+'s approach to combining thoughtful programming, strategic marketing, and community-driven experiences.",
    tags: ["Event Production", "Creative Direction", "Marketing", "Graphic Design"],
    thumb: "/mix_yel.png",
    images: ["/mix_yel.png", "/mix_post.png", "/mix_menu.png", "/mix_drink.png"],
  },
  {
    id: 2,
    title: "TREND MAGAZINE",
    category: "Editorial / Publication / Graphic Design",
    year: "2026",
    description: "Editorial designed for TREND Magazine's Genesis SS26 issue and back cover, I Saw the Egg Crack Open is a fashion editorial centered on themes of emergence and personal transformation. The project combines experimental photography, styling, and editorial layouts to build a narrative inspired by hatching, rebirth, and the formation of identity.\n\nThrough layered imagery, motion blur, and symbolic use of feathers and light, the series explores the tension between vulnerability and growth.",
    tags: ["Editorial", "Publication", "Graphic Design"],
    thumb: "/trend_cover.jpeg",
    images: ["/trend_cover.jpeg", "/trend_1.png", "/trend_2.png", "/trend_3.png"],
  },
  {
    id: 3,
    title: "SOUND INDEX (BLUE)",
    category: "Event Producer / Marketing Campaign / Creative Direction",
    year: "2026",
    description: "Sound Index (Blue) is the inaugural installment of a live music series produced by Mix+ in partnership with OpenWav and Los Globos. Created to support emerging artists, the event provides a platform for musicians to share their work in a live setting while building community beyond digital spaces.\n\nAs founder of Mix+ and lead producer for the event, I oversaw artist curation, partnership development, marketing strategy, audience growth, and event operations. Working alongside collaborators across music and media, I helped establish the vision for a recurring series centered on independent talent and authentic artistic expression.\n\nAt a time when online metrics often define success, Sound Index shifts the focus back to live performance and real-world engagement. Conceived as the first volume of a larger initiative, (Blue) serves as the opening chapter in an evolving platform dedicated to documenting and elevating the next generation of artists.",
    tags: ["Event Production", "Marketing", "Creative Direction"],
    thumb: "/sound_index.JPG",
    images: ["/sound_index.JPG", "/sound_index_jiho.JPG", "/sound_index_lineup.JPG"],
  },
  {
    id: 4,
    title: "SSENSE MOBILE COMMERCE REDESIGN",
    category: "UX/UI Design",
    year: "2026",
    description: "SSENSE is known for blending luxury retail with editorial storytelling, creating an experience that prioritizes imagery and brand identity. This redesign explores how the platform's visual language can be preserved while making core shopping actions more intuitive and accessible.\n\nI redesigned key moments in the mobile purchasing journey, including product browsing, size selection, and shopping bag management. By introducing an interactive size-selection overlay and a dedicated shopping bag experience, the redesign reduces friction and shortens the path from product discovery to checkout without compromising the brand's aesthetic.\n\nThe result is a mobile experience that better supports user goals while maintaining the distinctive editorial feel that defines SSENSE.",
    tags: ["UX/UI Design"],
    thumb: "/ssense_7124.jpeg",
    images: ["/ssense_7124.jpeg", "/ssense_7125.jpeg", "/ssense_7126.jpeg"],
  },
];
