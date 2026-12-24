export const meta = {
  title: "Tekcel Consulting | IT Staffing, ERP, Cybersecurity Experts",
  description:
    "Partner with Tekcel Consulting for expert IT staffing, ERP, cybersecurity & digital solutions. Tailored services backed by decades of experience.",
};

export const hero = {
  eyebrow: "One Trusted Partner",
  title: ["Technology. Talent.", "Healthcare."],
  text: "Building stronger organizations through technology solutions and specialized workforce services. Tekcel Consulting Inc. helps organizations solve critical business and workforce challenges through innovative technology solutions and specialized staffing services, combining industry expertise, responsive service, and a people-first approach.",
  buttons: [
    { label: "Explore Our Solutions", href: "#tk-divisions" },
    { label: "Request Talent", href: "/request-talent/" },
    { label: "Find Jobs", href: "/healthcare-jobs/" },
  ],
  caption: "Expertise meets opportunity.",
};

export const about = {
  eyebrow: "ABOUT US",
  title: "Expertise That Connects",
  accent: "Technology, Talent & Business",
  paragraphs: [
    "At Tekcel Consulting Inc., we believe successful organizations are built with the right combination of people, technology, and strategy. We provide technology consulting, digital solutions, and specialized staffing services designed around the evolving needs of our clients.",
    "With the expansion of our Healthcare Staffing division, Tekcel now connects healthcare organizations with qualified professionals across Nursing, Allied Health, Laboratory, Therapy, and Healthcare Support specialties.",
  ],
  button: { label: "Learn More About Tekcel", href: "/about-us/" },
};

export const divisions = {
  title: "Two Divisions. One Trusted Partner.",
  text: "Technology expertise and specialized workforce services, delivered by one team that understands your business.",
  technology: {
    title: "Technology Solutions",
    text: "Consulting and delivery that help you modernize, protect and scale your business.",
    list: "Cybersecurity · Digital Transformation · ERP Solutions · AI & Data Analytics · Software Engineering · Project Management",
    button: { label: "Explore Technology Solutions", href: "#tk-services" },
  },
  staffing: {
    title: "Healthcare Staffing & Workforce Solutions",
    text: "Qualified professionals for healthcare, technology and business roles, on the engagement model that suits you.",
    listStrong: "Healthcare Staffing",
    list: " · IT Staffing · Professional Staffing · Contract · Contract-to-Hire · Direct Hire",
    button: { label: "Explore Staffing Solutions", href: "/healthcare-staffing/" },
  },
};

export const expertise = {
  title: "Our",
  accent: "Expertise",
  text: "We bridge the gap between strategy and execution with tailored solutions.",
  cards: [
    {
      icon: "/images/home/project-management.png",
      title: "Project Management",
      text: "With Our Expert Project Management Services, We Help You Navigate Complex Projects From Initiation To Completion. We Ensure The Right Processes, Teams, And Tools Are In Place To Meet Your Objectives, Driving Results That Exceed Expectations.",
      href: "/tekcel-professional/#projectmanagement",
    },
    {
      icon: "/images/home/erp.png",
      title: "ERP Solutions & Consulting",
      text: "Our ERP Solutions Are Powerful Tools That Transform How Businesses Operate. By Streamlining Your Workflows And Enhancing Collaboration, We Deliver Custom-Tailored Solutions That Simplify Complex Business Processes And Boost Productivity.",
      href: "/tekcel-professional/#erpsolutions",
    },
  ],
};

type ServiceItem = { label: string; linkText?: string; href?: string };
type Service = { name: string; title: string; text: string; items: ServiceItem[]; href: string; image: string; width: number; height: number };

export const services: { title: string; accent: string; text: string; cards: Service[] } = {
  title: "Our",
  accent: "Services",
  text: "Tekcel Consulting offers full-spectrum IT services that enable businesses to tackle digital challenges and unlock their full potential.",
  cards: [
    {
      name: "Cyber",
      title: "Safeguarding Your Digital Future",
      text: "Protect your organization from cyber threats with our expert services.",
      items: [
        { label: "Cyber Strategy & Governance." },
        { label: "Threat Intelligence" },
        { label: "Identity & Access Management" },
        { label: "Incident Response Planning" },
        { label: "Security Analytics" },
      ],
      href: "/cyber-strategy/",
      image: "/images/home/cyber.png",
      width: 122,
      height: 115,
    },
    {
      name: "Digital",
      title: "Driving Innovation and Engagement",
      text: "Transform your business with digital solutions that optimize performance.",
      items: [
        { label: "Web Development & Creative Design" },
        { label: "CRM & Loyalty Solutions" },
        { linkText: "Artificial Intelligence", href: "/tekcel-digital/#ai_solutions", label: " & Data Analytics" },
        { label: "SEO & Media Strategy" },
        { label: "Programmatic Advertising" },
      ],
      href: "/tekcel-digital/",
      image: "/images/home/digital.png",
      width: 122,
      height: 124,
    },
    {
      name: "Professional Services",
      title: "Expertise for Every IT Need",
      text: "From IT staffing to project management, we deliver specialized talent and solutions.",
      items: [
        { label: "Software & Systems Engineering" },
        { label: "ERP Solutions & Consulting" },
        { label: "Business Intelligence & Big Data" },
        { label: "Project Management" },
        { label: "IT Help Desk & Support" },
      ],
      href: "/tekcel-professional/",
      image: "/images/home/professional.png",
      width: 122,
      height: 122,
    },
  ],
};

export const healthcare = {
  eyebrow: "HEALTHCARE DIVISION",
  title: "Healthcare Talent. When and Where You Need It.",
  text: "Tekcel Consulting’s Healthcare Staffing division connects hospitals, health systems, clinics, laboratories, long-term care facilities, rehabilitation centers, and other healthcare organizations with qualified professionals across the United States.",
  buttons: [
    { label: "Explore Healthcare Staffing", href: "/healthcare-staffing/" },
    { label: "Request Healthcare Talent", href: "/request-talent/" },
    { label: "Find Healthcare Jobs", href: "/healthcare-jobs/" },
  ],
  specialties: [
    { icon: "nursing", title: "Nursing", text: "RN · LPN/LVN · CNA · Med-Surg · Telemetry · ICU · ER · OR · PACU · L&D · Behavioral Health · Home Health" },
    { icon: "allied", title: "Allied Health", text: "Surgical Techs · Sterile Processing · Respiratory Therapists · CT/MRI/X-Ray/Ultrasound · Cath Lab · Medical Assistants" },
    { icon: "laboratory", title: "Laboratory", text: "MLS · MLT · MT · CLS · Phlebotomists · Histotechnologists · Lab Techs" },
    { icon: "therapy", title: "Therapy & Rehabilitation", text: "PT · PTA · OT · COTA · SLP" },
  ],
} as const;

export const careers = {
  title: "Join Us:",
  accent: "Careers",
  text: "Kickstart your IT career with Tekcel Consulting. Explore opportunities to learn, grow, and make an impact.",
};

export const contact = {
  title: "Stay Informed,",
  accent: "Stay Ahead",
  text: "Explore expert insights, industry trends, and the latest innovations in IT and healthcare staffing.",
  button: { label: "Contact Us", href: "/contact-us/" },
};
