import styles from "./Research.module.css";

const ITEMS = [
  {
    img: "/hero.jpg",
    title: "Projects in Process",
    text:
      "ORIC is responsible for providing assistance and guidance to the faculty members/Ph.D scholars in the research projects and also responsible to interact with Higher Education Commission…….",
    btn: { label: "View Projects", color: "green" },
  },
  {
    img: "/stats.jpg",
    title: "Business Incubation Centre",
    text:
      "The ORIC established Business Incubation Centre at University, so that entrepreneurship can be encouraged and new avenues can be opened. The new entrepreneur can look to the incubator for ……",
    btn: { label: "View Details", color: "blue" },
  },
  {
    img: "/hero.jpg",
    title: "Industry Linkage",
    text:
      "ORIC which works within QAU to support and develop innovation activity within and outside the Institute. QAU is committed to providing a research & development environment to ……",
    btn: { label: "View Details", color: "red" },
  },
];

export default function Research() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <h2 className={styles.title}>Research & Innovation @QAU</h2>
        <p className={styles.lead}>
          The Office of Research and Innovation supports the research, scholarships and creative activities of the QAU community by promoting collaborative research and an innovative environment.
          We’re a dynamic organization for a dynamic institution. As part of a preeminent research university, we encourage the curious and creative to think and do the extraordinary. From securing
          funding to commercializing research and from cultivating collaboration to educating on best practices, we provide support at every step of the way.
        </p>

        <div className={styles.grid}>
          {ITEMS.map((it, i) => (
            <article key={i} className={styles.card}>
              <img src={it.img} alt="" className={styles.icon} />
              <h3 className={styles.cardTitle}>{it.title}</h3>
              <p className={styles.text}>{it.text}</p>
              <a
                href="#"
                className={`${styles.btn} ${
                  it.btn.color === "green"
                    ? styles.btnGreen
                    : it.btn.color === "blue"
                    ? styles.btnBlue
                    : styles.btnRed
                }`}
              >
                {it.btn.label} <span className={styles.arrow}>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
