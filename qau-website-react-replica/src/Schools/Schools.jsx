import { useState } from "react";
import styles from "./Schools.module.css";

const NATURAL = [
  "Department of Chemistry",
  "Department of Computer Sciences",
  "Department of Earth Sciences",
  "Department of Electronics",
  "Institute of Information Technology",
  "Department of Mathematics",
  "Department of Physics",
  "Department of Statistics",
];

const BIOLOGICAL = [
  "Department of Zoology",
  "Department of Biochemistry",
  "Department of Biotechnology",
  "National Centre for Bioinformatics",
  "Department of Environmental Sciences",
  "Department of Microbiology",
  "Department of Plant Sciences",
  "Department of Pharmacy",
];

const SOCIAL = [
  "Department of Anthropology",
  "Taxila Institute of Asian Civilizations",
  "School of Management Sciences",
  "Department of DSS",
  "School of Economics",
  "Department of English",
  "Department of History",
  "School of Politics and International Relations",
  "School of Law",
  "National Institute of Pakistan Studies",
  "National Institute of Psychology",
  "School of Sociology",
  "Centre of Excellence in Gender Studies",
  "Area Study Centre for Africa, North & South America",
  "National Institute of Historical & Cultural Research",
];

const AFFILIATED = [
  "Armed Forces Post Graduate Medical Institute (AFPGMI), Rawalpindi",
  "Health Services Academy (HSA)",
  "Pakistan Institute of Ophthalmology, Rawalpindi",
  "Shifa College of Medicine",
  "Federal Medical and Dental College, Islamabad",
  "Federal Government Services Hospital, Islamabad",
  "PARC Institute of Advanced Studies in Agriculture, (PIASA)",
];

const TABS = [
  { key: "natural",  title: "Faculty of Natural Sciences",   type: "pills", data: NATURAL },
  { key: "biologic", title: "Faculty of Biological Sciences", type: "pills", data: BIOLOGICAL },
  { key: "social",   title: "Faculty of Social Sciences",     type: "pills", data: SOCIAL },
  { key: "affil",    title: "Affiliated Colleges/Institutes", type: "list",  data: AFFILIATED },
];

export default function Schools(){
  const [active, setActive] = useState("natural");

  // JS-safe: no TS non-null assertion. Fallback to first tab.
  const tab = TABS.find(t => t.key === active) || TABS[0];

  return (
    <section className={styles.wrap}>
      <div className="container">
        <h2 className={styles.heading}>QAU Schools , Colleges , Departments &amp; Institutes</h2>

        <div className={styles.layout}>
          <aside className={styles.side}>
            {TABS.map(t => {
              const isActive = t.key === active;
              return (
                <button
                  key={t.key}
                  className={`${styles.sideItem} ${isActive ? styles.active : ""}`}
                  onClick={() => setActive(t.key)}
                >
                  {t.title}
                </button>
              );
            })}
          </aside>

          <div className={styles.panel}>
            {tab.type === "pills" ? (
              <div className={styles.pills}>
                {tab.data.map((d, i) => (
                  <div key={i} className={styles.pill}>{d}</div>
                ))}
              </div>
            ) : (
              <ul className={styles.affList}>
                {tab.data.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
