import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import { site } from "@/lib/site";

// Transparent header that floats over each page's dark hero.
export default function Header() {
  return (
    <header id="top" className="absolute inset-x-0 top-0 z-30">
      {/* Contact bar */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 border-b border-white/15 px-4 py-2 text-xs text-white/90 sm:gap-x-6 sm:text-sm">
        <span className="whitespace-nowrap">
          Contact Us: <span className="font-semibold">{site.phone}</span>
        </span>
        <span className="whitespace-nowrap">
          Fax: <span className="font-semibold">{site.faxNumber}</span>
        </span>
      </div>

      {/* Navigation */}
      <Container>
        <div className="flex items-center justify-between pt-3 pb-6">
          <Link href="/">
            <Logo variant="light" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/90 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
