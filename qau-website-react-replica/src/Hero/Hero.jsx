import styles from "./Hero.module.css";

export default function Hero(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <h1>Quaid-i-Azam University, Islamabad</h1>
            <p>Top ranked public research university in Pakistan.</p>
            <div className={styles.cta}>
              <a className="btn btn--green" href="#">Apply Online</a>
              <a className="btn" href="#">Programs</a>
              <a className="btn" href="#">Prospectus</a>
            </div>
          </div>
          <div className={`${styles.image} shadow round`}>
            <img src="/stats.jpg" alt="Campus" />
          </div>
        </div>
      </div>
    </section>
  );
}
