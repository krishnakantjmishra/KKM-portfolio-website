import Image from "next/image";
import { motion } from "framer-motion";
import { OutlineButton } from "@/components/buttons/OutlineButton";
import { Reveal } from "@/components/utils/Reveal";
import { DotGrid } from "./DotGrid";
import styles from "./hero.module.scss";
import Profile from "@/public/portfolioImage.jpeg";

export const Hero = () => {
  return (
    <section className={`section-wrapper ${styles.hero}`}>
      <div className={styles.heroGrid}>
        <div className={styles.copyWrapper}>
          <Reveal>
            <h1 className={styles.title}>
              Hi, I&apos;m Krishnakant Mishra<span>.</span>
            </h1>
          </Reveal>
          <Reveal>
            <h2 className={styles.subTitle}>
              I&apos;m a <span>Software Engineer</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className={styles.aboutCopy}>
              I&apos;m a Python and AWS engineer with 3.5+ years of experience building
              scalable backend services, event-driven APIs, and full-stack applications.
              I focus on production reliability, clean architecture, and measurable impact.
            </p>
          </Reveal>
          <Reveal>
            <OutlineButton onClick={() => window.open("/Krishnakant_Mishra_Resume.pdf")}>
              My resume
            </OutlineButton>
          </Reveal>
        </div>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={styles.profileWrapper}
        >
          <Image
            src={Profile}
            priority
            alt="Krishnakant Mishra | Software Engineer"
          />
        </motion.div>
      </div>
      <DotGrid />
    </section>
  );
};
