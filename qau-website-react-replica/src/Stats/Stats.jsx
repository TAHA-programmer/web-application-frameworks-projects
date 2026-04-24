import styles from "./Stats.module.css";

const DATA = [
  ["Established In","1967"],
  ["Campus Students","11000 +"],
  ["PhD Faculty","90% of faculty"],
  ["Departments / Schools","34"],
  ["Affiliated Colleges","16"],
  ["Institutes / Centers","6"],
  ["MPhil / PhDs","36% of Students"],
  ["Scholarships (2019-22)","Rs. 208,437,999"],
  ["QS Ranking","363"]
];

export default function Stats(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <h2 className="sectionTitle">Why QAU ?</h2>
        <div className={styles.grid}>
          {DATA.map(([label,val],i)=>(
            <div
              key={i}
              className={styles.card}
              tabIndex={0}            // allow keyboard focus for the hover effect
              role="group"
              aria-label={`${label} ${val}`}
            >
              <div className={styles.label}>{label}</div>
              <div className={styles.val}>{val}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
