import { createFileRoute } from '@tanstack/react-router';
import { SiteHeader, SiteFooter, wrap, eyebrow } from "@/components/site-chrome";

export const Route = createFileRoute('/events')({
   head: () => ({
    meta: [
      { title: "Events — AAI Caretaker Trust, Chembur" },
      { name: "description", content: "Events and activites conducted by AAI Caretaker NGO." },
      { property: "og:title", content: "Events — AAI Caretaker Trust" },
      { property: "og:description", content: "Events and activites conducted by AAI Caretaker NGO." },
    ],
  }),
  component: Events,
});

interface Event {
  tag: string;
  title: string;
  lead: React.ReactNode;
  listTitle?: string;
  imageFolder?: string;
  cta?: string;
  ctaLink?: string;
}

function Gallery({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden py-3">
      <div className="flex w-max animate-marquee-right gap-5">
        {items.map((src, index) => (
          <figure
            key={`${src}-${index}`}
            className="w-[280px] shrink-0 overflow-hidden rounded-md border border-border bg-card p-2 md:w-[350px]"
          >
            <img
              src={src}
              alt={`Event photograph ${index + 1}`}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[3px] object-cover"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}

// Automatically discover all event images
const eventImageModules = import.meta.glob(
  "../assets/events/**/*.{png,jpg,jpeg,gif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

// Get all images belonging to a particular event folder
function getEventImages(folder: string): string[] {
  return Object.entries(eventImageModules)
    .filter(([path]) => path.includes(`/events/${folder}/`))
    .sort(([a], [b]) =>
      a.localeCompare(b, undefined, { numeric: true }),
    )
    .map(([, imageUrl]) => imageUrl);
}

const events: Event[] = [
  {
    tag: "Inaugurated on 28th Nov 2022",
    title: "Free Computer Center at Bihar & Nashik Schools",
    lead: (
      <>
        Our NGO inaugurated a Free Computer Education Center at Zilla Parishad
        Primary School Dugaon & Kashyapnagar, Nashik, Maharashtra, India, as
        well as in Bihar. The program provides technical and digital literacy
        for underprivileged students in rural and semi-urban schools.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "free_computer",
    cta: "View Nashik Computer Center Announcement on Twitter ↗",
    ctaLink: "https://x.com/alexmanisha/status/1514895507487100931",
  },
  {
    tag: "Sponsorship Drive",
    title: "Educational Support for Asma Shaikh",
    lead: (
      <>
        Shri Nausheer Ahmed Khan, General Manager at Stakeholders Petroleum
        (Mentor), sponsored Rs. 36,000/- annually to support Asma Shaikh's
        education until her studies are complete through AAI CARETAKER.

        <br /><br />

        Asma and her family live on the footpath in Mumbai. Through our NGO's
        sponsorship initiative, she was able to pursue her higher education
        and secure housing.
      </>
    ),
    cta: "Read Asma Shaikh Story on NDTV News ↗",
    ctaLink: "PASTE_NDTV_ARTICLE_URL_HERE",
  },
    {
    tag: "Community Drive",
    title: "Mass Distribution Drive to Schools & Police Stations",
    lead: (
      <>
        AAI CARETAKER in association with BVC Foundation & Gini Technology 
        distributed books, stationery, shoes, and school bags to students 
        at Primary School Mohimewadi (Anjaneri), Nashik.

        <br /><br />

        Special thanks to Head Master Mr. Songire Shivaji Shivram, BVC Foundation, 
        and Shri Kisan Shahu for supporting the distribution drive.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "mass_distribution",
  },
    {
    tag: " Lockdown Relief Drive",
    title: "Supply of Foodgrains under OMSS(D) Scheme",
    lead: (
      <>
        Supply of foodgrains under OMSS(D) to charitable and non-governmental 
        organizations engaged in relief operations and running relief camps for 
        migrant labourers and vulnerable groups during lockdown conditions.
      </>
    ),
  },
  {
    tag: "Youth Awareness Drive",
    title: "Social Awareness Week – V.E.S. College",
    lead: (
      <>
        Social Awareness Week conducted by V.E.S. College of Arts, Science & Commerce 
        Youth Council in partnership with AAI CARETAKER (NGO).

        <br /><br />

        Appreciation Certificate presented to student volunteers for active participation 
        in social upliftment programs.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "social_awareness",
  },
    {
    tag: "Child Safety Drive",
    title: "Good Touch & Bad Touch Awareness Section",
    lead: (
      <>
        Wilson College, Girgaon and AAI CARETAKER NGO conducted an awareness workshop on 
        'Good Touch & Bad Touch' at Vinay High School, Chembur to educate children on personal 
        safety and protection.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "good_touch",
  },
      {
    tag: "Healthcare Relief",
    title: "Medical Assistance for Miss Pooja",
    lead: (
      <>
        Emergency medical financial assistance provided by AAI CARETAKER to Miss Pooja to 
        support her critical medical treatment and recovery.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "medical_assistance",
  },
        {
    tag: "Technical Project Collaboration",
    title: "BCE Live Project – V.E.S. Institute of Technology",
    lead: (
      <>
        BCE Live Project conducted by students of Vivekanand Education Society's Institute of Technology (HAMC),
         Chembur, Mumbai in collaboration with AAI CARETAKER NGO.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "bce_live",
  },
          {
    tag: "Annual Sponsorship Drive",
    title: "Education Sponsorship Program (2015 – 2018)",
    lead: (
      <>
        Annual educational sponsorships provided by AAI CARETAKER to deserving students of Vinay High School 
        (English & Hindi Medium), Chembur and R. D. Memorial High School, Naigaon.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "educational_sponsor",
  },
            {
    tag: "15th August Celebration",
    title: "School Bag Distribution Drive on Independence Day",
    lead: (
      <>
       On the eve of Independence Day, AAI CARETAKER distributed durable school bags and 
       educational stationery kits to students at Government High Schools.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "bag_distribution",
  },
              {
    tag: "Community Welfare Drive",
    title: "Big Bazaar & Blood Donation Camps",
    lead: (
      <>
       Organized blood donation camps and community awareness drives at Big Bazaar, 
       Chembur to encourage voluntary blood donation and civic participation.
      </>
    ),
    listTitle: "Related Images:",
    imageFolder: "blood_donation",
  },
];



function Events() {
  return (
        <div className="min-h-screen bg-background text-foreground">
            <SiteHeader />

                <section className={`${wrap} py-16 md:py-[70px]`}>
                    <p className={`${eyebrow} text-primary`}>EVENTS AND ACTIVITYS.</p>
                    <h1 className="mt-6 text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-primary md:text-[52px]">Events.</h1>
                    <p className="mt-6 max-w-[720px] text-[17px] leading-relaxed text-muted-foreground">
                    Events and activites conducted by AAI Caretaker NGO.
                    </p>
                </section>

                <div className={`${wrap} space-y-8 pb-5`}>
                    {events.map((p) => (
                    <article key={p.title} className="rounded-md border border-border border-l-4 border-l-gold bg-card p-7 md:p-10">
                        <span className={`${eyebrow} inline-block rounded-full bg-sage px-3 py-1 text-[12px] text-primary`}>{p.tag}</span>
                        <h2 className="mt-5 text-2xl font-semibold leading-[1.25] text-primary md:text-[28px]">{p.title}</h2>
                        <p className="mt-5 text-[16px] font-medium leading-relaxed text-foreground">{p.lead}</p>
                        {/* Automatically loaded event gallery */}
                        {p.imageFolder && getEventImages(p.imageFolder).length > 0 && (
                          <div className="mt-7">
                            <h3 className="text-[16px] font-semibold text-foreground">
                              {p.listTitle || "Related Images"}
                            </h3>

                            <section className="mt-3 text-primary-foreground">
                              <div className="py-3">
                                <Gallery items={getEventImages(p.imageFolder)} />
                              </div>
                            </section>
                          </div>
                        )}

                        {/* Event CTA */}
                        {p.cta && p.ctaLink && (
                          <a
                            href={p.ctaLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center rounded-[3px] bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                          >
                            {p.cta}
                          </a>
                        )}    
                        </article>
                        ))}
                </div>




            <SiteFooter />
</div>
  );
}
