import { SectionHeader } from "@/components/utils/SectionHeader";
import { Reveal } from "@/components/utils/Reveal";
import styles from "./education.module.scss";

export const Education = () => {
    return (
        <section className="section-wrapper" id="education">
            <SectionHeader title="Education" dir="r" />
            <div className={styles.education}>
                {education.map((item) => (
                    <div key={item.title} className={styles.itemWrapper}>
                        <div className={styles.heading}>
                            <Reveal>
                                <span className={styles.title}>{item.title}</span>
                            </Reveal>
                            <Reveal>
                                <span>{item.location}</span>
                            </Reveal>
                        </div>
                        <div className={styles.heading}>
                            <Reveal>
                                <span className={styles.degree}>{item.degree}</span>
                            </Reveal>
                            <Reveal>
                                <span>{item.time}</span>
                            </Reveal>
                        </div>
                        <Reveal>
                            <p className={styles.description}>{item.description}</p>
                        </Reveal>
                    </div>
                ))}
            </div>
        </section>
    );
};

const education = [
    {
        title: "J.P.Dawar Institute of information science and technology (VNSGU)",
        time: "2022 - 2024",
        degree: "M.Sc. in IT",
        location: "Surat, Gujarat",
        description: "Postgraduate studies in information technology.",
    },
    {
        title: "Shree Ramkrishna Institute of Computer Education and Applied Sciences",
        time: "2019 - 2022",
        degree: "B.Sc. in Computer Science",
        location: "Athwagate, Surat",
        description: "Foundations in software engineering, computer science, and data structures.",
    },
];
