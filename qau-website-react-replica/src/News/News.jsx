import styles from "./News.module.css";

const NEWS = [
  {img:"/hero.jpg",title:"QAU Wins First-Ever Gold in Women’s Squash Championship",desc:"The All Pakistan Inter-Varsity Women’s Squash Championship 2025–26..."},
  {img:"/stats.jpg",title:"MoU Signed Between QAU and Faizan Global Relief Foundation",desc:"A Memorandum of Understanding was signed between QAU, Islamabad and..."},
  {img:"/hero.jpg",title:"Career Counseling Seminar: Global Education",desc:"The Directorate of Career Counseling and QCOC organized..."},
];

export default function News(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.head}>
          <h2 className="sectionTitle">University News</h2>
          <a className="btn btn--green" href="#">More News →</a>
        </div>
        <div className={styles.grid}>
          {NEWS.map((n,i)=>(
            <article key={i} className={`${styles.card} shadow`}>
              <img src={n.img} alt="" />
              <div className={styles.body}>
                <h4>{n.title}</h4>
                <p>{n.desc}</p>
                <a className={styles.read} href="#">READ MORE »</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
