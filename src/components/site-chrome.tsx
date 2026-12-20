import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const wrap = "mx-auto w-full max-w-[1380px] px-6";
export const eyebrow = "text-[13px] font-semibold uppercase tracking-[0.08em]";
export const btnPrimary =
  "inline-flex items-center rounded-[3px] bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90";
export const btnOutline =
  "inline-flex items-center rounded-[3px] border border-primary bg-card px-4 py-2.5 text-sm font-semibold text-primary hover:bg-secondary";

const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Programs / Projects", to: "/programs" },
  { label: "Events", to: "/events" },
  { label: "Impact / Stories", to: "/impact" },
  { label: "Contact Us", to: "/contact" },
] as const;

const navCls = "text-foreground/80 hover:text-primary";
const activeCls = "font-semibold text-primary underline underline-offset-4";

export function SiteHeader() {
  const [organisationOpen, setOrganisationOpen] = useState(false);

  const organisationLinks = [
    { label: "Donors & Sponsors", to: "/donors" },
    { label: "Promoters & Trustees", to: "/trustees" },
  ];

  return (
    <header className="relative z-50 border-b border-border bg-background">
      <div
        className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}
      >
        {/* Logo */}
        <Link to="/" className="leading-tight">
          <div className="font-display text-[17px] font-semibold text-primary">
            AAI CARETAKER
          </div>
          <div className="text-[13px] tracking-wide text-muted-foreground">
            TRUST · EST. 2009
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center gap-5 text-[14px]">
          <Link
            to="/"
            className={navCls}
            activeProps={{ className: activeCls }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={navCls}
            activeProps={{ className: activeCls }}
          >
            About Us
          </Link>

          <Link
            to="/programs"
            className={navCls}
            activeProps={{ className: activeCls }}
          >
            Programs / Projects
          </Link>

          <Link
            to="/events"
            className={navCls}
            activeProps={{ className: activeCls }}
          >
            Events
          </Link>

          <Link
            to="/impact"
            className={navCls}
            activeProps={{ className: activeCls }}
          >
            Impact / Stories
          </Link>

          {/* Our Organisation Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOrganisationOpen(!organisationOpen)}
              aria-expanded={organisationOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 ${navCls} ${
                organisationOpen ? "text-primary" : ""
              }`}
            >
              Our Organisation
              <span
                className={`text-[11px] transition-transform ${
                  organisationOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {organisationOpen && (
              <div className="absolute left-0 top-full z-50 mt-3 w-56 rounded-md border border-border bg-card py-2 shadow-lg">
                {organisationLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOrganisationOpen(false)}
                    className="block px-4 py-2.5 text-[14px] text-foreground/80 hover:bg-secondary hover:text-primary"
                    activeProps={{
                      className: "bg-secondary font-semibold text-primary",
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/contact"
            className={navCls}
            activeProps={{ className: activeCls }}
          >
            Contact Us
          </Link>

          <Link to="/donate" className={btnPrimary}>
            Donate
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-sage">
<div className={`${wrap} py-9 text-[13px] leading-relaxed text-foreground/85 md:py-14`}>
{/* Main Footer Columns */}
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[45%_25%_30%] md:gap-0">

      {/* Trust Information */}
      <div className="max-w-[390px] space-y-3 md:pr-10">
        <div className="font-display text-lg font-medium text-primary">
          AAI CARETAKER TRUST
        </div>

        <p>
          Protecting and promoting education, environment and health.
          Chembur, Mumbai. Established 2009.
        </p>

        <p>
          Room No. B/4, Ashok Nagar, Near Reliance Substation,
          Vasinaka, Chembur, Mumbai - 400 074, Maharashtra, India.
        </p>

        <p>aaicaretaker.in</p>
      </div>

      {/* Explore */}
      <div className="md:pl-6">
        <div className="font-display text-base font-medium text-primary">
          Explore
        </div>

        <ul className="mt-2 space-y-1.5">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
          <li><Link to="/programs" className="hover:text-primary">Programs / What We Do</Link></li>
          <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          <li><Link to="/donate" className="hover:text-primary">Donate</Link></li>
          <li><Link to="/impact" className="hover:text-primary">Impact / Stories</Link></li>
        </ul> 
      </div>

{/* Contact */}
<div className="flex flex-col items-start space-y-2 md:items-end md:pl-0">
  <div className="font-display text-base font-medium text-primary">
    Let’s connect
  </div>

  <p className="text-left md:text-right">
    aaicaretaker@gmail.com<br />
    +91 022 2553 0537<br />
    +91 9821 624480
  </p>

  <p className="mt-3">
    <a href="https://www.facebook.com/aaicaretaker" className="hover:text-primary">Facebook</a>
    {" · "}
    <a href="https://x.com/aaicaretakerngo" className="hover:text-primary">Twitter</a>
  </p>
</div>

    </div>

    {/* Legal Information */}
    <div className="mt-8 space-y-4 border-t border-border pt-6 md:mt-10 md:space-y-8 md:pt-8">
      <p>
        Historical registration as shown: Reg. No. F 38629 &amp; Reg. No.
        MAH/Mum/855/09 GBBSD | 80G &amp; 12AA Reg No. 42990. Current
        registration and tax status must be verified; no current tax
        deduction eligibility is asserted.
      </p>

      <p>
        © 2026 AAI Caretaker.<br />
        Designed &amp; Developed by TTM
      </p>
    </div>

  </div>
</footer>
  );
}
