import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Microscope, MapPin } from "lucide-react";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Tests", href: "#popular-tests" },
  { label: "Health Packages", href: "#health-packages" },
  { label: "Home Collection", href: "#home-collection-form" },
];

const serviceLinks = [
  { label: "Blood Tests", href: "#popular-tests" },
  { label: "Pathology", href: "#services-heading" },
  { label: "Urine Testing", href: "#urine-testing" },
  { label: "Health Packages", href: "#health-packages" },
];

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer id="site-footer" className="contrast-section pt-12 sm:pt-14 lg:pt-16">
      <div className="page-shell">
        <div className="grid gap-9 border-b border-[var(--contrast-border)] pb-10 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.3fr_0.9fr_1fr_1fr] lg:gap-8 lg:pb-12">
          <div className="max-w-xs">
            <Link href="#home" aria-label="Omkareshwar Lab home" className="focus-ring inline-flex items-center gap-3 rounded-sm">
              <span className="flex size-10 items-center justify-center border border-[var(--contrast-border)] bg-[var(--contrast-bg)] text-[var(--accent)]"><Microscope size={21} strokeWidth={1.6} aria-hidden="true" /></span>
              <span className="font-editorial text-[20px] leading-tight">Omkareshwar Lab</span>
            </Link>
            <p className="mt-4 text-xs leading-6 text-[var(--contrast-muted)]">Local diagnostic testing in Arrah, with selected tests handled in-house and additional testing supported through partner laboratories.</p>
            <p className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium text-[var(--accent)]"><MapPin size={14} aria-hidden="true" /> Arrah, Bihar</p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">Quick links</h2>
            <ul className="grid gap-3">
              {quickLinks.map((link) => <li key={link.label}><Link href={link.href} className="focus-ring rounded-sm text-xs text-[var(--contrast-muted)] transition-colors hover:text-[var(--contrast-fg)]">{link.label}</Link></li>)}
            </ul>
          </nav>

          <nav aria-label="Diagnostic services">
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">Diagnostic services</h2>
            <ul className="grid gap-3">
              {serviceLinks.map((link) => <li key={link.label}><Link href={link.href} className="focus-ring rounded-sm text-xs text-[var(--contrast-muted)] transition-colors hover:text-[var(--contrast-fg)]">{link.label}</Link></li>)}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">Contact</h2>
            <ul className="grid gap-3 text-xs leading-5 text-[var(--contrast-muted)]">
              <li><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--contrast-fg)]">Phone</span>Phone number to be confirmed</li>
              <li><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--contrast-fg)]">Address</span>Street address to be confirmed</li>
              <li><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--contrast-fg)]">Working hours</span>To be confirmed</li>
            </ul>
            <Link href="#contact" className="focus-ring mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent)] transition-colors hover:text-[var(--contrast-fg)]">View contact details <ArrowUpRight size={13} aria-hidden="true" /></Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-5 text-[10px] text-[var(--contrast-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Omkareshwar Lab. All rights reserved.</p>
          <nav aria-label="Legal information" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#privacy-policy" aria-label="Privacy Policy, placeholder link" className="focus-ring rounded-sm transition-colors hover:text-[var(--contrast-fg)]">Privacy Policy <span className="text-[var(--accent)]">(coming soon)</span></a>
            <a href="#terms-and-conditions" aria-label="Terms and Conditions, placeholder link" className="focus-ring rounded-sm transition-colors hover:text-[var(--contrast-fg)]">Terms &amp; Conditions <span className="text-[var(--accent)]">(coming soon)</span></a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
