import { createFileRoute } from "@tanstack/react-router";
import {useRef, useState } from "react";
import { Analytics } from '@vercel/analytics/react';
import hero from "@/assets/hero.jpg";
import plantation from "@/assets/objectives/Plantation.jpg";
import medical1 from "@/assets/objectives/Medical1.jpg";
import comp from "@/assets/objectives/Compedu.jpg";
import community from "@/assets/objectives/Community.jpg";
import playground from "@/assets/objectives/Playground.jpg";
import civic from "@/assets/objectives/Civic.jpg";
import { SiteHeader, SiteFooter, wrap, eyebrow, btnPrimary, btnOutline } from "@/components/site-chrome";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import anamLogo from "@/assets/patrons/adam_pt.png";
import matajiLogo from "@/assets/patrons/mataji_pt.png";
import yashLogo from "@/assets/patrons/yash_computer_ed_pt.png";
import solarProposalPdf from "@/assets/pdf/solar_project_csr_proposal.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AAI Caretaker Trust — Care for people, care for our shared future" },
      {
        name: "description",
        content:
          "Community non-profit in Chembur, Mumbai protecting and promoting education, environment and health since 2009.",
      },
    ],
  }),
  component: Index,
});



const areas = [
  {
    title: "Plantation",
    img: plantation,
    text: "Promoting greenery, tree plantation and environmental awareness to build a healthier environment.",
  },
  {
    title: "Computer Education",
    img: comp,
    text: "Providing computer education and digital literacy opportunities for children, women and communities.",
  },
  {
    title: "Community Centres",
    img: community,
    text: "Developing community spaces that encourage learning, participation and social welfare.",
  },
  {
    title: "Medical Assistance",
    img: medical1,
    text: "Supporting access to healthcare and medical assistance for individuals and families in need.",
  },
  {
    title: "Playgrounds",
    img: playground,
    text: "Encouraging outdoor activities, recreation and accessible playground spaces for children.",
  },
  {
    title: "Better Civic Facilities",
    img: civic,
    text: "Supporting better neighbourhood infrastructure and civic facilities for improved community living.",
  },
];


const ideas = [
  { tag: "Environment / Education", title: "A solar proposal for shared spaces", text: "The proposal lists a Free Solar Project to School, College & Hospital under CSR Activities." },
  { tag: "Health", title: "A cancer-centre support proposal", text: "The proposal lists Cancer Centre (Food & Accommodation Free for Patients)." },
];

const patronLogos = [
  {
    name: "Yash Computer Education",
    image: yashLogo,
  },
  {
    name: "Anam Enterprises",
    image: anamLogo,
  },
  {
    name: "Mataji Milk Centre",
    image: matajiLogo,
  },
];


// Automatically import all images from src/assets/index/
const indexImages = import.meta.glob(
  "/src/assets/index/*.{jpg,jpeg,png}",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

// Sort images naturally by filename
const galleryItems = Object.entries(indexImages)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    src,
    label: path.split("/").pop()?.replace(/\.[^/.]+$/, "") ?? "Gallery image",
  }));

function Gallery() {
  return (
    <div className="overflow-hidden py-3">
      <div className="flex w-max animate-marquee-right gap-5">
        {[...galleryItems, ...galleryItems].map((item, index) => (
          <figure
            key={`${item.label}-${index}`}
            className="w-[350px] shrink-0 overflow-hidden rounded-md border border-border bg-card p-3"
          >
            <img
              src={item.src}
              alt={`AAI Caretaker activity - ${item.label}`}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[3px] object-cover"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}


function ObjectivesCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const moveCarousel = (direction: number) => {
    const container = carouselRef.current;
    if (!container) return;

    const card = container.querySelector("article");
    if (!card) return;

    const gap = 20;
    const distance = card.getBoundingClientRect().width + gap;

    container.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">

      {/* Carousel */}
      <div
        ref={carouselRef}
        className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {areas.map((a) => (
          <article
            key={a.title}
            className="w-[85%] shrink-0 snap-start overflow-hidden rounded-md bg-card
            transition-all duration-300 hover:-translate-y-1 hover:shadow-md
            sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
          >
            <img
              src={a.img}
              alt={a.title}
              loading="lazy"
              className="aspect-[330/220] w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-[22px] font-medium text-primary">
                {a.title}
              </h3>

              <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                {a.text}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="mt-6 flex items-center justify-end gap-3">

        <button
          type="button"
          onClick={() => moveCarousel(-1)}
          aria-label="Previous objectives"
          className="flex size-11 items-center justify-center rounded-full
          border border-border bg-card text-primary transition-colors
          hover:bg-primary hover:text-primary-foreground"
        >
          <span className="text-xl">←</span>
        </button>

        <button
          type="button"
          onClick={() => moveCarousel(1)}
          aria-label="Next objectives"
          className="flex size-11 items-center justify-center rounded-full
          border border-border bg-card text-primary transition-colors
          hover:bg-primary hover:text-primary-foreground"
        >
          <span className="text-xl">→</span>
        </button>

      </div>
    </div>
  );
}


function Index() {
  const [agree, setAgree] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className={`${wrap} grid items-start gap-12 py-16 md:grid-cols-2 md:py-[70px]`}>
        <div className="pt-6">
          <p className={`${eyebrow} text-primary`}>INTRODUCTION.</p>
          <p className="mt-6 font-semibold leading-[1.1] tracking-[-0.02em] text-primary md:text-[30.5px]">
            AAI is a Marathi word which means "Mother", and Caretaker means a "Guardian" — a word that captures a Mother's Spirit who takes care of the entire universe.
          </p>
          <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
            AAI Caretaker is a Non-Government Organization registered under the Societies Registration Act 1860 & Bombay Public Trust Act 1950, whose mandate is to protect and promote Environment, Health & Education. It was established in 2009 and is located at Chembur, Mumbai.
          </p>
          <div className="mt-6 flex gap-2.5">
            <a href="/donate" className={btnPrimary}>Donate</a>
          </div>
        </div>
        <figure>
          <img src={hero} alt="Three women talking at a table in a Chembur courtyard" className="aspect-[95/63] w-full rounded-md object-cover" />
          <figcaption className="mt-4 text-[13px] text-muted-foreground">The spirit of care, shared. Illustrative photograph.</figcaption>
        </figure>
      </section>

     <section className="bg-sage">
        <div className={`${wrap} grid gap-8 py-5 sm:grid-cols-3`}>
          {[["Since 2009", "Established in Mumbai"], ["Multiple focus areas", "Education, environment, health"], ["Chembur, Mumbai", "Rooted in the community"]].map(([a, b]) => (
            <div key={a}>
              <div className="font-display text-2xl font-semibold text-primary">{a}</div>
              <div className="mt-2 text-[13px] text-muted-foreground">{b}</div>
            </div>
          ))}
        </div>
      </section>
{/*
<section className={`${wrap} py-16`}>
  <div className="grid items-center gap-10 md:grid-cols-2">
    <div>
      <p className={`${eyebrow} text-primary`}>
        With gratitude
      </p>
      <h1 className="mt-6 text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-primary md:text-[52px]">
        Our Patrons.
      </h1>
      <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
        A heartfelt thank you to those who make our mission possible.
      </p>
    </div>

    
    <div className="patron-marquee h-[380px] overflow-hidden">
      <div className="patron-marquee-track">

{[1, 2].map((repeat) => (
  <div key={repeat} className="flex flex-col gap-5 pb-5">
    {patronLogos.map((patron) => (
      <div
        key={`${repeat}-${patron.name}`}
        className="w-full overflow-hidden rounded-md border border-border bg-card p-2"
      >
        <img
          src={patron.image}
          alt={patron.name}
          className="block h-auto w-full object-contain"
        />
      </div>
    ))}
  </div>
))}

      </div>
    </div>

  </div>
</section>


*/}


<section className="bg-forest text-primary-foreground">
  <div className="py-3">
    <Gallery />
  </div>
</section>


<section className={`${wrap} py-20`}>
  <p className={`${eyebrow} text-primary`}>
    OUR OBJECTIVES.
  </p>

  <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
    <div>
      <h2 className="text-4xl font-semibold leading-[1.2] text-primary">
        Six objectives.<br />
        One shared purpose.
      </h2>

      <p className="mt-6 text-[15px] text-muted-foreground">
        Six objectives shape AAI Caretaker’s founding mandate.
      </p>
    </div>

    <p className="text-[13px] text-muted-foreground">
      <a href="/about">Explore all aims & objectives →</a>
    </p>
  </div>

  <div className="mt-8">
    <ObjectivesCarousel />
  </div>
</section>


<section className="bg-forest text-primary-foreground">
  <div className={`${wrap} grid items-stretch gap-12 py-8 md:grid-cols-2`}>
    <div className="overflow-hidden rounded-md border border-primary-foreground/20">
      <div className="aspect-video w-full">
        <iframe
          className="h-full w-full"
          src="https://www.youtube.com/embed/QT_0SZYLFV0?start=1"
          title="AAI Caretaker NGO - Project Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>

    <div className="flex flex-col justify-center gap-5 rounded-md border-l-4 border-gold bg-primary-foreground/5 px-7 py-6 md:px-8">

      <p className="font-display text-[17px] font-semibold italic leading-relaxed text-primary-foreground">
        "Three things cannot be long hidden: the sun, the moon, and the truth."
        <span className="not-italic text-gold"> – Buddha</span>
      </p>

      <p className="font-display text-[17px] font-semibold italic leading-relaxed text-primary-foreground">
        "Only one person in a million becomes enlightened without a teacher's help."
        <span className="not-italic text-gold"> – Bodhidharma</span>
      </p>

      <p className="font-display text-[17px] font-semibold italic leading-relaxed text-primary-foreground">
        "If you don't build your dream, someone else will hire you to help them build theirs."
        <span className="not-italic text-gold"> – Dhirubhai Ambani</span>
      </p>

    </div>
  </div>
</section>

      <section className={`${wrap} py-16`}>
        <h2 className="text-4xl font-semibold text-primary">Upcoming events.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ideas.map((i) => (
            <article key={i.title} className="rounded-md border border-border bg-card p-7">
              <p className={`${eyebrow} text-primary`}>{i.tag}</p>
              <h3 className="mt-4 text-2xl font-semibold text-primary">{i.title}</h3>
              <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{i.text}</p>
              <a  href={solarProposalPdf} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-[13px] font-semibold text-primary">Info about this proposal ↗</a>
            </article>
          ))}
        </div>

      </section>


{/* Affiliations & Resources */}
<section className={`${wrap} py-5`}>

  {/* Section Heading */}
  <div className="mb-9">
    <p className={`${eyebrow} text-primary`}>
      Our credentials & publications
    </p>

    <h2 className="mt-5 text-4xl font-semibold leading-[1.2] text-primary">
      Affiliations & Resources.
    </h2>

    <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
      Explore our institutional affiliations, registrations,
      research and published work.
    </p>
  </div>

  <div className="grid items-stretch gap-6 lg:grid-cols-2">

    {/* Affiliations & Registrations */}
    <Card className="rounded-md border-border bg-card shadow-none">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="font-display text-2xl font-semibold text-primary">
            Affiliations & Registrations
          </CardTitle>

          <Badge variant="secondary">7 Affiliations</Badge>
        </div>

        <CardDescription className="text-[13px]">
          Our institutional affiliations and registrations.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-0">

        {[
          {
            title: "Government Revenue & Forest Dept.",
            description: "Land Sanction Order · Reg. No. F-38629",
            href: "https://www.aaicaretaker.in/images/government_land_affiliation_doc.jpg",
          },
          {
            title: "Central Social Welfare Board",
            description: "NGO ID: MH/00021912",
            href: "https://cswb.gov.in/",
          },
          {
            title: "Guidestar India",
            description: "Registered NGO",
            href: "https://www.guidestarindia.org/Login.aspx",
          },
          {
            title: "Karmayog",
            description: "Registered NGO",
            href: "https://karmayog.org/ngo/aaicaretaker",
          },
          {
            title: "India.gov.in Portal",
            description: "Registered with India.gov.in",
            href: "https://www.ngo.india.gov.in/",
          },
          {
            title: "YSA (Youth Serve America)",
            description: "GYSD Community Partners",
            href: "https://ysa.org/about/partners/  ",
          },
          {
            title: "Google",
            description: "Registered with Google",
            href: "https://get.google.com/albumarchive/pwa/aaicaretaker",
          },
        ].map((item, index) => (
          <div key={item.title}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-sm py-3.5 transition-colors hover:bg-secondary/50"
            >
              <div className="flex items-start gap-3 px-2">
                <div className="mt-1.5 size-2 shrink-0 rounded-full bg-gold" />

                <div>
                  <h3 className="text-[14px] font-semibold text-primary transition-colors group-hover:underline group-hover:underline-offset-4">
                    {item.title}
                    <span className="ml-1 text-xs">↗</span>
                  </h3>

                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </a>

            {index !== 6 && <Separator />}
          </div>
        ))}

      </CardContent>
    </Card>

    {/* Articles & Editorials */}
    <Card className="rounded-md border-border bg-card shadow-none">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="font-display text-2xl font-semibold text-primary">
            Articles & Editorials
          </CardTitle>

          <Badge variant="secondary">5 Publications</Badge>
        </div>

        <CardDescription className="text-[13px]">
          Research, case studies and published material.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-0">

        {[
          {
            title: "NGT Pune Case Study – Page 100",
            description: "Title, Abstract & Introduction",
            href: "REPLACE_WITH_PAGE_100_LINK",
          },
          {
            title: "NGT Pune Case Study – Page 101",
            description: "CTS 200 Chembur & SRA Investigation",
            href: "REPLACE_WITH_PAGE_101_LINK",
          },
          {
            title: "NGT Pune Case Study – Page 102",
            description: "Rs. 82 Crore Penalty & Lokayukta Case",
            href: "REPLACE_WITH_PAGE_102_LINK",
          },
          {
            title: "NGT Pune Case Study – Page 104",
            description: "MHADA & MCGM Official Notice Document",
            href: "REPLACE_WITH_PAGE_104_LINK",
          },
          {
            title: "NGT Pune Case Study – Full Page",
            description: "Page 100 Environmental Governance Paper",
            href: "REPLACE_WITH_ENVIRONMENTAL_PAPER_LINK",
          },
        ].map((item, index) => (
          <div key={item.title}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-sm py-4 transition-colors hover:bg-secondary/50"
            >
              <div className="flex items-start gap-3 px-2">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-[12px] font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold text-primary transition-colors group-hover:underline group-hover:underline-offset-4">
                    {item.title}
                    <span className="ml-1 text-xs">↗</span>
                  </h3>

                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </a>

            {index !== 4 && <Separator />}
          </div>
        ))}

      </CardContent>
    </Card>

  </div>
            <div className="mt-5 rounded-md border-l-4 border-gold bg-secondary px-6 py-5 text-[14px] leading-relaxed text-foreground">
          <span className="font-semibold">Official Website Notice:</span> Our official web site is www.aaicaretaker.in. (Please note that the previous website www.aaicaretaker.org.in is no longer active).
        </div>
</section>


{/* Patron Recognition Section */}
<section className={`${wrap} py-5 `}>

  {/* Section Introduction */}
  <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
    <div>
      <p className={`${eyebrow} text-primary`}>
        WITH GRATITUDE.
      </p>

      <h2 className="mt-5 text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-primary md:text-[48px]">
        Our Patrons.
      </h2>

      <p className="mt-5 max-w-[620px] text-[15px] leading-relaxed text-muted-foreground">
       A heartfelt thank you to those who make our mission possible.
      </p>
    </div>
  </div>
  
{/* Patron Cards */}
<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ">

  {patronLogos.map((patron) => (
    <article
      key={patron.name}
      className="overflow-hidden rounded-md bg-card
      transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
      
    >
      <div className="flex aspect-[330/220] w-full items-center justify-center bg-secondary/30">
        <img
          src={patron.image}
          alt={patron.name}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="p-6">
        <h3 className="text-[22px] font-medium text-primary">
          {patron.name}
        </h3>
      </div>
    </article>
  ))}

</div>

</section>

      <section className="bg-forest text-primary-foreground">
        <div className={`${wrap} grid gap-12 py-20 md:grid-cols-2`}>
          <div>
            <p className={`${eyebrow} text-gold`}>Make room for care</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.2]">Your time. Your skills. A place to begin.</h2>
            <p className="mt-6 text-[13px] leading-relaxed text-primary-foreground/85">Tell us what you care about. Info about volunteering in education, environment or health.</p>
            <a href="/contact" className="mt-6 inline-flex rounded-[3px] bg-gold px-4 py-2.5 text-[13px] font-semibold text-forest">Get involved →</a>
          </div>
        </div>
      </section>

      <SiteFooter />
      <Analytics />
    </div>
    
  );
}
