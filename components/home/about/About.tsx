import { MyLinks } from "@/components/nav/components/MyLinks";
import { Reveal } from "@/components/utils/Reveal";
import { SectionHeader } from "@/components/utils/SectionHeader";
import styles from "./about.module.scss";
import { Stats } from "./Stats";
import { AiOutlineArrowRight } from "react-icons/ai";

export const About = () => {
  return (
    <section id="about" className="section-wrapper">
      <SectionHeader title="About" dir="l" />
      <div className={styles.about}>
        <div>
          <Reveal>
            <p className={`${styles.aboutText} ${styles.highlightFirstLetter}`}>
              Hey! I&apos;m Krishnakant Mishra, a Software Engineer specializing in Python, AWS, and full-stack development.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              I have 3.5+ years of experience building scalable backend services and REST APIs with Python, FastAPI, Django, and AWS. My work spans microservices, database design, production debugging, automated testing, CI/CD, and end-to-end feature delivery.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              At STAAH, I develop event-driven serverless systems that support real-time search, pricing, inventory synchronization, and reservations across 10,000+ hotels. I work across AWS Lambda, API Gateway, DynamoDB, S3, SQS, and CloudWatch.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              I also bring experience with PostgreSQL, MongoDB, Redis, Docker, GitHub Actions, Azure Application Insights, and AI-assisted code validation. I value clear ownership, strong observability, and disciplined production practices.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.aboutText}>
              Outside work, I build complete systems across React, Django, FastAPI, PostgreSQL, WebSockets, Docker, and AWS—covering architecture, implementation, testing, deployment, and operations.
            </p>
          </Reveal>
          <Reveal>
            <div className={styles.links}>
              <div className={styles.linksText}>
                <span>My links</span>
                <AiOutlineArrowRight />
              </div>
              <MyLinks />
            </div>
          </Reveal>
        </div>
        <Stats />
      </div>
    </section>
  );
};
