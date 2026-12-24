import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaLinkedinIn, FaLocationDot, FaPhone, FaXTwitter } from "react-icons/fa6";
import { email, footer, offices, phones, social } from "../site";

function Contact({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span aria-hidden className="icon-grow mt-1 flex size-[45px] shrink-0 items-center justify-center rounded-full bg-brand-dark text-lg">
        {icon}
      </span>
      <div className="min-w-0">
        <h2 className="pb-2.5 text-xl">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden rounded-[21px] bg-[#20232b] text-white">
      <Image src="/images/brand/footer-bg.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="mx-auto w-[80%] max-w-[1440px] pt-20">
        <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8 xl:px-5">
          {offices.map((o) => (
            <Contact key={o.title} icon={<FaLocationDot />} title={o.title}>
              <address className="not-italic">{o.address}</address>
            </Contact>
          ))}
          <Contact icon={<FaEnvelope />} title="Email">
            <a href={`mailto:${email}`} className="transition-colors hover:text-brand">{email}</a>
          </Contact>
          <Contact icon={<FaPhone />} title="Phone">
            {phones.map((p) => (
              <a key={p.href} href={p.href} className="block transition-colors hover:text-brand">{p.label}</a>
            ))}
          </Contact>
        </div>
        <nav aria-label="Footer" className="grid gap-9 pt-16 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="pb-3 text-[15px] uppercase tracking-[1.2px]">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-block py-1.5 text-[14.5px] text-white/80 transition-colors hover:text-brand">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-24 rounded-t-[28px] bg-slate">
          <div className="flex flex-col items-center gap-7 px-[6.5%] py-14 text-center xl:flex-row xl:justify-between">
            <Image src="/images/brand/logo-footer.png" alt="Tekcel" width={161} height={60} unoptimized />
            <p data-reveal="grow" className="max-w-[530px]">{footer.tagline}</p>
            <div className="flex gap-4 xl:pr-10">
              <a href={social.linkedin} aria-label="Tekcel on LinkedIn" className="flex size-11 items-center justify-center rounded-full border border-white transition-colors hover:text-brand"><FaLinkedinIn /></a>
              <a href={social.x} aria-label="Tekcel on X" className="flex size-11 items-center justify-center rounded-full border border-white transition-colors hover:text-brand"><FaXTwitter /></a>
            </div>
          </div>
          <p className="rounded-[28px] border border-white/30 bg-ink px-5 py-2.5 text-center">
            {footer.copyright} | Designed &amp; Developed by{" "}
            <a href="https://cgxperts.com/" className="hover:underline">CGxperts</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
