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
  { title: "Looking for Talent?", label: "Request Talent", href: "/request-talent/", className: "bg-petal" },
  { title: "Looking for a Job?", label: "See Openings", href: "/healthcare-jobs/", className: "bg-sky" },
  { title: "General Inquiries", label: "Use Form Below", href: "#contact-form", className: "bg-fog" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        background="/images/banners/hexagons.png"
        title="Let’s Connect and Create Something Great"
        text="Whether you have a question, a project, or an idea—we’re here to help. Reach out and let’s make it happen together."
      />
      <ul className="grid lg:grid-cols-3">
        {choices.map((c) => (
          <li key={c.title} className={`flex flex-col items-start justify-between gap-8 px-(--edge) py-10 lg:min-h-[260px] lg:px-10 lg:py-12 lg:first:pl-(--edge) ${c.className}`}>
            <h2 className="t3">{c.title}</h2>
            <LineButton href={c.href} on="white">{c.label}</LineButton>
          </li>
        ))}
      </ul>
      <section className="px-(--edge) pt-16 lg:pt-28">
        <h2 className="t1">Your Search <span className="text-signal">Ends Here!</span></h2>
        <div className="gap-14 pt-10 lg:columns-2 lg:pt-14">
          <p className="break-inside-avoid pb-5">Here at TEKCEL, Our People are passionate about our corporate purpose and values. We are committed to building mutually rewarding, long term relationship and are committed to our clients’ lasting success. Just tell us what your hiring needs are and we will take it from there.</p>
          <p className="break-inside-avoid">We say what we mean, we do what we say! To give you a better insight into our industry experience and specific areas of expertise in Human Resources Recruitment Services, please contact us using any form of communication as shown below. Our team will be in touch with you within 24 hours</p>
        </div>
      </section>
      <section className="pt-16 lg:pt-28">
        <SectionHeading title="Get In" accent="Touch" className="px-(--edge) pb-10" />
        <div id="contact-form" className="grid lg:grid-cols-2">
          <div className="bg-fog px-(--edge) py-12 lg:py-16 lg:pr-16">
            <InquiryForm id="contact" title="Please fill in the below form!">
              Note: Job seeker? Visit our <Link href="/careers/" className="underline">Careers page</Link>
            </InquiryForm>
          </div>
          <iframe src={MAP} title="Tekcel office on the map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-[420px] w-full border-0 bg-sky lg:h-full" />
        </div>
      </section>
    </>
  );
}
