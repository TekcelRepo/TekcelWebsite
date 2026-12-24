import { FiActivity, FiAward, FiBriefcase, FiClipboard, FiDroplet, FiFileText, FiHeart, FiHome, FiLayers, FiLifeBuoy, FiMapPin, FiMessageSquare, FiNavigation, FiPlusSquare, FiRepeat, FiScissors, FiSearch, FiSend, FiShield, FiUserCheck, FiUserPlus, FiUsers } from "react-icons/fi";

export const lead = "Healthcare never stops, and neither does the need for skilled professionals. Tekcel Consulting Inc. provides specialized healthcare staffing and recruitment solutions to healthcare organizations across the United States. We connect qualified healthcare professionals with contract, travel, local, and permanent opportunities while helping healthcare organizations address workforce requirements with responsive and reliable recruitment support.";

export const meta = {
  title: "Healthcare Staffing - Tekcel",
  description: "Tekcel Consulting Inc. provides specialized healthcare staffing and recruitment solutions to healthcare organizations across the United States.",
};

export const specialties = [
  { icon: FiActivity, photo: "nursing", alt: "Registered nurse smiling in a hospital ward", title: "Nursing", text: "Registered and licensed nurses for acute, specialty and community care settings.", tags: ["RN", "LPN/LVN", "CNA", "Med-Surg", "Telemetry", "ICU", "ER", "OR", "PACU", "L&D", "Behavioral Health", "Home Health"], link: "Request nursing talent" },
  { icon: FiPlusSquare, photo: "allied-health", alt: "Allied health technologist operating medical imaging equipment", title: "Allied Health", text: "Skilled technologists and technicians across surgical, imaging and respiratory care.", tags: ["Surgical Techs", "Sterile Processing", "Respiratory Therapists", "CT / MRI / X-Ray", "Ultrasound", "Cath Lab", "Medical Assistants"], link: "Request allied talent" },
  { icon: FiDroplet, photo: "laboratory", alt: "Clinical laboratory technologist examining a sample under a microscope", title: "Laboratory", text: "Clinical laboratory professionals who keep testing accurate and results on time.", tags: ["MLS", "MLT", "MT", "CLS", "Phlebotomists", "Histotechnologists", "Lab Techs"], link: "Request lab talent" },
  { icon: FiUserCheck, photo: "therapy", alt: "Physical therapist assisting a patient with a mobility rehabilitation exercise", title: "Therapy & Rehabilitation", text: "Therapists who help patients regain movement, independence and communication.", tags: ["PT", "PTA", "OT", "COTA", "SLP"], link: "Request therapy talent" },
];

export const models = [
  { icon: FiFileText, title: "Contract Staffing", text: "Fixed-term professionals to cover rising demand, special projects and seasonal peaks." },
  { icon: FiNavigation, title: "Travel Healthcare Staffing", text: "Travel clinicians placed wherever your facility needs them across the United States." },
  { icon: FiMapPin, title: "Local Contract", text: "Local professionals on contract, without the added cost of relocation or housing." },
  { icon: FiRepeat, title: "Contract-to-Hire", text: "See how a professional performs on the job before you make a permanent offer." },
  { icon: FiAward, title: "Direct Hire / Permanent Job", text: "Permanent placement for long-term roles, plus flexible per diem / PRN shift coverage for call-outs and short-term gaps — whichever fits your team." },
];

export const organizations = [
  { icon: FiPlusSquare, title: "Hospitals & Health Systems" },
  { icon: FiHome, title: "Outpatient Centers" },
  { icon: FiHeart, title: "Long-Term Care" },
  { icon: FiUsers, title: "Skilled Nursing Facilities" },
  { icon: FiLayers, title: "Imaging & Laboratories" },
  { icon: FiScissors, title: "Ambulatory Surgery Centers" },
];

export const steps = [
  { icon: FiClipboard, title: "Requirement Analysis", text: "We learn your roles, shifts, credentials and timelines." },
  { icon: FiSearch, title: "Sourcing", text: "We search our network and targeted channels for matching talent." },
  { icon: FiShield, title: "Screening & Qualification", text: "Experience, skills and credentials are reviewed against your needs." },
  { icon: FiSend, title: "Candidate Submission", text: "You receive shortlisted profiles that are ready for review." },
  { icon: FiMessageSquare, title: "Interview & Selection", text: "We coordinate interviews and support your hiring decision." },
  { icon: FiUserPlus, title: "Onboarding Support", text: "We help gather documents and complete onboarding steps." },
  { icon: FiLifeBuoy, title: "Assignment Support", text: "We stay in touch through the assignment to keep things on track." },
];

export const checks = [
  "Professional license and certification verification",
  "Background checks, as required by the facility",
  "Immunization and health records",
  "Skills checklists and competency documentation",
  "Professional reference checks",
  "Facility-specific onboarding paperwork",
];

export const start = [
  { icon: FiBriefcase, title: "For Healthcare Employers", text: "Share your requirements and our team will respond with a staffing plan and qualified candidates.", button: { label: "Request Healthcare Talent", href: "/request-talent/" } },
  { icon: FiUserCheck, title: "For Healthcare Professionals", text: "Find contract, travel, local and permanent opportunities that match your specialty and goals.", button: { label: "Explore Healthcare Jobs", href: "/healthcare-jobs/" } },
];
