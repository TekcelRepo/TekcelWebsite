import Link from "next/link";
import { LineButton } from "../components/LineButton";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { InquiryForm } from "../forms/InquiryForm";
import { pageMetadata } from "../seo";

const MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3097.996846383777!2d-77.46983292458629!3d39.06098603703597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b63bfed861e38f%3A0x6064149f1324d68!2s44330%20Premier%20Plaza%20STE%20100%2C%20Ashburn%2C%20VA%2020147%2C%20USA!5e0!3m2!1sen!2sin!4v1747057070412!5m2!1sen!2sin";

export const metadata = pageMetadata({
  title: "Contact Tekcel | IT Consulting & Staffing Experts",
  description: "Reach out to Tekcel for expert IT staffing and consulting. Connect with our team in the USA or India and get a response within 24 hours.",
  path: "/contact-us/",
});

const choices = [
  { title: "Looking for Talent?", links: [{ label: "Request Talent", href: "/request-talent/" }], on: "black", className: "bg-deep" },
  { title: "Looking for a Job?", links: [{ label: "Healthcare Jobs", href: "/healthcare-jobs/" }, { label: "IT Jobs", href: "/careers/" }], on: "red", className: "bg-solid text-white" },
  { title: "General Inquiries", links: [{ label: "Use Form Below", href: "#contact-form" }], on: "white", className: "border border-line bg-card" },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        background="/images/banners/hexagons.png"
        title="Let’s Connect and Create Something Great"
        text="Whether you have a question, a project, or an idea—we’re here to help. Reach out and let’s make it happen together."
      />
      <section className="bg-alt py-14 lg:py-[68px]">
        <ul data-stagger className="mx-auto grid w-[88%] max-w-[1320px] gap-5 md:grid-cols-3">
          {choices.map((c) => (
            <li key={c.title} className={`rounded-[32px] px-5 py-10 text-center ${c.className}`}>
              <h2 className="pb-5 text-2xl">{c.title}</h2>
              <div className="flex flex-wrap justify-center gap-3">{c.links.map((l) => <LineButton key={l.href} href={l.href} on={c.on}>{l.label}</LineButton>)}</div>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-alt py-14 lg:py-20">
        <div className="mx-auto w-[88%] max-w-[1320px]">
          <SectionHeading title="Your Search" accent="Ends Here!" width="max-w-full" />
          <div className="mx-auto max-w-[980px] space-y-4 pb-14 text-center text-muted">
            <p>Here at TEKCEL, Our People are passionate about our corporate purpose and values. We are committed to building mutually rewarding, long term relationship and are committed to our clients’ lasting success. Just tell us what your hiring needs are and we will take it from there.</p>
            <p>We say what we mean, we do what we say! To give you a better insight into our industry experience and specific areas of expertise in Human Resources Recruitment Services, please contact us using any form of communication as shown below. Our team will be in touch with you within 24 hours</p>
          </div>
          <SectionHeading title="Get In" accent="Touch" />
          <div id="contact-form" className="relative grid lg:grid-cols-2 lg:items-center lg:py-16 lg:before:absolute lg:before:inset-y-0 lg:before:right-0 lg:before:left-[32%] lg:before:rounded-[36px] lg:before:bg-deep">
            <div className="relative rounded-t-[32px] border border-line bg-card p-6 sm:p-10 lg:rounded-[36px]">
              <InquiryForm id="contact" title="Please fill in the below form!">
                Note: Job seeker? Visit our <Link href="/careers/" className="underline">Careers page</Link>
              </InquiryForm>
            </div>
            <div data-reveal="right" className="relative rounded-b-[32px] bg-deep p-4 lg:bg-transparent lg:px-8 lg:py-0">
              <iframe src={MAP} title="Tekcel office on the map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-[380px] w-full rounded-3xl border-0 lg:h-[450px]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
