import styles from "./Events.module.css";

const EVENTS = [
  {date:"SEP\n18\n2025",img:"/stats.jpg",title:'Call for Papers “Leveraging Smart Technologies...”'},
  {date:"APR\n15\n2025",img:"/hero.jpg",title:"Advancing Microbiology for a Sustainable Future"},
  {date:"APR\n15\n2025",img:"/stats.jpg",title:"15th Biennial Conference – Pakistan Society for Microbiology"}
];

export default function Events(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.head}>
          <h2 className="sectionTitle">University Events</h2>
          <a className="btn btn--green" href="#">More Events →</a>
        </div>
        <div className={styles.grid}>
          {EVENTS.map((e,i)=>(
            <article key={i} className={`${styles.card} shadow`}>
              <div className={styles.thumb}>
                <img src={e.img} alt="" />
                <span className={styles.badge} aria-hidden>{e.date}</span>
              </div>
              <div className={styles.body}>
                <h4>{e.title}</h4>
                <a className={styles.read} href="#">Read More »</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
