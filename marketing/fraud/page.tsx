import { FaCheck, FaCircleCheck, FaCircleInfo, FaCode, FaCreditCard, FaDollarSign, FaEnvelope, FaFlag, FaGift, FaGlobe, FaMagnifyingGlass, FaPhone, FaRocket, FaStethoscope, FaTriangleExclamation } from "react-icons/fa6";
import { Audience } from "../components/Audience";
import { InfoCards, SideCards } from "../components/InfoCards";
import { LineButton } from "../components/LineButton";
import { SectionHeading } from "../components/SectionHeading";
import { pageMetadata } from "../seo";
import { email, phones } from "../site";

const LINK = "font-bold text-[#b81d0c] hover:underline";
const mail = <a href={`mailto:${email}`} className={LINK}>{email}</a>;
const phone = <a href={phones[0].href} className={`${LINK} whitespace-nowrap`}>{phones[0].label}</a>;

export const metadata = pageMetadata({
  title: "Recruitment Fraud Alert - Tekcel",
  description: "Fake job offers in Tekcel's name? Learn how our recruiters really communicate, how to spot the warning signs, and how to report anything suspicious.",
  path: "/recruitment-fraud-alert/",
});

const channels = [
  { icon: FaEnvelope, title: "Official Email", text: <>Our recruiters only write from verified company addresses ending in <strong>@tekcelinc.com</strong>, such as info@tekcelinc.com and careers@tekcelinc.com.</> },
  { icon: FaPhone, title: "Official Phone Lines", text: <>We call from our published numbers: <strong>{phones[0].label}</strong> and <strong>{phones[1].label}</strong>. Callers may always ask us to verify details in writing by email.</> },
  { icon: FaGlobe, title: "Our Website Only", text: <>Authentic openings appear on <strong>tekcelinc.com</strong>. Job offers delivered only through chat apps, personal social media, or unlisted websites are not from us.</> },
];

const flags = [
  { icon: FaDollarSign, title: "Requests for Payment", text: "Any request for fees, deposits, training costs, visa or processing charges at any stage of recruitment is fraud. Tekcel never charges candidates." },
  { icon: FaRocket, title: "Instant, Guaranteed Offers", text: "No interview, a same-day offer, or promises of unusually high pay are classic signs of a scam. Real hiring includes real conversations." },
  { icon: FaCreditCard, title: "Bank Details Too Early", text: "We never ask for bank accounts, card numbers, or financial information before you have a signed offer and are in formal onboarding." },
  { icon: FaGlobe, title: "Unofficial Email Domains", text: "Offers from Gmail, Outlook, Yahoo or look-alike domains (extra letters, hyphens, different endings) are not sent by Tekcel." },
  { icon: FaTriangleExclamation, title: "Pressure and Urgency", text: "Threats to withdraw an offer unless you act immediately, or requests to keep the offer secret, are manipulation tactics. We never rush candidates this way." },
  { icon: FaGift, title: "Odd Payment Methods", text: "Gift cards, cryptocurrency, wire transfers to individuals, or payment apps have no place in legitimate recruitment. Ever." },
];

const never = [
  "Pay any fee at any stage of the recruitment process",
  "Share bank or financial details before a signed offer and formal onboarding",
  "Buy equipment or software from a third party with a promise of reimbursement",
  "Receive or accept an official offer through personal chat or social apps",
  "Submit identity documents over unsecured channels",
];

const steps = [
  { icon: FaMagnifyingGlass, title: "1. Verify the Sender", text: "Check the email domain character by character, and compare the phone number with the official lines listed above." },
  { icon: FaPhone, title: "2. Contact Us Directly", text: <>Email {mail} or call {phone} and we will confirm whether the contact is genuine.</> },
  { icon: FaFlag, title: "3. Report It", text: <>If you have been targeted, report the incident to the FTC at <a className={LINK} href="https://reportfraud.ftc.gov">reportfraud.ftc.gov</a> or the FBI at <a className={LINK} href="https://www.ic3.gov">ic3.gov</a>.</> },
];

export default function FraudPage() {
  return (
    <>
      <section className="bg-petal px-(--edge) py-16 lg:py-24">
        <h1 className="t1 max-w-[12ch]">Recruitment Fraud Alert</h1>
        <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:pt-14">
          <p className="max-w-[70ch] text-lg lg:col-span-7">Fraudulent job offers and fake recruiter profiles are on the rise across the staffing industry. Tekcel Consulting Inc. is committed to protecting candidates and clients. Learn how we really communicate, spot the warning signs, and report anything suspicious.</p>
          <div className="flex flex-wrap content-start gap-3.5 lg:col-span-5 lg:justify-end">
            <LineButton href="/contact-us/" on="white">Contact Our Team</LineButton>
            <LineButton href="/healthcare-jobs/" on="white">Explore Real Openings</LineButton>
          </div>
        </div>
      </section>
      <section className="px-(--edge) py-16 lg:py-28">
        <SectionHeading title="How Tekcel Really Communicates" text="Every genuine message from our recruitment team comes through these official channels. If a message does not match, treat it with caution." className="pb-12 lg:pb-16" />
        <InfoCards items={channels} />
      </section>
      <section className="bg-fog px-(--edge) py-16 lg:py-28">
        <SectionHeading title="Common Red Flags" text="Recruitment fraud usually follows the same patterns. If you see any of these, stop and verify before sharing anything." className="pb-12 lg:pb-16" />
        <InfoCards items={flags} />
      </section>
      <section className="grid gap-14 px-(--edge) py-16 lg:py-28 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          <h2 className="t2 pb-10">Tekcel Will Never Ask You To…</h2>
          <ul className="border-t-2 border-ink">
            {never.map((n) => <li key={n} className="flex gap-4 border-b border-ink/25 py-5 text-lg"><FaCircleCheck aria-hidden className="mt-1 size-6 shrink-0 text-signal" />{n}</li>)}
          </ul>
        </div>
        <div className="self-start bg-sky p-5">
          <SideCards
          items={[
            { icon: FaCircleInfo, title: "In doubt? Verify first.", text: <>Forward any suspicious message or offer to {mail} or call {phone}. We will confirm whether it came from us.</> },
            { icon: FaCheck, title: "Where Real Openings Live", text: "All legitimate Tekcel opportunities are posted on this website and communicated by our verified channels above." },
          ]}
        />
        </div>
      </section>
      <section className="bg-fog px-(--edge) py-16 lg:py-28">
        <SectionHeading title="How to Verify and Report" text="Three simple steps protect you and help us stop fraudsters." className="pb-12 lg:pb-16" />
        <InfoCards items={steps} />
      </section>
      <Audience
        title="Looking for a Real Opportunity?"
        text="Every genuine Tekcel opening starts here — never with a payment request."
        items={[
          { icon: FaStethoscope, title: "Healthcare Careers", text: "Contract, travel, local and permanent roles for nursing, allied health, laboratory and therapy professionals.", button: { label: "Explore Healthcare Jobs", href: "/healthcare-jobs/" } },
          { icon: FaCode, title: "Technology Careers", text: "Software, design and IT roles at Tekcel and with our clients across the United States.", button: { label: "See Open Positions", href: "/careers/" } },
        ]}
      />
    </>
  );
}
