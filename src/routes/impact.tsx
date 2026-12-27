import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, wrap, eyebrow } from "@/components/site-chrome";

export const Route = createFileRoute("/impact")({
  head: () => ({
  meta: [
    {
      title: "Impact & Stories — AAI Caretaker Trust, Mumbai",
    },
    {
      name: "description",
      content:
        "Explore AAI Caretaker Trust's journey, community partnerships, recognition, and stories of educational and medical assistance since 2009.",
    },
    {
      property: "og:title",
      content: "Our Impact & Stories — AAI Caretaker Trust",
    },
    {
      property: "og:description",
      content:
        "Discover the milestones, partnerships and community initiatives that reflect AAI Caretaker Trust's work in education, healthcare and social welfare.",
    },
  ],
}),
  component: Impact,
});

// Automatically discover all Impact images
const impactImageModules = import.meta.glob(
  "../assets/impact/*.{png,jpg,jpeg,gif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

// Resolve an image using its filename
function getImpactImage(filename: string): string {
  const entry = Object.entries(impactImageModules).find(([path]) =>
    path.endsWith(`/${filename}`),
  );

  return entry?.[1] ?? "";
}

const cases = [
  ["Medical Help Request", "Mr. Jitendra Vishwas Shinde (Mother – Mrs. Alka Vishwas Shinde)"],
  ["Educational Help Request", "Tarannoum Sayyed"],
  ["Educational Help Request", "Panalal Yadhav for daughter Aarti Yadhav (Jr. KG Student of Vinay High School)"],
];

interface GalleryItem {
  filename: string;
  label: string;
}

function Gallery({ items }: { items: GalleryItem[] }) {
  const availableImages = items
    .map((item) => ({
      ...item,
      src: getImpactImage(item.filename),
    }))
    .filter((item) => item.src);

  if (availableImages.length === 0) return null;

  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
      {availableImages.map((item) => (
        <figure
          key={item.filename}
          className="overflow-hidden rounded-md border border-border bg-card p-3 transition-shadow duration-300 hover:shadow-md"
        >
          <img
            src={item.src}
            alt={item.label}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[3px] object-contain bg-secondary"
          />

          <figcaption className="mt-3 text-[13px] text-muted-foreground">
            {item.label}
          </figcaption>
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

function Impact() {
    return (

        <div className="min-h-screen bg-background text-foreground">
            <SiteHeader />
        <div className={wrap}>
        <Section tag="22 April 2010." title="AAI CARETAKER Celebrates 1st Anniversary.">
          <div className="mt-6  space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>On 22nd April 2010, AAI CARETAKER completed an eventful first year. On this day in 2009, AAI CARETAKER was born and registered under the Societies Registration Act 1860.</p>
            <p>We thank all our Trustees, Members, Networking Partners, Well Wishers, and seniors without whom it would not have been possible to elevate to this height. We are proud of our journey and impact for the welfare of society, and we look forward to continuing our mission for years to come.</p>
          </div>
                  <Gallery
          items={[
            {
              filename: "Letter_of_thanks.jpg",
              label: "Letter of Thanks",
            },
            {
              filename: "HEDA_letter.jpg",
              label: "HEDA Letter",
            },
            {
              filename: "Certificate_Indore.jpg",
              label: "Certificate – Indore",
            },
            {
              filename: "Reliance_community_partner.jpg",
              label: "Reliance Community Partner",
            },
            {
              filename: "UL_recognition.jpg",
              label: "UL Recognition",
            },
            {
              filename: "With_partners.jpg",
              label: "With Our Partners",
            },
          ]}
        />
        </Section>
        <Section tag="11 February 2014." title="Reliance Employee Volunteering Day.">
            <p className="mt-6  text-[15px] leading-relaxed text-muted-foreground">On Tuesday, February 11, 2014, Reliance Companies celebrated Employee Volunteering Day at Hermitage, Dhirubhai Ambani Knowledge City. On that occasion, Reliance cherished AAI CARETAKER (NGO) as a community partner.</p>
            <Gallery
              items={[
                {
                  filename: "Reliance_community_partner.jpg",
                  label: "Reliance Community Partner Recognition",
                },
              ]}
            />
        </Section>
        <Section tag="3 September 2015." title="Safer Road Safer India Initiative.">
            <p className="mt-6  text-[15px] leading-relaxed text-muted-foreground">Thanks to Mr. Scott Ganske, Miss Deepa Shanker &amp; Mr. Vinki Sir for conducting the Safer Road Safer India classroom session on 3rd Sept 2015. We are proud to join this initiative representing AAI CARETAKER (NGO), Chembur, Mumbai.</p>
            <Gallery
            items={[
              {
                filename: "Safer_Roads_Safer_India_certificate.jpg",
                label: "Safer Roads, Safer India Certificate",
              },
            ]}
          />
        </Section>
                <Section tag="Case studies." title="Medical & Educational Help Case Studies.">
          <p className="mt-6  text-[15px] leading-relaxed text-muted-foreground">AAI CARETAKER actively responds to direct appeals and request letters from families in need of urgent medical treatment and educational support:</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {cases.map(([t, n]) => (
              <li key={n} className="rounded-md bg-sage p-5">
                <div className={`${eyebrow} text-primary`}>{t}</div>
                <div className="mt-2 text-[14px] leading-relaxed text-foreground">{n}</div>
              </li>
            ))}
          </ul>
          <Gallery
            items={[
              {
                filename: "Request_letter.jpg",
                label: "Medical Help Request Letter",
              },
              {
                filename: "Scholarship_request.jpg",
                label: "Scholarship Request",
              },
              {
                filename: "Neuro_Foundation_letter.jpg",
                label: "Neuro Foundation Letter",
              },
              {
                filename: "Scholarship_application.png",
                label: "Scholarship Application",
              },
              {
                filename: "GYSD_Community_Partner.png",
                label: "GYSD Community Partner Recognition",
              },
            ]}
          />
        </Section>
             </div>
         <SiteFooter />
        </div>
    );
}