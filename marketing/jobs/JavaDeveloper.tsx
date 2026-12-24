import { LineButton } from "../components/LineButton";
import { pageMetadata } from "../seo";
import { careersEmail } from "../site";
import { type JobDescription, JobPage } from "./JobPage";

export const metadata = pageMetadata({
  title: "Remote Software Developer Job – Tekcel",
  description: "Apply now for a U.S.-based remote software developer job at Tekcel. Full-time, multiple openings, 8+ years experience required.",
  path: "/java-developer/",
});

const job: JobDescription = {
  title: "Java Developer",
  facts: [["Experience", "8+ Years"], ["Education", "Minimum of Bachelor’s Degree"], ["Job Type", "Full-Time"], ["Positions", "Multiple Openings"], ["Location", "Ashburn, VA"]],
  sections: [
    { title: "Job Summary:", text: "Java Spring Boot Developer responsible for building scalable healthcare APIs that process HIPAA and insurance data using Kafka, MongoDB, and Jenkins. Ensures high performance, security, and code quality through automated testing, CI/CD pipelines, and proactive DevOps support." },
    {
      title: "Key Responsibilities:",
      list: [
        "Design and implement scalable Spring Boot RESTful APIs that process various healthcare-related files, including HIPAA and insurance data, on daily, weekly, and monthly cycles.",
        "Validate files using Kafka messaging queues, and store in MongoDB for secure and efficient access.",
        "Ensure code robustness and maintainability by writing comprehensive unit and integration tests using JUnit and Mockito.",
        "Monitor and manage pods to handle seasonal traffic spikes and maintain high availability.",
        "Automate CI/CD processes using Jenkins pipelines, GitHub webhooks, and SonarQube for continuous code quality checks.",
        "Maintain APIs that benefit downstream applications.",
        "Contribute to DevOps activities, including managing deployment pipelines across environments, updating Kafka certificates, and monitoring DNS connectivity to ensure seamless and secure operations.",
      ],
    },
    {
      title: "Required Qualifications:",
      list: [
        "Must have Master’s degree or it’s foreign equivalent in Computer Science, Information Systems, Information Technology, or a related field and 6 months experience in job offered or in software development.",
        "Job at Ashburn, VA, and other unanticipated client locations across the U.S.",
        "Employer will accept any suitable combination of education, training, and/or experience.",
      ],
    },
  ],
};

export default function JavaDeveloperPage() {
  return (
    <JobPage job={job}>
      <LineButton href={`mailto:${careersEmail}`} on="white">Apply Now</LineButton>
      <address className="space-y-3 pt-12 not-italic">
        <p><strong>Tekcel Consulting, Inc</strong>.</p>
        <p>44330 Premier Plaza, Suite 100,</p>
        <p>Ashburn, VA 20147</p>
      </address>
    </JobPage>
  );
}
