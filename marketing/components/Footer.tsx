import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaLinkedinIn, FaLocationDot, FaPhone, FaXTwitter } from "react-icons/fa6";
import { email, footer, offices, phones, social } from "../site";

function Contact({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-white/20 pt-5">
      <h2 className="flex items-center gap-2.5 pb-2.5 text-xl"><span aria-hidden className="text-base text-white">{icon}</span>{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-header px-(--edge) pt-14 text-white lg:pt-20">
      <div className="flex flex-col gap-10 pb-12 lg:flex-row lg:items-start lg:justify-between lg:gap-20 lg:pb-16">
        <p data-reveal="rise" className="t3 max-w-[34ch] text-[clamp(1.5rem,2.3vw,2.1rem)]!">{footer.tagline}</p>
        <div className="shrink-0">
          <Image src="/images/brand/logo-footer.png" alt="Tekcel" width={161} height={60} unoptimized />
          <div className="flex gap-3 pt-7">
            <a href={social.linkedin} aria-label="Tekcel on LinkedIn" className="flex size-12 items-center justify-center border border-white/60 transition-colors hover:bg-white hover:text-header"><FaLinkedinIn /></a>
            <a href={social.x} aria-label="Tekcel on X" className="flex size-12 items-center justify-center border border-white/60 transition-colors hover:bg-white hover:text-header"><FaXTwitter /></a>
          </div>
        </div>
      </div>
      <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-4">
        {offices.map((o) => (
          <Contact key={o.title} icon={<FaLocationDot />} title={o.title}>
            <address className="max-w-[32ch] not-italic">{o.address}</address>
          </Contact>
        ))}
        <Contact icon={<FaEnvelope />} title="Email">
          <a href={`mailto:${email}`} className="hover:underline">{email}</a>
        </Contact>
        <Contact icon={<FaPhone />} title="Phone">
          {phones.map((p) => (
            <a key={p.href} href={p.href} className="block hover:underline">{p.label}</a>
          ))}
        </Contact>
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-9 pt-14 xl:grid-cols-4">
        {footer.columns.map((col) => (
          <div key={col.title}>
            <h2 className="pb-3 text-lg text-white">{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="inline-block py-1.5 underline-offset-4 hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <p className="mt-16 border-t border-white/20 py-6 text-base">
        Designed &amp; Developed by{" "}
        <a href="https://cgxperts.com/" className="hover:underline">CGxperts</a>
      </p>
    </footer>
  );
}
