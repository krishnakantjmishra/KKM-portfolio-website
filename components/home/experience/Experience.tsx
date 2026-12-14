import { SectionHeader } from "@/components/utils/SectionHeader";
import { ExperienceItem } from "./ExperienceItem";

export const Experience = () => {
  return (
    <section className="section-wrapper" id="experience">
      <SectionHeader title="Experience" dir="l" />
      {experience.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </section>
  );
};

const experience = [
  {
    title: "The Access Group",
    position: "Software Engineer - Backend (Python, AWS)",
    time: "Jan 2024 - Present",
    location: "STAAH",
    description: (
      <>
        Engineered and scaled backend services for a global channel management platform across <b>10,000+ hotels</b>, supporting real-time search, pricing, and reservations.
        Built event-driven REST APIs and serverless microservices with <b>Python, FastAPI, AWS Lambda, API Gateway, and DynamoDB</b>.
        Owned production RCA, CloudWatch and Azure Application Insights monitoring, secure payment Lambda workflows, and unit/integration testing across CI/CD releases.
      </>
    ),
    companyLink: "https://www.theaccessgroup.com/en-gb/",
    tech: [
      "Python",
      "AWS Lambda",
      "DynamoDB",
      "API Gateway",
      "FastAPI",
      "DynamoDB",
      "S3",
      "SQS",
      "CloudWatch",
      "IAM",
      "SAM",
      "CI/CD",
      "Azure",
    ],
  },
  {
    title: "Owy Technosys",
    position: "Jr. Software Developer",
    time: "Oct 2022 - June 2023",
    location: "Surat, Gujarat",
    description: (
      <>
        Built and maintained <b>RESTful APIs</b> using <b>Node.js, Express.js, and MongoDB</b>, integrating backend endpoints with frontend application flows.
        Resolved production bugs, improved API reliability, and shipped features through structured Git workflows.
      </>
    ),
    companyLink: "https://www.owytechnosys.com/",
    tech: [
      "Node.js",
      "Express",
      "JavaScript",
      "HTML",
      "CSS",
      "MongoDB",
      "Git",
    ],
  },
];
