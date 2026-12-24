import { FaCheck, FaCircleCheck, FaCircleInfo, FaCode, FaCreditCard, FaDollarSign, FaEnvelope, FaFlag, FaGift, FaGlobe, FaMagnifyingGlass, FaPhone, FaRocket, FaStethoscope, FaTriangleExclamation } from "react-icons/fa6";
import { Audience } from "../components/Audience";
import { InfoCards, InfoHeading, SideCards } from "../components/InfoCards";
import { LineButton } from "../components/LineButton";
import { pageMetadata } from "../seo";
import { email, phones } from "../site";

const FULL = "mx-auto w-[88.9%] max-w-[1600px]";
const mail = <a href={`mailto:${email}`}>{email}</a>;
const phone = <a href={phones[0].href} className="whitespace-nowrap">{phones[0].label}</a>;
const LINKS = "[&_a]:text-[#d42c18] [&_a]:hover:underline";

export const metadata = pageMetadata({
  title: "Recruitment Fraud Alert - Tekcel",
  description: "Fraudulent job offers and fake recruiter profiles are on the rise across the staffing industry. Learn how we really communicate, spot the warning signs, and report anything suspicious.",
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
  { icon: FaFlag, title: "3. Report It", text: <>If you have been targeted, report the incident to the FTC at <a href="https://reportfraud.ftc.gov">reportfraud.ftc.gov</a> or the FBI at <a href="https://www.ic3.gov">ic3.gov</a>.</> },
];

export default function FraudPage() {
  return (
    <>
      <section className="bg-ink py-16 text-white lg:pt-[110px] lg:pb-[90px]">
        <div className={FULL}>
          <h1 className="pb-2.5 text-[32px]">Recruitment Fraud Alert</h1>
          <p className="max-w-[820px] pb-8 text-[17px] leading-[1.6] text-mist">Fraudulent job offers and fake recruiter profiles are on the rise across the staffing industry. Tekcel Consulting Inc. is committed to protecting candidates and clients. Learn how we really communicate, spot the warning signs, and report anything suspicious.</p>
          <div className="flex flex-wrap gap-4">
            <LineButton href="/contact-us/" on="black">Contact Our Team</LineButton>
            <LineButton href="/healthcare-jobs/" on="black">Explore Real Openings</LineButton>
          </div>
        </div>
      </section>
      <section className="bg-[#f5f5f5] py-14 lg:py-[90px]">
        <div className={FULL}>
          <InfoHeading title="How Tekcel Really Communicates" text="Every genuine message from our recruitment team comes through these official channels. If a message does not match, treat it with caution." />
          <InfoCards items={channels} />
        </div>
      </section>
      <section className="bg-white py-14 lg:py-[90px]">
        <div className={FULL}>
          <InfoHeading title="Common Red Flags" text="Recruitment fraud usually follows the same patterns. If you see any of these, stop and verify before sharing anything." />
          <InfoCards items={flags} className="bg-[#f6f5f3]" />
        </div>
      </section>
      <section className="bg-ink py-14 text-white lg:py-[90px]">
        <div className={`${FULL} grid gap-12 lg:grid-cols-2 lg:gap-[70px]`}>
          <div>
            <h2 className="pb-6 text-[26px]">Tekcel Will Never Ask You To…</h2>
            <ul className="space-y-6">
              {never.map((n) => <li key={n} className="flex gap-4"><FaCircleCheck aria-hidden className="mt-0.5 size-7 shrink-0 text-brand" />{n}</li>)}
            </ul>
          </div>
          <SideCards
            items={[
              { icon: FaCircleInfo, title: "In doubt? Verify first.", text: <>Forward any suspicious message or offer to {mail} or call {phone}. We will confirm whether it came from us.</> },
              { icon: FaCheck, title: "Where Real Openings Live", text: "All legitimate Tekcel opportunities are posted on this website and communicated by our verified channels above." },
            ]}
          />
        </div>
      </section>
      <section className="bg-[#f5f5f5] py-14 lg:py-[90px]">
        <div className={FULL}>
          <InfoHeading title="How to Verify and Report" text="Three simple steps protect you and help us stop fraudsters." />
          <InfoCards items={steps} className={`bg-white shadow-lg ${LINKS}`} />
        </div>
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
