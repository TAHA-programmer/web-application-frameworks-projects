import styles from "./VCMessage.module.css";

const LINKS = [
  "Apply Online","Fee Structure","Scholarships","Research Repository",
  "Foreign Students","Undergraduate","Lateral Entry","MPhil/MS Programme",
  "PhD Programme","Facilities @QAU"
];

export default function VCMessage(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <h3 className={styles.title}>Message from Vice Chancellor</h3>
            <p>
              I am delighted to welcome you all to the official website of Quaid-i-Azam University.
              We are committed to advancing knowledge and fostering a culture of excellence.
            </p>
            <a className="btn" href="#">Read More</a>
          </div>
          <div className={styles.right}>
            <ul className={styles.quick}>
              {LINKS.map((x,i)=>(
                <li key={i}><a href="#"><span>➜</span>{x}</a></li>
              ))}
            </ul>
            <img className={styles.vc} src="/vc.png" alt="Vice Chancellor" />
          </div>
        </div>
      </div>
    </section>
  );
}
