import Link from "next/link";
import { pageMetadata } from "../seo";
import { SITE_URL } from "../site";
import { type Block, blocks } from "./content";

export const metadata = pageMetadata({ title: "Privacy Policy - Tekcel", description: "This Privacy Policy explains how we collect, use, store, share, and protect personal information.", path: "/privacy-policy/" });

function rich(text: string) {
  return text.split(/(\*\*.+?\*\*|https:\/\/tekcelinc\.com\/)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part === `${SITE_URL}/`) return <Link key={i} href="/" className="text-[#d42c18] hover:underline">{part}</Link>;
    return part;
  });
}

function render(b: Block, i: number) {
  if ("h2" in b) return <h2 key={i} className="pt-3 text-[26px] font-extrabold">{b.h2}</h2>;
  if ("h3" in b) return <h3 key={i} className="pt-1 text-[22px] font-extrabold">{b.h3}</h3>;
  if ("ul" in b) return <ul key={i} className="list-disc pl-4">{b.ul.map((l) => <li key={l}>{rich(l)}</li>)}</ul>;
  return <p key={i}>{rich(b.p)}</p>;
}

export default function PrivacyPage() {
  return (
    <section className="bg-white py-16 lg:py-[90px]">
      <div className="mx-auto w-[80%] max-w-[1440px] space-y-4">
        <h1 className="text-[36px] font-extrabold sm:text-[42px]">Privacy Policy</h1>
        {blocks.map(render)}
      </div>
    </section>
  );
}
