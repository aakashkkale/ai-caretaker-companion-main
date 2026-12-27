import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, wrap, eyebrow } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — AAI Caretaker Trust, Chembur" },
      { name: "description", content: "AAI CARETAKER is an NGO in Chembur, Mumbai: our aims, focus areas, milestones and recognition." },
      { property: "og:title", content: "About AAI Caretaker Trust" },
      { property: "og:description", content: "Our aims, focus areas, milestones and recognition." },
    ],
  }),
  component: About,
});

const focus = [
  ["Green Responsibility", "We work actively to protect the environment and our surroundings by developing non-contaminating technologies and processes. Our daily operations focus on efficient resource usage and a culture centered on continuously improving care of the environment under applicable regulations. We adopt the best practices to reduce or remove pollution, hazardous waste, and air pollution. Our forecast is to plant hundreds of trees in our area and continue to nurture them throughout the years."],
  ["Computer Education", "To provide computer educational aid to children, women, and men."],
  ["Healthcare & Community Care", "To provide free health care camps, baby playgrounds, and community care."],
  ["Consumer Helpline & Civic Facilities", "To create a consumer helpline and provide better civic facilities."],
  ["Sports & Playgrounds", "To provide playgrounds and support sports activities."],
  ["Sanitation & Public Toilets", "To organize, promote, and operationalize Shauchalayas (public toilets) for large-scale use in the area so everyone has access; to construct and maintain public toilets on a pay-and-use basis. Sanitation includes water supply, safe disposal of human waste, solid waste, and waste water management."],
  ["Water Preservation & Management", "To promote community water supply through preservation of traditional water sources, rainwater harvesting, and providing consultancy for solid waste management schemes."],
  ["Environmental R&D", "To carry out technical and social research and development studies on environmental care."],
  ["Welfare & Justice", "Animal welfare, social welfare, and criminal justice; working with government departments for transparency & accountability."],
  ["Women Empowerment", "Skill training for employment opportunities especially for women, and providing Mixed Bachat Gat, Laghu Udhyog & Mahila Bachat Gat."],
  ["Handicraft Support", "Providing computer education / telephone booths for handicraft persons."],
];


function Gallery({ items }: { items: string[] }) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
      {items.map((label) => (
        <figure key={label} className="rounded-md border border-border bg-card p-3">
          <div className="flex aspect-[4/3] items-center justify-center rounded-[3px] bg-secondary px-4 text-center text-[13px] text-muted-foreground">
            Photo to come
          </div>
          <figcaption className="mt-3 text-[13px] text-muted-foreground">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Section({ tag, title, children }: { tag: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-14">
      <p className={`${eyebrow} text-primary`}>{tag}</p>
      <h2 className="mt-4 text-3xl font-semibold leading-[1.2] text-primary md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className={`${wrap} py-16 md:py-[70px]`}>
        <p className={`${eyebrow} text-primary`}>About us.</p>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-primary md:text-[52px]">
          AAI CARETAKER is located in the Central Suburbs of Mumbai – Chembur.
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
          Chembur is located on the Eastern part of Mumbai, situated 22 km North East of Churchgate. The NGO is registered under the Societies Registration Act 1860 and registered under the Bombay Public Trust Act 1950.
        </p>
      </section>

      <section className="bg-forest text-primary-foreground">
        <div className={`${wrap} py-16`}>
          <p className={`${eyebrow} text-gold`}>Our aims &amp; objectives</p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.25] md:text-4xl">
            Plantation, Computer Education, Community Centres, Medical Assistance, Playgrounds, and Better Civic Facilities.
          </h2>
        </div>
      </section>

      <div className={wrap}>
        <section className="py-16">
          <p className={`${eyebrow} text-primary`}>Key focus areas.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {focus.map(([t, d], i) => (
              <article key={t} className={`rounded-md border border-border bg-card p-6 ${i === 0 ? "md:col-span-2" : ""}`}>
                <h3 className="text-xl font-medium text-primary">{t}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

      </div>

      <SiteFooter />
    </div>
  );
}
