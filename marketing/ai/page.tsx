import { FiBarChart2, FiCloud, FiCpu, FiDatabase, FiPieChart, FiTrendingUp } from "react-icons/fi";
import { CardGrid, ModernHeading, RedBand, SplitHero, WIDE } from "../components/Modern";
import { pageMetadata } from "../seo";

const lead = "We help organizations harness artificial intelligence and data analytics to work smarter — from data strategy and infrastructure to machine learning models and business intelligence dashboards that drive real decisions.";

export const metadata = pageMetadata({ title: "AI & Data Analytics - Tekcel", description: "AI and data analytics consulting from Tekcel: data strategy, machine learning, business intelligence dashboards and cloud data warehousing.", path: "/ai-data-analytics/" });

const services = [
  { icon: FiDatabase, title: "Data Strategy & Governance", text: "We assess your current data landscape and build a clear roadmap for clean, reliable, well-governed data." },
  { icon: FiCpu, title: "AI & Machine Learning Solutions", text: "Custom models and applied AI that automate processes and surface insights hiding in your data." },
  { icon: FiPieChart, title: "Business Intelligence & Reporting", text: "Dashboards and reporting that turn raw data into decisions your team can act on every day." },
  { icon: FiBarChart2, title: "Data Engineering & Integration", text: "Pipelines and integrations that bring data together from every system you run." },
  { icon: FiTrendingUp, title: "Predictive Analytics", text: "Forecasting models that help you anticipate demand, risk, and opportunity before they happen." },
  { icon: FiCloud, title: "Cloud Data Warehousing", text: "Modern, scalable data infrastructure built on the cloud platforms you already use." },
];

const steps = [
  { title: "Discovery & Assessment", text: "We review your current data, tools, and business goals." },
  { title: "Strategy & Roadmap", text: "We define the AI and analytics approach that fits your organization." },
  { title: "Build & Implement", text: "We build the models, pipelines, and dashboards you need." },
  { title: "Support & Optimize", text: "We monitor, refine, and scale as your data needs grow." },
];

export default function AiPage() {
  return (
    <>
      <SplitHero
        eyebrow="Technology Solutions"
        title="AI & Data Analytics"
        sub="Turn Data Into Decisions"
        text={lead}
        buttons={[{ label: "Talk to Our Team", href: "/contact-us/" }, { label: "Explore Technology Solutions", href: "/tekcel-digital/" }]}
        trust={["Data strategy & governance", "Custom AI & ML solutions", "BI dashboards that drive decisions"]}
        image="/images/photos/ai-data-analytics-hero.jpg"
        alt="Data analyst reviewing AI-driven analytics dashboards"
      />
      <section className="bg-[#f6f5f3] py-16 lg:py-[100px]">
        <div className={WIDE}>
          <ModernHeading eyebrow="What We Do" title="AI & Analytics Services Built Around Your Data" text="Wherever you are on your data journey, we help you turn information into a real business advantage." />
          <CardGrid items={services} cols={3} />
        </div>
      </section>
      <section className="bg-white py-16 lg:py-[100px]">
        <div className={WIDE}>
          <ModernHeading eyebrow="How We Work" title="A Clear Path From Data to Decisions" text="A simple, predictable process that keeps you informed from discovery to delivery." />
          <CardGrid items={steps} cols={4} />
        </div>
      </section>
      <RedBand title="Ready to Put Your Data to Work?" text="Tell us about your data and analytics goals and we’ll help you build a plan to get there." buttons={[{ label: "Talk to Our Team", href: "/contact-us/" }]} />
    </>
  );
}
