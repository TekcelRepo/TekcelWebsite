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
  if ("h2" in b) return <h2 key={i} className="t3 pt-8">{b.h2}</h2>;
  if ("h3" in b) return <h3 key={i} className="pt-3 text-xl">{b.h3}</h3>;
  if ("ul" in b) return <ul key={i} className="list-disc pl-4">{b.ul.map((l) => <li key={l}>{rich(l)}</li>)}</ul>;
  return <p key={i}>{rich(b.p)}</p>;
}

export default function PrivacyPage() {
  return (
    <section className="grid gap-x-20 gap-y-10 px-(--edge) py-14 lg:grid-cols-[5fr_7fr] lg:py-24">
      <h1 className="t1 self-start lg:sticky lg:top-32">Privacy Policy</h1>
      <div className="max-w-[72ch] space-y-4">{blocks.map(render)}</div>
    </section>
  );
}
